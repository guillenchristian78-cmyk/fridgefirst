import { diversify, isMinor, rankRecipes } from "@/lib/rank";
import { filterSamples } from "@/lib/sampleRecipes";
import type { Ingredient, Nutrition, Recipe, RecipeSearchRequest, RecipeSearchResponse } from "@/lib/types";
import { ALLERGENS, ALLERGEN_KEYS, allergensIn } from "@/lib/allergens";

// Recipe search runs on the server so the Spoonacular key never reaches the browser.

const SPOONACULAR = "https://api.spoonacular.com/recipes/complexSearch";
const TYPES = new Set(["breakfast", "main course", "soup", "salad", "snack", "side dish"]);
const DIETS = new Set(["vegetarian", "vegan", "gluten free", "dairy free", "pescatarian"]);

type SpoonIngredient = { name: string; amount: number; unit: string; aisle: string | null };
type SpoonResult = {
  id: number;
  title: string;
  image?: string;
  readyInMinutes?: number;
  servings?: number;
  pricePerServing?: number;
  sourceUrl?: string;
  dishTypes?: string[];
  diets?: string[];
  usedIngredients?: SpoonIngredient[];
  missedIngredients?: SpoonIngredient[];
  instructions?: string | null;
  analyzedInstructions?: { steps: { step: string }[] }[];
  nutrition?: { nutrients?: { name: string; amount: number }[] };
};

const toIngredient = (i: SpoonIngredient): Ingredient => ({
  name: i.name,
  amount: Math.round((i.amount || 0) * 100) / 100,
  unit: i.unit || "",
  // Spoonacular sometimes lists several aisles ("Produce;Spices"); keep the first.
  aisle: (i.aisle || "Other").split(";")[0].trim() || "Other",
});

function toNutrition(r: SpoonResult): Nutrition | null {
  const list = r.nutrition?.nutrients;
  if (!list?.length) return null;
  const get = (name: string) => Math.round(list.find((n) => n.name === name)?.amount ?? 0);
  return { calories: get("Calories"), protein: get("Protein"), carbs: get("Carbohydrates"), fat: get("Fat") };
}

const tidy = (t: string) =>
  t.replace(/<[^>]+>/g, " ").replace(/&nbsp;|\u00a0/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();

/**
 * Spoonacular's pre-split steps sometimes cut temperatures ("Preheat oven to 350°F" becomes
 * "Preheat oven to 35"), so use the recipe's original instructions when they exist.
 */
function stepsFrom(r: SpoonResult): string[] {
  const raw = r.instructions ?? "";
  let steps: string[] = [];
  if (/<li/i.test(raw)) {
    steps = [...raw.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)].map((m) => tidy(m[1]));
  } else if (raw.trim()) {
    steps = raw.split(/<\/?(?:p|br|ol|ul)[^>]*>|\n+/i).map(tidy);
    // One long paragraph: break it into steps of about two sentences each.
    if (steps.filter(Boolean).length === 1 && steps.join("").length > 350) {
      const sentences = tidy(raw).match(/[^.!?]+[.!?]+(?:\s|$)|[^.!?]+$/g) ?? [];
      steps = [];
      for (let i = 0; i < sentences.length; i += 2) steps.push(sentences.slice(i, i + 2).join(" ").trim());
    }
  }
  steps = steps.map((x) => x.replace(/^\d+[.)]\s*/, "").trim()).filter((x) => x.length > 2);
  if (steps.length === 0) steps = (r.analyzedInstructions ?? []).flatMap((s) => s.steps.map((x) => tidy(x.step)));
  // Last resort: repair a cut-off oven temperature ("oven to 35" → "oven to 350°F").
  return steps.map((x) => x.replace(/\b((?:oven|heat)[^.]*?\bto )([2-5]\d)(?=\s*(?:$|[.,;]))/i, "$1$20°F"));
}

/** Recipes whose steps are just a link or one vague line aren't worth showing. */
function hasUsableSteps(r: Recipe) {
  const text = r.steps.join(" ");
  return text.length >= 150 && !/read the (?:detailed |full )?instructions|instructions (?:on|at) |see (?:the )?(?:original|full) recipe/i.test(text);
}

function toRecipe(r: SpoonResult): Recipe {
  const seen = new Set<string>();
  const ingredients = [...(r.usedIngredients ?? []), ...(r.missedIngredients ?? [])]
    .map(toIngredient)
    .filter((i) => !seen.has(i.name) && seen.add(i.name));
  return {
    id: r.id,
    title: r.title,
    image: r.image ?? null,
    readyInMinutes: r.readyInMinutes ?? 0,
    servings: r.servings || 1,
    pricePerServing: Math.round(r.pricePerServing ?? 0),
    sourceUrl: r.sourceUrl ?? null,
    ingredients,
    steps: stepsFrom(r),
    dishTypes: r.dishTypes ?? [],
    diets: r.diets ?? [],
    nutrition: toNutrition(r),
  };
}

type Sort = "max-used-ingredients" | "min-missing-ingredients";

// Remembers recent searches for a few hours so repeating one doesn't use up the free daily limit.
const cache = new Map<string, { at: number; recipes: Recipe[] }>();
const CACHE_MS = 6 * 60 * 60 * 1000;

