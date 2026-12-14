import { rankRecipes } from "@/lib/rank";
import { filterSamples } from "@/lib/sampleRecipes";
import type { Ingredient, Recipe, RecipeSearchRequest, RecipeSearchResponse } from "@/lib/types";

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
  analyzedInstructions?: { steps: { step: string }[] }[];
};

const toIngredient = (i: SpoonIngredient): Ingredient => ({
  name: i.name,
  amount: Math.round((i.amount || 0) * 100) / 100,
  unit: i.unit || "",
  // Spoonacular sometimes lists several aisles ("Produce;Spices"); keep the first.
  aisle: (i.aisle || "Other").split(";")[0].trim() || "Other",
});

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
    steps: (r.analyzedInstructions ?? []).flatMap((s) => s.steps.map((x) => x.step)),
    dishTypes: r.dishTypes ?? [],
    diets: r.diets ?? [],
  };
}

async function searchSpoonacular(key: string, names: string[], body: RecipeSearchRequest) {
  const params = new URLSearchParams({
    apiKey: key,
    includeIngredients: names.join(","),
    sort: "max-used-ingredients",
    fillIngredients: "true",
    addRecipeInformation: "true",
    addRecipeInstructions: "true",
    instructionsRequired: "true",
    ignorePantry: "true",
    number: "20",
  });
  if (body.type) params.set("type", body.type);
  if (body.diet) params.set("diet", body.diet);
  if (body.maxReadyTime) params.set("maxReadyTime", String(body.maxReadyTime));

  const res = await fetch(`${SPOONACULAR}?${params}`, { cache: "no-store" });
  if (!res.ok) throw Object.assign(new Error(`Spoonacular ${res.status}`), { status: res.status });
  const data = (await res.json()) as { results?: SpoonResult[] };
  return (data.results ?? []).map(toRecipe);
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
  };

  // Ask for recipes built around the items that expire first (Spoonacular works best with a short list).
  const byUrgency = [...pantry].sort((a, b) => (a.daysLeft ?? 999) - (b.daysLeft ?? 999));
  const names = byUrgency.slice(0, 8).map((p) => p.name);

  const key = process.env.SPOONACULAR_API_KEY;
  let recipes: Recipe[] | null = null;
  let notice: string | undefined;

  if (key) {
    try {
      recipes = await searchSpoonacular(key, names, clean);
      // Too narrow? Try again with just the three most urgent items.
      if (recipes.length < 4 && names.length > 3) {
        const more = await searchSpoonacular(key, names.slice(0, 3), clean);
        const ids = new Set(recipes.map((r) => r.id));
        recipes = [...recipes, ...more.filter((r) => !ids.has(r.id))];
      }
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
  const ranked = rankRecipes(recipes ?? filterSamples(clean.type, clean.diet, clean.maxReadyTime), pantry).slice(0, 12);

  return Response.json({ recipes: ranked, source, notice } satisfies RecipeSearchResponse);
}
