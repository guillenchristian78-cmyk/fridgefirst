"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { supabase } from "@/lib/supabase";
import type { PantryItem } from "@/lib/types";
import { addDays, daysUntil, freshnessBand, freshnessText, toISODate, today } from "@/lib/dates";
import { COMMON_INGREDIENTS } from "@/lib/ingredients";
import Shell from "./Shell";
import { Icon, ICONS, Sheet, useToast } from "./ui";

const UNITS = ["", "pcs", "lb", "oz", "g", "kg", "cup", "can", "pack", "bottle", "bunch", "dozen", "gallon"];
const QUICK_DATES = [
  { label: "3 days", days: 3 },
  { label: "1 week", days: 7 },
  { label: "2 weeks", days: 14 },
  { label: "1 month", days: 30 },
];

const GROUPS = [
  { key: "first", title: "Use first", test: (d: number | null) => d !== null && d <= 2 },
  { key: "soon", title: "Coming up", test: (d: number | null) => d !== null && d >= 3 && d <= 5 },
  { key: "later", title: "Plenty of time", test: (d: number | null) => d !== null && d > 5 },
  { key: "none", title: "No date", test: (d: number | null) => d === null },
];

export default function PantryPage() {
  return (
    <Shell title="Your pantry" intro="What's in your fridge and cupboard, with the food that expires first at the top.">
      {(userId) => <Pantry userId={userId} />}
    </Shell>
  );
}

