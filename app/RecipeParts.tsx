"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import type { Ingredient, Nutrition, PantryItem, Recipe, Slot } from "@/lib/types";
import { allergensIn } from "@/lib/allergens";
import { nutritionOf, stepsOf } from "@/lib/sampleRecipes";
import { addDays, monthDay, money, toISODate, today, weekdayShort } from "@/lib/dates";
import { isStaple, sameIngredient } from "@/lib/ingredients";
import { initials, Sheet } from "./ui";

/** Keep only the recipe fields worth saving (drops the ranking numbers). */
export function snapshot(r: Recipe): Recipe {
  const { id, title, image, readyInMinutes, servings, pricePerServing, sourceUrl, ingredients, steps, dishTypes, diets, sample } = r;
  return { id, title, image, readyInMinutes, servings, pricePerServing, sourceUrl, ingredients, steps, dishTypes, diets, sample };
}

export function formatAmount(i: Pick<Ingredient, "amount" | "unit">): string {
  if (!i.amount) return i.unit;
  const n = Number.isInteger(i.amount) ? String(i.amount) : String(Math.round(i.amount * 100) / 100);
  return `${n}${i.unit ? " " + i.unit : ""}`;
}

export function RecipeImage({ recipe, className }: { recipe: Recipe; className: string }) {
  // Some API recipes list a photo that no longer exists; show initials instead of a broken image.
  const [failed, setFailed] = useState<string | null>(null);
  if (recipe.image && failed !== recipe.image)
    // eslint-disable-next-line @next/next/no-img-element -- remote recipe photos from the API
    return <img src={recipe.image} alt="" className={className} loading="lazy" onError={() => setFailed(recipe.image)} />;
  return (
    <div className={`${className} placeholder`} aria-hidden="true">
      {initials(recipe.title)}
    </div>
  );
}

/** Full recipe: photo, facts, ingredients marked "have" or "need", and steps. */
export function RecipeDetails({
  recipe,
  pantry,
  allergens,
  onClose,
  footer,
}: {
  recipe: Recipe;
  pantry: PantryItem[];
  allergens: string[];
  onClose: () => void;
  footer?: React.ReactNode;
}) {
  const nutrition = nutritionOf(recipe);
  const steps = stepsOf(recipe);
  return (
    <Sheet title={recipe.title} onClose={onClose}>
      {recipe.image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="hero" src={recipe.image} alt="" onError={(e) => (e.currentTarget.style.display = "none")} />
      )}
      <AllergyWarning recipe={recipe} allergens={allergens} />
      <div className="facts" style={{ marginBottom: 14 }}>
        {recipe.readyInMinutes > 0 && <span className="tag">{recipe.readyInMinutes} min</span>}
        <span className="tag">{money(recipe.pricePerServing)} per serving</span>
        <span className="tag">Serves {recipe.servings}</span>
      </div>
      {nutrition && (
        <>
          <h3 style={{ marginBottom: 8 }}>Nutrition per serving</h3>
          <MacroGrid n={nutrition} />
          {recipe.sample && <p className="muted small" style={{ marginTop: 6 }}>Estimated from typical ingredient values.</p>}
        </>
      )}
      <h3 style={{ margin: "16px 0 8px" }}>Ingredients</h3>
      <ul className="ing-list">
        {recipe.ingredients.map((ing) => {
          const owned = pantry.some((p) => sameIngredient(p.name, ing.name));
          const have = owned || isStaple(ing.name);
          return (
            <li key={ing.name} className={have ? "have" : "need"}>
              <span className="mark" aria-hidden="true">{have ? "✓" : "+"}</span>
              <span>
                {formatAmount(ing)} {ing.name}
                <span className="muted small"> {owned ? "(in your pantry)" : have ? "(kitchen staple)" : "(to buy)"}</span>
              </span>
            </li>
          );
        })}
      </ul>
      {steps.length > 0 && (
        <>
          <h3 style={{ margin: "18px 0 8px" }}>Steps</h3>
          <ol className="steps">
            {steps.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ol>
        </>
      )}
      {recipe.sourceUrl && (
        <p style={{ marginTop: 16 }}>
          <a href={recipe.sourceUrl} target="_blank" rel="noopener noreferrer">
            Open the original recipe
          </a>
        </p>
      )}
      {recipe.sample && <p className="muted small" style={{ marginTop: 16 }}>One of FridgeFirst&apos;s built-in recipes. The cost is an estimate.</p>}
      {footer && <div style={{ marginTop: 18 }}>{footer}</div>}
    </Sheet>
  );
}

const SLOTS: Slot[] = ["breakfast", "lunch", "dinner"];

