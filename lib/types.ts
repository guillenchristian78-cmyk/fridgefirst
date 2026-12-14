/** One ingredient line of a recipe. `aisle` is the store section, e.g. "Produce". */
export type Ingredient = { name: string; amount: number; unit: string; aisle: string };

/** Per-serving nutrition. Calories in kcal, the rest in grams. */
export type Nutrition = { calories: number; protein: number; carbs: number; fat: number };

/** A recipe as the app uses it, whether it came from Spoonacular or the built-in samples. */
export type Recipe = {
  id: number;
  title: string;
  image: string | null;
  readyInMinutes: number;
  servings: number;
  /** Estimated cost per serving, in cents. */
  pricePerServing: number;
  sourceUrl: string | null;
  ingredients: Ingredient[];
  steps: string[];
  dishTypes: string[];
  diets: string[];
  /** Per serving. Null when the source has no nutrition data. */
  nutrition?: Nutrition | null;
  sample?: boolean;
};

/** A recipe plus how well it fits the user's pantry (worked out by lib/rank.ts). */
export type RankedRecipe = Recipe & {
  score: number;
  /** Pantry item names the recipe uses. */
  used: string[];
  /** Pantry item names the recipe uses that expire within 5 days. */
  expiring: string[];
  /** Ingredients the user would need to buy. */
  missing: Ingredient[];
};

export type PantryItem = {
  id: string;
  created_at: string;
  name: string;
  quantity: number | null;
  unit: string;
  expires_on: string | null;
};

export type Slot = "breakfast" | "lunch" | "dinner";

export type PlannedMeal = {
  id: string;
  day: string;
  slot: Slot;
  servings: number;
  eaten: boolean;
  recipe: Recipe;
};

export type GroceryItem = {
  id: string;
  name: string;
  amount: string;
  aisle: string;
  checked: boolean;
  from_plan: boolean;
};

/** What the browser sends to /api/recipes. */
export type RecipeSearchRequest = {
  pantry: { name: string; daysLeft: number | null }[];
  type?: string;
  diet?: string;
  maxReadyTime?: number;
  /** Allergen keys from lib/allergens.ts; recipes containing them are left out. */
  avoid?: string[];
};

export type RecipeSearchResponse = {
  recipes: RankedRecipe[];
  source: "spoonacular" | "sample";
  notice?: string;
};
