"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import type { GroceryItem, PantryItem, PlannedMeal } from "@/lib/types";
import { addDays, monthDay, toISODate, today } from "@/lib/dates";
import { isStaple, normalize, sameIngredient } from "@/lib/ingredients";
import Shell from "../Shell";
import { formatAmount } from "../RecipeParts";
import { Icon, ICONS, useToast } from "../ui";

export default function ListPage() {
  return (
    <Shell title="Grocery list" intro="Only what your planned meals need and your pantry doesn't have, grouped by store aisle.">
      {(userId) => <List userId={userId} />}
    </Shell>
  );
}

/**
 * Combines the ingredients of the planned meals, scales them to the planned servings,
 * skips anything already in the pantry, and adds up repeats ("onion" in two recipes → one line).
 */
function buildList(meals: PlannedMeal[], pantry: PantryItem[]) {
  const lines = new Map<string, { name: string; aisle: string; amounts: Map<string, number> }>();
  const skipped = new Set<string>();
  for (const meal of meals) {
    const factor = meal.servings / Math.max(1, meal.recipe.servings);
    for (const ing of meal.recipe.ingredients) {
      if (isStaple(ing.name)) continue;
      const owned = pantry.find((p) => sameIngredient(p.name, ing.name));
      if (owned) {
        skipped.add(owned.name);
        continue;
      }
      const key = normalize(ing.name);
      const line = lines.get(key) ?? { name: ing.name, aisle: ing.aisle || "Other", amounts: new Map() };
      line.amounts.set(ing.unit, (line.amounts.get(ing.unit) ?? 0) + ing.amount * factor);
      lines.set(key, line);
    }
  }
  const rows = [...lines.values()].map((l) => ({
    name: l.name[0].toUpperCase() + l.name.slice(1),
    aisle: l.aisle,
    amount: [...l.amounts]
      .filter(([, a]) => a > 0)
      .map(([unit, amount]) => formatAmount({ amount: Math.ceil(amount * 4) / 4, unit }))
      .join(" + "),
    from_plan: true,
  }));
  return { rows, skipped: [...skipped] };
}

