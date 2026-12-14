"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { supabase } from "@/lib/supabase";
import type { PantryItem, RankedRecipe, Recipe, RecipeSearchResponse } from "@/lib/types";
import { daysUntil, money } from "@/lib/dates";
import { STAPLES_TEXT } from "@/lib/ingredients";
import { rankRecipes, diversify } from "@/lib/rank";
import Shell from "../Shell";
import { AddToPlan, AllergyWarning, RecipeDetails, RecipeImage, snapshot } from "../RecipeParts";
import { usePrefs } from "../usePrefs";
import { allergenLabel } from "@/lib/allergens";
import { nutritionOf } from "@/lib/sampleRecipes";
import { Icon, ICONS, useToast } from "../ui";

const MEALS = [
  ["", "Any meal"], ["breakfast", "Breakfast"], ["main course", "Main course"], ["soup", "Soup"], ["salad", "Salad"], ["snack", "Snack"],
];
const DIETS = [
  ["", "No diet"], ["vegetarian", "Vegetarian"], ["vegan", "Vegan"], ["gluten free", "Gluten free"], ["dairy free", "Dairy free"], ["pescatarian", "Pescatarian"],
];
const TIMES = [["", "Any time"], ["15", "15 min or less"], ["30", "30 min or less"], ["45", "45 min or less"], ["60", "1 hour or less"]];

const LAST_SEARCH = "ff-last-search";
const PAGE = 12;

/** "Cook now" = nothing to buy; "Need to buy" = one or more ingredients missing. */
type Fit = "all" | "now" | "buy";
const FITS: { key: Fit; label: string; test: (r: RankedRecipe) => boolean }[] = [
  { key: "all", label: "All", test: () => true },
  { key: "now", label: "Cook now", test: (r) => r.missing.length === 0 },
  { key: "buy", label: "Need to buy", test: (r) => r.missing.length > 0 },
];

export default function RecipesPage() {
  return (
    <Shell title="What can I cook?" intro="Recipes ranked by how much of your food they use, what expires first, and what costs least.">
      {(userId) => <Recipes userId={userId} />}
    </Shell>
  );
}