function Pantry({ userId }: { userId: string }) {
  const [items, setItems] = useState<PantryItem[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [editing, setEditing] = useState<PantryItem | null>(null);
  const toast = useToast();

  const load = useCallback(async () => {
    const { data, error } = await supabase
      .from("ff_pantry_items")
      .select("*")
      .order("expires_on", { ascending: true, nullsFirst: false })
      .order("name");
    if (error) setError(error.message);
    else setItems(data as PantryItem[]);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- loading data when the page opens
    load();
  }, [load, userId]);

  const withDays = useMemo(() => (items ?? []).map((i) => ({ ...i, days: daysUntil(i.expires_on) })), [items]);
  const urgent = withDays.filter((i) => i.days !== null && i.days <= 2);
  const expired = withDays.filter((i) => i.days !== null && i.days < 0);

  const remove = async (item: PantryItem, verb: string) => {
    setItems((list) => list?.filter((i) => i.id !== item.id) ?? null);
    const { error } = await supabase.from("ff_pantry_items").delete().eq("id", item.id);
    if (error) {
      toast.show(`Couldn't remove ${item.name}: ${error.message}`);
      load();
    } else toast.show(`${item.name} ${verb}.`);
  };

  return (
    <>
      <AddItem
        onAdded={(item) => {
          setItems((list) => [...(list ?? []), item].sort(byExpiry));
          toast.show(`Added ${item.name}.`);
        }}
      />

      {error && <p className="notice error section">Couldn&apos;t load your pantry: {error}</p>}

      {items && items.length > 0 && (
        <div className="section">
          <div className="summary">
            <div>
              <b>{items.length}</b>
              <span>items</span>
            </div>
            <div className={urgent.length ? "hot" : ""}>
              <b>{urgent.length}</b>
              <span>use within 2 days</span>
            </div>
            <div className={expired.length ? "hot" : ""}>
              <b>{expired.length}</b>
              <span>past their date</span>
            </div>
          </div>
          {urgent.length > 0 && (
            <Link href="/recipes" className="btn primary block" style={{ marginTop: 12 }}>
              Find recipes that use {urgent.length === 1 ? urgent[0].name.toLowerCase() : `these ${urgent.length} items`}
            </Link>
          )}
        </div>
      )}

      {items === null && !error && <p className="muted pad">Loading your pantry…</p>}

      {items && items.length === 0 && (
        <div className="empty section">
          <h3>Your pantry is empty</h3>
          <p>Add a few things from your fridge above, with the date on the package. FridgeFirst will find recipes for them.</p>
        </div>
      )}

      {GROUPS.map((g) => {
        const list = withDays.filter((i) => g.test(i.days));
        if (!list.length) return null;
        return (
          <section key={g.key} className="section" aria-labelledby={`g-${g.key}`}>
            <div className="section-head">
              <h2 id={`g-${g.key}`}>{g.title}</h2>
              <span className="count">{list.length}</span>
            </div>
            <ul className="items">
              {list.map((item) => (
                <li key={item.id} className="item" data-band={freshnessBand(item.days)}>
                  <div className="days" aria-hidden="true">
                    <b>{item.days === null ? "–" : item.days < 0 ? "!" : item.days}</b>
                    <span>{item.days === null ? "no date" : item.days < 0 ? "expired" : item.days === 1 ? "day" : "days"}</span>
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <div className="item-name">{item.name}</div>
                    <div className="item-meta">
                      {item.quantity ? `${item.quantity} ${item.unit || "pcs"}, ` : ""}
                      {freshnessText(item.days)}
                    </div>
                  </div>
                  <div className="item-actions">
                    <button className="icon-btn" onClick={() => setEditing(item)} aria-label={`Edit ${item.name}`} title="Edit">
                      <Icon d={ICONS.edit} />
                    </button>
                    <button
                      className="icon-btn"
                      onClick={() => remove(item, item.days !== null && item.days < 0 ? "thrown out" : "marked as used up")}
                      aria-label={`${item.name} is used up`}
                      title="Used up"
                    >
                      <Icon d={ICONS.check} />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        );
      })}

      {editing && (
        <EditItem
          item={editing}
          onClose={() => setEditing(null)}
          onSaved={(updated) => {
            setItems((list) => list?.map((i) => (i.id === updated.id ? updated : i)).sort(byExpiry) ?? null);
            setEditing(null);
            toast.show(`Saved ${updated.name}.`);
          }}
          onDelete={() => {
            remove(editing, "deleted");
            setEditing(null);
          }}
        />
      )}
      {toast.node}
    </>
  );
}

function byExpiry(a: PantryItem, b: PantryItem) {
  if (a.expires_on === b.expires_on) return a.name.localeCompare(b.name);
  if (!a.expires_on) return 1;
  if (!b.expires_on) return -1;
  return a.expires_on < b.expires_on ? -1 : 1;
}

/** The form at the top of the pantry. */
function AddItem({ onAdded }: { onAdded: (item: PantryItem) => void }) {
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [unit, setUnit] = useState("");
  const [expires, setExpires] = useState(toISODate(addDays(today(), 7)));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = name.trim();
    if (!clean) return;
    setBusy(true);
    setError(null);
    const qty = parseFloat(quantity);
    const { data, error } = await supabase
      .from("ff_pantry_items")
      .insert({ name: clean[0].toUpperCase() + clean.slice(1), quantity: qty > 0 ? qty : null, unit, expires_on: expires || null })
      .select()
      .single();
    setBusy(false);
    if (error) return setError(error.message);
    onAdded(data as PantryItem);
    setName("");
    setQuantity("");
    setUnit("");
    document.getElementById("add-name")?.focus();
  };

  return (
    <form className="panel stack" onSubmit={submit} aria-label="Add an item">
      <div>
        <label htmlFor="add-name">Add an item</label>
        <input
          id="add-name"
          type="text"
          list="ingredient-ideas"
          placeholder="e.g. Chicken breast"
          autoComplete="off"
          required
          maxLength={60}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <datalist id="ingredient-ideas">
          {COMMON_INGREDIENTS.map((n) => (
            <option key={n} value={n} />
          ))}
        </datalist>
      </div>
      <div className="grid-2">
        <div>
          <label htmlFor="add-qty">Amount</label>
          <input id="add-qty" type="number" inputMode="decimal" min="0" step="any" placeholder="Optional" value={quantity} onChange={(e) => setQuantity(e.target.value)} />
        </div>
        <div>
          <label htmlFor="add-unit">Unit</label>
          <select id="add-unit" value={unit} onChange={(e) => setUnit(e.target.value)}>
            {UNITS.map((u) => (
              <option key={u} value={u}>
                {u || "—"}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="add-date">Expires on</label>
        <input id="add-date" type="date" value={expires} onChange={(e) => setExpires(e.target.value)} />
        <div className="quick">
          {QUICK_DATES.map((q) => {
            const v = toISODate(addDays(today(), q.days));
            return (
              <button type="button" key={q.label} className="chip" aria-pressed={expires === v} onClick={() => setExpires(v)}>
                {q.label}
              </button>
            );
          })}
          <button type="button" className="chip" aria-pressed={expires === ""} onClick={() => setExpires("")}>
            No date
          </button>
        </div>
      </div>
      {error && <p className="notice error">{error}</p>}
      <button className="btn primary block" disabled={busy || !name.trim()}>
        {busy ? "Adding…" : "Add to pantry"}
      </button>
    </form>
  );
}

function EditItem({
  item,
  onClose,
  onSaved,
  onDelete,
}: {
  item: PantryItem;
  onClose: () => void;
  onSaved: (i: PantryItem) => void;
  onDelete: () => void;
}) {
  const [name, setName] = useState(item.name);
  const [quantity, setQuantity] = useState(item.quantity?.toString() ?? "");
  const [unit, setUnit] = useState(item.unit);
  const [expires, setExpires] = useState(item.expires_on ?? "");
  const [error, setError] = useState<string | null>(null);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const qty = parseFloat(quantity);
    const { data, error } = await supabase
      .from("ff_pantry_items")
      .update({ name: name.trim(), quantity: qty > 0 ? qty : null, unit, expires_on: expires || null })
      .eq("id", item.id)
      .select()
      .single();
    if (error) setError(error.message);
    else onSaved(data as PantryItem);
  };

  return (
    <Sheet title={`Edit ${item.name}`} onClose={onClose}>
      <form className="stack" onSubmit={save}>
        <div>
          <label htmlFor="e-name">Name</label>
          <input id="e-name" type="text" required maxLength={60} value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div className="grid-2">
          <div>
            <label htmlFor="e-qty">Amount</label>
            <input id="e-qty" type="number" min="0" step="any" value={quantity} onChange={(e) => setQuantity(e.target.value)} />
          </div>
          <div>
            <label htmlFor="e-unit">Unit</label>
            <select id="e-unit" value={unit} onChange={(e) => setUnit(e.target.value)}>
              {[...new Set([...UNITS, unit])].map((u) => (
                <option key={u} value={u}>
                  {u || "—"}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <label htmlFor="e-date">Expires on</label>
          <input id="e-date" type="date" value={expires} onChange={(e) => setExpires(e.target.value)} />
        </div>
        {error && <p className="notice error">{error}</p>}
        <div className="row">
          <button type="button" className="btn" onClick={onDelete}>
            Delete
          </button>
          <button className="btn primary">Save changes</button>
        </div>
      </form>
    </Sheet>
  );
}