async function searchSpoonacular(key: string, names: string[], body: RecipeSearchRequest, sort: Sort, number = 20) {
  const params = new URLSearchParams({
    apiKey: key,
    includeIngredients: names.join(","),
    sort,
    fillIngredients: "true",
    addRecipeInformation: "true",
    addRecipeInstructions: "true",
    addRecipeNutrition: "true",
    instructionsRequired: "true",
    ignorePantry: "true",
    number: String(number),
  });
  if (body.type) params.set("type", body.type);
  if (body.diet) params.set("diet", body.diet);
  if (body.maxReadyTime) params.set("maxReadyTime", String(body.maxReadyTime));
  if (body.avoid?.length) {
    params.set("intolerances", ALLERGENS.filter((a) => body.avoid!.includes(a.key)).map((a) => a.spoonacular).join(","));
  }

  const cacheKey = [...params].filter(([k]) => k !== "apiKey").join("&");
  const hit = cache.get(cacheKey);
  if (hit && Date.now() - hit.at < CACHE_MS) return hit.recipes;

  const res = await fetch(`${SPOONACULAR}?${params}`, { cache: "no-store" });
  if (!res.ok) throw Object.assign(new Error(`Spoonacular ${res.status}`), { status: res.status });
  const data = (await res.json()) as { results?: SpoonResult[] };
  const recipes = (data.results ?? []).map(toRecipe).filter(hasUsableSteps);
  cache.set(cacheKey, { at: Date.now(), recipes });
  return recipes;
}

export async function POST(request: Request) {
  let body: RecipeSearchRequest;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Send the pantry as JSON." }, { status: 400 });
  }

  const pantry = (Array.isArray(body.pantry) ? body.pantry : [])
    .filter((p) => typeof p?.name === "string" && p.name.trim())
    .slice(0, 60)
    .map((p) => ({ name: p.name.trim(), daysLeft: typeof p.daysLeft === "number" ? p.daysLeft : null }));
  if (pantry.length === 0) {
    return Response.json({ error: "Add a few items to your pantry first." }, { status: 400 });
  }
  const clean: RecipeSearchRequest = {
    pantry,
    type: body.type && TYPES.has(body.type) ? body.type : undefined,
    diet: body.diet && DIETS.has(body.diet) ? body.diet : undefined,
    maxReadyTime: body.maxReadyTime && body.maxReadyTime > 0 ? Math.min(body.maxReadyTime, 240) : undefined,
    avoid: Array.isArray(body.avoid) ? body.avoid.filter((k) => ALLERGEN_KEYS.has(k)) : [],
  };

  // Ask for recipes built around the items that expire first (Spoonacular works best with a short list).
  const byUrgency = [...pantry].sort((a, b) => (a.daysLeft ?? 999) - (b.daysLeft ?? 999));
  const names = byUrgency.slice(0, 8).map((p) => p.name);

  const key = process.env.SPOONACULAR_API_KEY;
  let recipes: Recipe[] | null = null;
  let notice: string | undefined;

  if (key) {
    try {
      // One search for recipes that use as much of your food as possible, plus a small search for each
      // main item (chicken, ground beef, pasta…), so every food you have gets its own dishes.
      const mains = byUrgency.map((p) => p.name).filter((n) => !isMinor(n)).slice(0, 4);
      const lists = await Promise.all([
        searchSpoonacular(key, names, clean, "max-used-ingredients", 20),
        ...mains.map((n) => searchSpoonacular(key, [n], clean, "min-missing-ingredients", 8)),
      ]);
      const seen = new Set<number>();
      recipes = lists.flat().filter((r) => !seen.has(r.id) && seen.add(r.id));
    } catch (e) {
      const status = (e as { status?: number }).status;
      notice =
        status === 402 || status === 429
          ? "The recipe service's free daily limit has been reached, so these are FridgeFirst's built-in recipes. Full search comes back tomorrow."
          : "The recipe service didn't respond, so these are FridgeFirst's built-in recipes.";
    }
  } else {
    notice = "No recipe API key is set, so these are FridgeFirst's built-in recipes.";
  }

  const source: RecipeSearchResponse["source"] = recipes ? "spoonacular" : "sample";
  // Double-check the API's allergy filter against the ingredient list, and apply it to the built-in recipes.
  const candidates = (recipes ?? filterSamples(clean.type, clean.diet, clean.maxReadyTime)).filter(
    (r) => allergensIn(r, clean.avoid ?? []).length === 0,
  );
  let ranked = rankRecipes(candidates, pantry);
  // Also include FridgeFirst's own recipes that use your food. Their steps are written in full detail,
  // and they keep "Cook now" useful, since real recipes almost always need an extra sauce or spice.
  if (recipes) {
    const builtIn = filterSamples(clean.type, clean.diet, clean.maxReadyTime).filter(
      (r) => allergensIn(r, clean.avoid ?? []).length === 0,
    );
    ranked = [...ranked, ...rankRecipes(builtIn, pantry)].sort((a, b) => b.score - a.score);
  }
  ranked = diversify(ranked, pantry).slice(0, 60);

  return Response.json({ recipes: ranked, source, notice } satisfies RecipeSearchResponse);
}