function List({ userId }: { userId: string }) {
  const [items, setItems] = useState<GroceryItem[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [info, setInfo] = useState<string | null>(null);
  const [newName, setNewName] = useState("");
  const toast = useToast();

  const start = today();
  const end = addDays(start, 6);

  const load = useCallback(async () => {
    const { data, error } = await supabase.from("ff_grocery_items").select("*").order("aisle").order("name");
    if (error) setError(error.message);
    else setItems(data as GroceryItem[]);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- loading data when the page opens
    load();
  }, [load, userId]);

  const build = async () => {
    setBusy(true);
    setInfo(null);
    const [m, p] = await Promise.all([
      supabase.from("ff_meal_plan").select("id, day, slot, servings, recipe").gte("day", toISODate(start)).lte("day", toISODate(end)),
      supabase.from("ff_pantry_items").select("*"),
    ]);
    if (m.error || p.error) {
      setBusy(false);
      return setError((m.error ?? p.error)!.message);
    }
    const meals = m.data as PlannedMeal[];
    if (meals.length === 0) {
      setBusy(false);
      return setInfo("You have no meals planned for the next 7 days. Add recipes to your plan first.");
    }
    const { rows, skipped } = buildList(meals, p.data as PantryItem[]);
    // Replace the old plan-based lines; items the user typed in themselves stay.
    const del = await supabase.from("ff_grocery_items").delete().eq("from_plan", true);
    const ins = rows.length ? await supabase.from("ff_grocery_items").insert(rows) : { error: null };
    setBusy(false);
    if (del.error || ins.error) return setError((del.error ?? ins.error)!.message);
    await load();
    setInfo(
      `Built from ${meals.length} planned ${meals.length === 1 ? "meal" : "meals"} (${monthDay(start)} – ${monthDay(end)}). ` +
        (skipped.length ? `Left off ${skipped.length} you already have: ${skipped.join(", ").toLowerCase()}.` : ""),
    );
  };

  const add = async (e: React.FormEvent) => {
    e.preventDefault();
    const name = newName.trim();
    if (!name) return;
    const { data, error } = await supabase
      .from("ff_grocery_items")
      .insert({ name: name[0].toUpperCase() + name.slice(1), aisle: "Other" })
      .select()
      .single();
    if (error) return toast.show(`Couldn't add it: ${error.message}`);
    setItems((list) => [...(list ?? []), data as GroceryItem]);
    setNewName("");
  };

  const toggle = async (item: GroceryItem) => {
    setItems((list) => list?.map((i) => (i.id === item.id ? { ...i, checked: !i.checked } : i)) ?? null);
    const { error } = await supabase.from("ff_grocery_items").update({ checked: !item.checked }).eq("id", item.id);
    if (error) toast.show(`Couldn't update it: ${error.message}`);
  };

  const checked = (items ?? []).filter((i) => i.checked);

  const moveToPantry = async () => {
    const expires = toISODate(addDays(today(), 7));
    const ins = await supabase.from("ff_pantry_items").insert(checked.map((i) => ({ name: i.name, unit: "", expires_on: expires })));
    if (ins.error) return toast.show(`Couldn't add to pantry: ${ins.error.message}`);
    await supabase.from("ff_grocery_items").delete().in("id", checked.map((i) => i.id));
    setItems((list) => list?.filter((i) => !i.checked) ?? null);
    toast.show(`Added ${checked.length} to your pantry with a 1-week date. Check the dates there.`);
  };

  const removeChecked = async () => {
    await supabase.from("ff_grocery_items").delete().in("id", checked.map((i) => i.id));
    setItems((list) => list?.filter((i) => !i.checked) ?? null);
  };

  const remove = async (item: GroceryItem) => {
    setItems((list) => list?.filter((i) => i.id !== item.id) ?? null);
    await supabase.from("ff_grocery_items").delete().eq("id", item.id);
  };

  const aisles = [...new Set((items ?? []).map((i) => i.aisle))].sort((a, b) => (a === "Other" ? 1 : b === "Other" ? -1 : a.localeCompare(b)));

  return (
    <>
      <div className="panel stack">
        <button className="btn primary block" onClick={build} disabled={busy}>
          {busy ? "Building…" : "Build list from my plan"}
        </button>
        <p className="muted small">Uses meals planned for {monthDay(start)} – {monthDay(end)} and leaves off what&apos;s already in your pantry.</p>
        <form className="row" onSubmit={add}>
          <input type="text" aria-label="Add something else" placeholder="Add something else" maxLength={60} value={newName} onChange={(e) => setNewName(e.target.value)} />
          <button className="btn" style={{ flex: "none" }} disabled={!newName.trim()}>
            Add
          </button>
        </form>
      </div>

      {info && <p className="notice ok section">{info}</p>}
      {error && <p className="notice error section">{error}</p>}
      {items === null && !error && <p className="muted pad">Loading your list…</p>}

      {items && items.length === 0 && (
        <div className="empty section">
          <h3>Your list is empty</h3>
          <p>Plan a few meals, then build the list here. Only what you&apos;re missing gets added.</p>
          <Link className="btn primary" href="/plan">
            Go to plan
          </Link>
        </div>
      )}

      {aisles.map((aisle) => (
        <section className="aisle" key={aisle}>
          <h3>{aisle}</h3>
          {items!
            .filter((i) => i.aisle === aisle)
            .map((i) => (
              <div className="g-item" key={i.id} data-checked={i.checked}>
                <input type="checkbox" id={`g-${i.id}`} aria-label={i.name} checked={i.checked} onChange={() => toggle(i)} />
                <label htmlFor={`g-${i.id}`} className="g-text" style={{ margin: 0, fontWeight: 400, color: "inherit", fontSize: "inherit" }}>
                  <div className="g-name">{i.name}</div>
                  {i.amount && <div className="g-amt">{i.amount}</div>}
                </label>
                <button className="icon-btn" onClick={() => remove(i)} aria-label={`Remove ${i.name}`}>
                  <Icon d={ICONS.trash} size={18} />
                </button>
              </div>
            ))}
        </section>
      ))}

      {checked.length > 0 && (
        <div className="row section">
          <button className="btn" onClick={removeChecked}>
            Remove checked
          </button>
          <button className="btn primary" onClick={moveToPantry}>
            Put {checked.length} in pantry
          </button>
        </div>
      )}
      {toast.node}
    </>
  );
}
