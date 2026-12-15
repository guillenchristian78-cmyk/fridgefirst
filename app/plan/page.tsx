"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import type { Nutrition, PantryItem, PlannedMeal, Recipe, Slot } from "@/lib/types";
import { addDays, daysUntil, freshnessText, monthDay, money, toISODate, today, weekdayShort } from "@/lib/dates";
import { sameIngredient } from "@/lib/ingredients";
import Shell from "../Shell";
import { AllergyWarning, RecipeDetails, RecipeImage, Stepper, sumNutrition } from "../RecipeParts";
import { nutritionOf } from "@/lib/sampleRecipes";
import { type Prefs, usePrefs } from "../usePrefs";
import { Icon, ICONS, useToast } from "../ui";

const SLOT_ORDER: Record<Slot, number> = { breakfast: 0, lunch: 1, dinner: 2 };

export default function PlanPage() {
  return (
    <Shell title="Meal plan" intro="Your meals for the next 7 days: what they cost, what you've eaten, and any food that still needs a plan.">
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
  const { prefs } = usePrefs();

  const weekStart = addDays(today(), offset * 7);
  const weekEnd = addDays(weekStart, 6);
  const startISO = toISODate(weekStart);
  const endISO = toISODate(weekEnd);

  useEffect(() => {
    let live = true;
    Promise.all([
      supabase.from("ff_meal_plan").select("id, day, slot, servings, eaten, recipe").gte("day", startISO).lte("day", endISO).order("day"),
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

  const toggleEaten = async (meal: PlannedMeal) => {
    setMeals((list) => list?.map((m) => (m.id === meal.id ? { ...m, eaten: !m.eaten } : m)) ?? null);
    const { error } = await supabase.from("ff_meal_plan").update({ eaten: !meal.eaten }).eq("id", meal.id);
    if (error) toast.show(`Couldn't update it: ${error.message}`);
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

      {offset === 0 && meals && <TodayTracker meals={meals.filter((m) => m.day === todayISO)} prefs={prefs} />}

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
                  {dayMeals.map((m) => {
                    const n = nutritionOf(m.recipe);
                    return (
                      <div className={`meal${m.eaten ? " eaten" : ""}`} key={m.id}>
                        <div className="meal-main">
                          <RecipeImage recipe={m.recipe} className="thumb" />
                          <div className="meal-text">
                            <button onClick={() => setOpen(m.recipe)}>{m.recipe.title}</button>
                            <span style={{ textTransform: "capitalize" }}>{m.slot}</span>
                            <span>
                              , {money(m.recipe.pricePerServing * m.servings)}
                              {n ? `, ${n.calories} cal each` : ""}
                              {n && m.servings > 1 ? ` (${(n.calories * m.servings).toLocaleString()} total)` : ""}
                            </span>
                          </div>
                          <button className="icon-btn" onClick={() => remove(m)} aria-label={`Remove ${m.recipe.title}`} title="Remove">
                            <Icon d={ICONS.trash} size={18} />
                          </button>
                        </div>
                        <div className="meal-actions">
                          <button className="eat-btn" aria-pressed={m.eaten} onClick={() => toggleEaten(m)}>
                            {m.eaten ? "✓ Eaten" : "I ate this"}
                          </button>
                          <Stepper value={m.servings} onChange={(x) => setServings(m, x)} label="servings" />
                          <span className="muted small">{m.servings === 1 ? "serving" : "servings"}</span>
                        </div>
                        {prefs.allergens.length > 0 && (
                          <div className="meal-actions">
                            <AllergyWarning recipe={m.recipe} allergens={prefs.allergens} compact />
                          </div>
                        )}
                      </div>
                    );
                  })}
                  {dayMeals.length > 0 && <DayTotal meals={dayMeals} prefs={prefs} />}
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

      {open && <RecipeDetails recipe={open} pantry={pantry} allergens={prefs.allergens} onClose={() => setOpen(null)} />}
      {toast.node}
    </>
  );
}

/** Nutrition for every serving planned: more meals or more servings raise the totals. */
const scaled = (m: PlannedMeal): Nutrition | null => {
  const n = nutritionOf(m.recipe);
  if (!n) return null;
  const k = Math.max(1, m.servings);
  return { calories: n.calories * k, protein: n.protein * k, carbs: n.carbs * k, fat: n.fat * k };
};
const totalOf = (meals: PlannedMeal[]) => sumNutrition(meals.map(scaled));

function DayTotal({ meals, prefs }: { meals: PlannedMeal[]; prefs: Prefs }) {
  const t = totalOf(meals);
  if (!t.calories) return null;
  return (
    <p className="day-macros">
      Day total: <strong>{t.calories.toLocaleString()} cal</strong>
      {prefs.calorieGoal ? ` of ${prefs.calorieGoal.toLocaleString()}` : ""}, {t.protein}g protein, {t.carbs}g carbs, {t.fat}g fat
    </p>
  );
}

const MACROS: { key: keyof Nutrition; label: string; unit: string; goal: keyof Prefs }[] = [
  { key: "calories", label: "Calories", unit: "", goal: "calorieGoal" },
  { key: "protein", label: "Protein", unit: "g", goal: "proteinGoal" },
  { key: "carbs", label: "Carbs", unit: "g", goal: "carbsGoal" },
  { key: "fat", label: "Fat", unit: "g", goal: "fatGoal" },
];

/** Today's calories and macros: what you've marked as eaten, what's still planned, and your goal. */
function TodayTracker({ meals, prefs }: { meals: PlannedMeal[]; prefs: Prefs }) {
  const eaten = totalOf(meals.filter((m) => m.eaten));
  const planned = totalOf(meals);
  const hasGoals = MACROS.some((m) => prefs[m.goal]);
  if (!meals.length && !hasGoals) return null;

  return (
    <section className="panel section tracker" aria-label="Today's nutrition">
      <div className="section-head" style={{ marginBottom: 0 }}>
        <h2>Today</h2>
        {!hasGoals && (
          <Link href="/settings" className="small">
            Set daily goals
          </Link>
        )}
      </div>
      <div className="big-cal">
        <b>{eaten.calories.toLocaleString()}</b>
        <span className="muted">
          {prefs.calorieGoal ? `of ${prefs.calorieGoal.toLocaleString()} cal eaten` : "cal eaten"}
          {planned.calories > eaten.calories ? `, ${(planned.calories - eaten.calories).toLocaleString()} more planned` : ""}
        </span>
      </div>
      {MACROS.map((m) => {
        const goal = prefs[m.goal] as number | null;
        const scale = goal || 1;
        const eatPct = Math.min(100, (eaten[m.key] / scale) * 100);
        const planPct = Math.min(100, (planned[m.key] / scale) * 100);
        const over = goal !== null && eaten[m.key] > goal;
        return (
          <div className="bar-row" key={m.key}>
            <span className="label">{m.label}</span>
            {goal ? (
              <div className="bar" role="img" aria-label={`${m.label}: ${eaten[m.key]}${m.unit} eaten of ${goal}${m.unit}`}>
                <i className="planned" style={{ width: `${planPct}%` }} />
                <i className={over ? "over" : ""} style={{ width: `${eatPct}%` }} />
              </div>
            ) : (
              <span className="muted small">No goal set</span>
            )}
            <span className="val">
              {eaten[m.key].toLocaleString()}
              {goal ? ` / ${goal.toLocaleString()}` : ""}
              {m.unit}
            </span>
          </div>
        );
      })}
      <div className="legend">
        <span><i />Eaten</span>
        <span><i className="planned" />Planned</span>
      </div>
      {!meals.length && <p className="muted small">Nothing planned for today yet.</p>}
    </section>
  );
}