/** Pick a day, meal and number of servings, then save the recipe to the meal plan. */
export function AddToPlan({ recipe, onClose, onAdded }: { recipe: Recipe; onClose: () => void; onAdded: (msg: string) => void }) {
  const days = Array.from({ length: 7 }, (_, i) => addDays(today(), i));
  const [day, setDay] = useState(toISODate(days[0]));
  const [slot, setSlot] = useState<Slot>(recipe.dishTypes.includes("breakfast") ? "breakfast" : "dinner");
  const [servings, setServings] = useState(Math.min(Math.max(recipe.servings, 1), 12));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const save = async () => {
    setBusy(true);
    const { error } = await supabase.from("ff_meal_plan").insert({ day, slot, servings, recipe: snapshot(recipe) });
    setBusy(false);
    if (error) return setError(error.message);
    const d = days.find((x) => toISODate(x) === day)!;
    onAdded(`Added to ${weekdayShort(d)} ${slot}.`);
  };

  return (
    <Sheet title="Add to your plan" onClose={onClose}>
      <p className="muted" style={{ marginBottom: 14 }}>{recipe.title}</p>
      <div className="stack">
        <div>
          <label id="day-label">Day</label>
          <div className="chips" role="group" aria-labelledby="day-label">
            {days.map((d, i) => {
              const v = toISODate(d);
              return (
                <button key={v} type="button" className="chip" aria-pressed={day === v} onClick={() => setDay(v)}>
                  {i === 0 ? "Today" : i === 1 ? "Tomorrow" : `${weekdayShort(d)} ${monthDay(d).split(" ")[1]}`}
                </button>
              );
            })}
          </div>
        </div>
        <div>
          <label id="slot-label">Meal</label>
          <div className="chips" role="group" aria-labelledby="slot-label">
            {SLOTS.map((s) => (
              <button key={s} type="button" className="chip" aria-pressed={slot === s} onClick={() => setSlot(s)} style={{ textTransform: "capitalize" }}>
                {s}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label id="serv-label">Servings</label>
          <div className="row" style={{ alignItems: "center" }}>
            <Stepper value={servings} onChange={setServings} label="servings" />
            <span className="muted">{money(recipe.pricePerServing * servings)} estimated</span>
          </div>
        </div>
        {error && <p className="notice error">{error}</p>}
        <button className="btn primary block" onClick={save} disabled={busy}>
          {busy ? "Adding…" : "Add to plan"}
        </button>
      </div>
    </Sheet>
  );
}

export function Stepper({ value, onChange, label }: { value: number; onChange: (n: number) => void; label: string }) {
  return (
    <span className="stepper" style={{ flex: "none" }}>
      <button type="button" onClick={() => onChange(Math.max(1, value - 1))} aria-label={`Fewer ${label}`} disabled={value <= 1}>
        −
      </button>
      <span aria-live="polite">{value}</span>
      <button type="button" onClick={() => onChange(Math.min(12, value + 1))} aria-label={`More ${label}`} disabled={value >= 12}>
        +
      </button>
    </span>
  );
}

/** Red box listing which of the user's allergens a recipe contains. Shows nothing when there are none. */
export function AllergyWarning({ recipe, allergens, compact = false }: { recipe: Recipe; allergens: string[]; compact?: boolean }) {
  const hits = allergensIn(recipe, allergens);
  if (!hits.length) return null;
  if (compact)
    return (
      <span className="tag soon" title={hits.map((h) => `${h.label}: ${h.ingredients.join(", ")}`).join("; ")}>
        Contains {hits.map((h) => h.label.toLowerCase()).join(", ")}
      </span>
    );
  return (
    <div className="allergy" role="alert">
      <strong>Allergy warning.</strong>{" "}
      {hits.map((h) => `${h.label} (${h.ingredients.join(", ").toLowerCase()})`).join("; ")}.
    </div>
  );
}

/** Calories and macros in a row of four. */
export function MacroGrid({ n, goals }: { n: Nutrition; goals?: Partial<Record<keyof Nutrition, number | null>> }) {
  const cells: [keyof Nutrition, string, string][] = [
    ["calories", "Calories", ""],
    ["protein", "Protein", "g"],
    ["carbs", "Carbs", "g"],
    ["fat", "Fat", "g"],
  ];
  return (
    <div className="macros">
      {cells.map(([k, label, unit]) => {
        const goal = goals?.[k];
        return (
          <div key={k}>
            <b>
              {Math.round(n[k]).toLocaleString()}
              {unit}
            </b>
            <span>{label}</span>
            {goal ? <span className="of-goal">{Math.round((n[k] / goal) * 100)}% of goal</span> : null}
          </div>
        );
      })}
    </div>
  );
}

export const sumNutrition = (list: (Nutrition | null)[]): Nutrition =>
  list.reduce<Nutrition>(
    (t, n) => (n ? { calories: t.calories + n.calories, protein: t.protein + n.protein, carbs: t.carbs + n.carbs, fat: t.fat + n.fat } : t),
    { calories: 0, protein: 0, carbs: 0, fat: 0 },
  );