function Recipes({ userId }: { userId: string }) {
  const [pantry, setPantry] = useState<PantryItem[] | null>(null);
  const [saved, setSaved] = useState<Recipe[]>([]);
  const [view, setView] = useState<"find" | "saved">("find");
  const [fit, setFit] = useState<Fit>("all");
  const [shown, setShown] = useState(PAGE);
  const [type, setType] = useState("");
  const [diet, setDiet] = useState("");
  const [time, setTime] = useState("");
  const [result, setResult] = useState<RecipeSearchResponse | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [open, setOpen] = useState<Recipe | null>(null);
  const [planning, setPlanning] = useState<Recipe | null>(null);
  const toast = useToast();
  const { prefs } = usePrefs();
  const avoid = prefs.hideAllergens ? prefs.allergens : [];

  const load = useCallback(async () => {
    const [p, s] = await Promise.all([
      supabase.from("ff_pantry_items").select("*"),
      supabase.from("ff_saved_recipes").select("recipe").order("created_at", { ascending: false }),
    ]);
    if (p.error) setError(p.error.message);
    setPantry((p.data as PantryItem[]) ?? []);
    setSaved(((s.data as { recipe: Recipe }[]) ?? []).map((r) => r.recipe));
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- loading data when the page opens
    load();
    try {
      const last = sessionStorage.getItem(`${LAST_SEARCH}-${userId}`);
      if (last) setResult(JSON.parse(last));
    } catch {}
  }, [load, userId]);

  const pantryForRanking = useMemo(() => (pantry ?? []).map((p) => ({ name: p.name, daysLeft: daysUntil(p.expires_on) })), [pantry]);

  const search = async () => {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/recipes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pantry: pantryForRanking, type, diet, maxReadyTime: time ? Number(time) : undefined, avoid }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Search failed.");
      setResult(data);
      setShown(PAGE);
      try {
        sessionStorage.setItem(`${LAST_SEARCH}-${userId}`, JSON.stringify(data));
      } catch {}
    } catch (e) {
      setError((e as Error).message);
    }
    setBusy(false);
  };

  const savedIds = new Set(saved.map((r) => r.id));
  const toggleSave = async (r: Recipe) => {
    if (savedIds.has(r.id)) {
      setSaved((s) => s.filter((x) => x.id !== r.id));
      const { error } = await supabase.from("ff_saved_recipes").delete().eq("recipe_id", r.id);
      toast.show(error ? `Couldn't remove it: ${error.message}` : "Removed from saved recipes.");
    } else {
      setSaved((s) => [snapshot(r), ...s]);
      const { error } = await supabase.from("ff_saved_recipes").insert({ recipe_id: r.id, recipe: snapshot(r) });
      toast.show(error ? `Couldn't save it: ${error.message}` : "Saved. Find it under Saved.");
    }
  };

  // Saved recipes are re-ranked against today's pantry, so their "uses" info stays current.
  const savedRanked = useMemo(() => rankRecipes(saved, pantryForRanking, { keepAll: true }), [saved, pantryForRanking]);
  // Search results are re-ranked against the pantry as it is now, so "Cook now" stays right after you add or use up items.
  const foundRanked = useMemo(
    () => diversify(rankRecipes(result?.recipes ?? [], pantryForRanking, { keepAll: true }), pantryForRanking),
    [result, pantryForRanking],
  );
  const ranked = view === "find" ? foundRanked : savedRanked;
  const fitTest = FITS.find((f) => f.key === fit)!.test;
  const list = ranked.filter(fitTest);
  const chooseFit = (f: Fit) => {
    setFit(f);
    setShown(PAGE);
  };

  if (pantry === null) return <p className="muted pad">Loading…</p>;

  return (
    <>
      <div className="seg" role="group" aria-label="Show">
        <button type="button" aria-pressed={view === "find"} onClick={() => { setView("find"); setShown(PAGE); }}>
          Find recipes
        </button>
        <button type="button" aria-pressed={view === "saved"} onClick={() => { setView("saved"); setShown(PAGE); }}>
          Saved ({saved.length})
        </button>
      </div>

      {view === "find" && (
        <>
          {pantry.length === 0 ? (
            <div className="empty">
              <h3>Add food to your pantry first</h3>
              <p>Recipes are matched to what you have, so start with a few items from your fridge.</p>
              <Link className="btn primary" href="/">
                Go to pantry
              </Link>
            </div>
          ) : (
            <div className="panel stack">
              <div className="filters">
                <Select id="f-meal" label="Meal" value={type} onChange={setType} options={MEALS} />
                <Select id="f-diet" label="Diet" value={diet} onChange={setDiet} options={DIETS} />
                <Select id="f-time" label="Time" value={time} onChange={setTime} options={TIMES} />
              </div>
              {prefs.allergens.length > 0 && (
                <p className="muted small">
                  {prefs.hideAllergens ? "Leaving out recipes with " : "Warning about "}
                  {prefs.allergens.map((k) => allergenLabel(k).toLowerCase()).join(", ")}.{" "}
                  <Link href="/settings">Change allergies</Link>
                </p>
              )}
              <button className="btn primary block" onClick={search} disabled={busy}>
                {busy ? "Searching…" : `Find recipes for my ${pantry.length} items`}
              </button>
            </div>
          )}
          {error && <p className="notice error section">{error}</p>}
          {result?.notice && <p className="notice section">{result.notice}</p>}
          {result && result.recipes.length === 0 && (
            <div className="empty section">
              <h3>No recipes match those filters</h3>
              <p>Try a different meal or time, or add more items to your pantry.</p>
            </div>
          )}
        </>
      )}

      {view === "saved" && saved.length === 0 && (
        <div className="empty">
          <h3>No saved recipes yet</h3>
          <p>Tap Save on any recipe to keep it here.</p>
        </div>
      )}

      {ranked.length > 0 && (
        <div className="section">
          <div className="chips" role="group" aria-label="Filter recipes">
            {FITS.map((f) => (
              <button key={f.key} type="button" className="chip" aria-pressed={fit === f.key} onClick={() => chooseFit(f.key)}>
                {f.label} ({ranked.filter(f.test).length})
              </button>
            ))}
          </div>
          <p className="muted small" style={{ marginTop: 8 }}>
            {fit === "now"
              ? `Meals you can make with only what's in your pantry (plus basics: ${STAPLES_TEXT}).`
              : fit === "buy"
                ? "Meals that use your food but need a few more ingredients, fewest to buy first."
                : "Every match, best first."}
          </p>
        </div>
      )}

      {ranked.length > 0 && list.length === 0 && (
        <div className="empty section">
          <h3>{fit === "now" ? "Nothing you can make with only what you have" : "Every match can be made without shopping"}</h3>
          <p>{fit === "now" ? "Try Need to buy, or add more of what's in your kitchen to the pantry." : "Switch to Cook now to see them."}</p>
        </div>
      )}

      {list.length > 0 && (
        <div className="recipe-list section">
          {(fit === "buy" ? [...list].sort((a, b) => a.missing.length - b.missing.length || b.score - a.score) : list).slice(0, shown).map((r, i) => (
            <RecipeCard
              key={r.id}
              recipe={r}
              rank={view === "find" ? i + 1 : undefined}
              saved={savedIds.has(r.id)}
              allergens={prefs.allergens}
              onOpen={() => setOpen(r)}
              onPlan={() => setPlanning(r)}
              onSave={() => toggleSave(r)}
            />
          ))}
          {list.length > shown && (
            <button className="btn block" onClick={() => setShown((n) => n + PAGE)}>
              Show {Math.min(PAGE, list.length - shown)} more ({list.length - shown} left)
            </button>
          )}
        </div>
      )}

      {open && (
        <RecipeDetails
          recipe={open}
          pantry={pantry}
          allergens={prefs.allergens}
          onClose={() => setOpen(null)}
          footer={
            <button
              className="btn primary block"
              onClick={() => {
                setPlanning(open);
                setOpen(null);
              }}
            >
              Add to plan
            </button>
          }
        />
      )}
      {planning && (
        <AddToPlan
          recipe={planning}
          onClose={() => setPlanning(null)}
          onAdded={(msg) => {
            setPlanning(null);
            toast.show(msg);
          }}
        />
      )}
      {toast.node}
    </>
  );
}

