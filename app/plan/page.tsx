"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import type { PantryItem, PlannedMeal, Recipe, Slot } from "@/lib/types";
import { addDays, daysUntil, freshnessText, monthDay, money, toISODate, today, weekdayShort } from "@/lib/dates";
import { sameIngredient } from "@/lib/ingredients";
import Shell from "../Shell";
import { RecipeDetails, RecipeImage, Stepper } from "../RecipeParts";
import { Icon, ICONS, useToast } from "../ui";

const SLOT_ORDER: Record<Slot, number> = { breakfast: 0, lunch: 1, dinner: 2 };

export default function PlanPage() {
  return (
    <Shell title="Meal plan" intro="Your meals for the next 7 days, what they cost, and any food that still needs a plan.">
      {(userId) => <Plan userId={userId} />}
    </Shell>
  );
}

function Plan({ userId }: { userId: string }) {
  const [offset, setOffset] = useState(0);
  const [meals, setMeals] = useState<PlannedMeal[] | null>(null);
  const [pantry, setPantry] = useState<PantryItem[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [open, setOpen] = useState<Recipe | null>(null);
  const toast = useToast();

  const weekStart = addDays(today(), offset * 7);
  const weekEnd = addDays(weekStart, 6);
  const startISO = toISODate(weekStart);
  const endISO = toISODate(weekEnd);

  useEffect(() => {
    let live = true;
    Promise.all([
      supabase.from("ff_meal_plan").select("id, day, slot, servings, recipe").gte("day", startISO).lte("day", endISO).order("day"),
      supabase.from("ff_pantry_items").select("*"),
    ]).then(([m, p]) => {
      if (!live) return;
      setError(m.error ? m.error.message : null);
      setMeals((m.data as PlannedMeal[]) ?? []);
      setPantry((p.data as PantryItem[]) ?? []);
    });
    return () => {
      live = false;
    };
  }, [startISO, endISO, userId]);

  const setServings = async (meal: PlannedMeal, servings: number) => {
    setMeals((list) => list?.map((m) => (m.id === meal.id ? { ...m, servings } : m)) ?? null);
    const { error } = await supabase.from("ff_meal_plan").update({ servings }).eq("id", meal.id);
    if (error) toast.show(`Couldn't change servings: ${error.message}`);
  };

  const remove = async (meal: PlannedMeal) => {
    setMeals((list) => list?.filter((m) => m.id !== meal.id) ?? null);
    const { error } = await supabase.from("ff_meal_plan").delete().eq("id", meal.id);
    toast.show(error ? `Couldn't remove it: ${error.message}` : `Removed ${meal.recipe.title}.`);
  };

  const total = (meals ?? []).reduce((sum, m) => sum + m.recipe.pricePerServing * m.servings, 0);

  // Food that expires by the end of this week but isn't used by any planned meal.
  const unused =
    offset !== 0
      ? []
      : pantry
      .map((p) => ({ ...p, days: daysUntil(p.expires_on) }))
      .filter((p) => p.expires_on && p.expires_on <= endISO && p.days !== null && p.days >= 0)
      .filter((p) => !(meals ?? []).some((m) => m.recipe.ingredients.some((i) => sameIngredient(p.name, i.name))))
      .sort((a, b) => (a.days ?? 0) - (b.days ?? 0));

  const todayISO = toISODate(today());

  return (
    <>
      <div className="panel">
        <div className="weeknav">
          <button className="icon-btn" onClick={() => setOffset((o) => o - 1)} aria-label="Previous week">
            <Icon d={ICONS.left} />
          </button>
          <strong>
            {offset === 0 ? "Next 7 days" : `${monthDay(weekStart)} – ${monthDay(weekEnd)}`}
          </strong>
          <button className="icon-btn" onClick={() => setOffset((o) => o + 1)} aria-label="Next week">
            <Icon d={ICONS.right} />
          </button>
        </div>
        {meals && meals.length > 0 && (
          <div className="summary" style={{ marginTop: 12 }}>
            <div>
              <b>{meals.length}</b>
              <span>meals planned</span>
            </div>
            <div>
              <b>{money(total)}</b>
              <span>estimated cost</span>
            </div>
            <div>
              <b>{money(total / Math.max(1, meals.reduce((s, m) => s + m.servings, 0)))}</b>
              <span>per serving</span>
            </div>
          </div>
        )}
      </div>

      {error && <p className="notice error section">Couldn&apos;t load your plan: {error}</p>}

      {unused.length > 0 && (
        <div className="notice section">
          <strong>Not in your plan yet:</strong>{" "}
          {unused.map((u) => `${u.name.toLowerCase()} (${freshnessText(u.days).toLowerCase()})`).join(", ")}.{" "}
          <Link href="/recipes">Find recipes for them</Link>
        </div>
      )}

      {meals === null ? (
        <p className="muted pad">Loading your plan…</p>
      ) : (
        <section className="panel section" aria-label="Days">
          {Array.from({ length: 7 }, (_, i) => {
            const d = addDays(weekStart, i);
            const iso = toISODate(d);
            const dayMeals = meals.filter((m) => m.day === iso).sort((a, b) => SLOT_ORDER[a.slot] - SLOT_ORDER[b.slot]);
            return (
              <div className="day" key={iso} data-today={iso === todayISO}>
                <div className="day-label">
                  <b>{d.getDate()}</b>
                  <span>{iso === todayISO ? "Today" : weekdayShort(d)}</span>
                </div>
                <div className="meals">
                  {dayMeals.length === 0 && <p className="no-meal">Nothing planned</p>}
                  {dayMeals.map((m) => (
                    <div className="meal" key={m.id}>
                      <RecipeImage recipe={m.recipe} className="thumb" />
                      <div className="meal-text">
                        <button onClick={() => setOpen(m.recipe)}>{m.recipe.title}</button>
                        <span style={{ textTransform: "capitalize" }}>{m.slot}</span>
                        <span>, {money(m.recipe.pricePerServing * m.servings)}</span>
                      </div>
                      <Stepper value={m.servings} onChange={(n) => setServings(m, n)} label="servings" />
                      <button className="icon-btn" onClick={() => remove(m)} aria-label={`Remove ${m.recipe.title}`} title="Remove">
                        <Icon d={ICONS.trash} size={18} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </section>
      )}

      {meals && meals.length === 0 && (
        <div className="empty section">
          <h3>Nothing planned for this week</h3>
          <p>Pick recipes that use your food, then add them to a day.</p>
          <Link className="btn primary" href="/recipes">
            Find recipes
          </Link>
        </div>
      )}

      {meals && meals.length > 0 && (
        <Link className="btn primary block section" href="/list">
          Make my grocery list
        </Link>
      )}

      {open && <RecipeDetails recipe={open} pantry={pantry} onClose={() => setOpen(null)} />}
      {toast.node}
    </>
  );
}