function Select({ id, label, value, onChange, options }: { id: string; label: string; value: string; onChange: (v: string) => void; options: string[][] }) {
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map(([v, l]) => (
          <option key={v} value={v}>
            {l}
          </option>
        ))}
      </select>
    </div>
  );
}

function RecipeCard({
  recipe: r,
  rank,
  saved,
  allergens,
  onOpen,
  onPlan,
  onSave,
}: {
  recipe: RankedRecipe;
  rank?: number;
  saved: boolean;
  allergens: string[];
  onOpen: () => void;
  onPlan: () => void;
  onSave: () => void;
}) {
  const n = nutritionOf(r);
  return (
    <article className="recipe">
      <div className="recipe-top">
        <RecipeImage recipe={r} className="recipe-img" />
        <div className="recipe-body">
          {rank && <div className="rank">#{rank}</div>}
          <h3>
            <button onClick={onOpen} style={{ all: "unset", cursor: "pointer" }}>
              {r.title}
            </button>
          </h3>
          <div className="facts">
            <span className="tag">{money(r.pricePerServing)} / serving</span>
            {r.readyInMinutes > 0 && <span className="tag">{r.readyInMinutes} min</span>}
            {r.expiring.length > 0 && <span className="tag herb">Uses {r.expiring.length} expiring</span>}
          </div>
          {n && (
            <div className="facts" style={{ marginTop: 6 }}>
              <span className="tag">{n.calories} cal</span>
              <span className="tag">{n.protein}g protein</span>
              <span className="tag">{n.carbs}g carbs</span>
              <span className="tag">{n.fat}g fat</span>
            </div>
          )}
          {allergens.length > 0 && (
            <div className="facts" style={{ marginTop: 6 }}>
              <AllergyWarning recipe={r} allergens={allergens} compact />
            </div>
          )}
        </div>
      </div>
      <div style={{ padding: "0 14px" }}>
        <p className="uses">
          {r.used.length > 0 ? (
            <>
              <strong>
                Uses {r.used.length} of your items:
              </strong>{" "}
              {r.used.join(", ").toLowerCase()}
            </>
          ) : (
            <span className="muted">Uses none of your current items.</span>
          )}
        </p>
        <p className="uses muted" style={{ marginTop: 2 }}>
          {r.missing.length === 0 ? (
            <strong style={{ color: "var(--herb-dark)" }}>Nothing to buy. You have everything.</strong>
          ) : (
            `To buy (${r.missing.length}): ${r.missing.map((m) => m.name).join(", ")}`
          )}
        </p>
      </div>
      <div className="recipe-foot">
        <button className="btn primary small" onClick={onPlan}>
          Add to plan
        </button>
        <button className="btn small" onClick={onOpen}>
          View recipe
        </button>
        <button className="btn small" onClick={onSave} aria-pressed={saved}>
          <Icon d={ICONS.heart} size={16} />
          {saved ? "Saved" : "Save"}
        </button>
      </div>
    </article>
  );
}
