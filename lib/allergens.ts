import type { Recipe } from "./types";
import { normalize } from "./ingredients";

/**
 * The common food allergens. `words` are matched against ingredient names (whole words),
 * `spoonacular` is the matching value for the API's `intolerances` filter.
 */
export const ALLERGENS = [
  { key: "dairy", label: "Dairy", spoonacular: "dairy",
    words: ["milk", "cheese", "butter", "cream", "yogurt", "feta", "parmesan", "mozzarella", "cheddar", "ricotta", "whey", "ghee", "buttermilk", "half and half", "sour cream"] },
  { key: "egg", label: "Eggs", spoonacular: "egg", words: ["egg", "mayonnaise", "mayo", "meringue"] },
  { key: "gluten", label: "Gluten / wheat", spoonacular: "gluten",
    words: ["flour", "bread", "pasta", "spaghetti", "noodle", "tortilla", "wheat", "soy sauce", "breadcrumb", "panko", "couscous", "barley", "rye", "cracker", "bun", "bagel", "pita", "macaroni", "penne", "lasagna"] },
  { key: "peanut", label: "Peanuts", spoonacular: "peanut", words: ["peanut"] },
  { key: "tree nut", label: "Tree nuts", spoonacular: "tree nut",
    words: ["almond", "walnut", "cashew", "pecan", "pistachio", "hazelnut", "macadamia", "pine nut", "brazil nut"] },
  { key: "soy", label: "Soy", spoonacular: "soy", words: ["soy", "tofu", "edamame", "miso", "tempeh", "soy sauce"] },
  { key: "fish", label: "Fish", spoonacular: "seafood",
    words: ["fish", "salmon", "tuna", "cod", "tilapia", "anchovy", "sardine", "trout", "halibut", "mahi"] },
  { key: "shellfish", label: "Shellfish", spoonacular: "shellfish",
    words: ["shrimp", "prawn", "crab", "lobster", "scallop", "clam", "mussel", "oyster", "crawfish"] },
  { key: "sesame", label: "Sesame", spoonacular: "sesame", words: ["sesame", "tahini"] },
] as const;

export type AllergenKey = (typeof ALLERGENS)[number]["key"];
export const ALLERGEN_KEYS = new Set<string>(ALLERGENS.map((a) => a.key));

export type AllergenHit = { key: string; label: string; ingredients: string[] };

/** Ingredient names that contain an allergen word but are not that allergen. */
const NOT_REALLY: Record<string, RegExp> = {
  dairy: /\b(coconut|almond|oat|soy|rice|cashew) (milk|cream|yogurt)|peanut butter|nut butter|almond butter|cocoa butter|cream of tartar|apple butter/i,
};

/** Which of the user's allergens appear in a recipe, and in which ingredients. Whole-word matching, so "eggplant" is not egg. */
export function allergensIn(recipe: Pick<Recipe, "ingredients">, avoid: readonly string[]): AllergenHit[] {
  const hits: AllergenHit[] = [];
  for (const a of ALLERGENS) {
    if (!avoid.includes(a.key)) continue;
    const found = recipe.ingredients
      .filter((ing) => {
        if (NOT_REALLY[a.key]?.test(ing.name)) return false;
        const n = normalize(ing.name);
        return a.words.some((w) => new RegExp(`(^| )${normalize(w)}( |$)`).test(n));
      })
      .map((ing) => ing.name);
    if (found.length) hits.push({ key: a.key, label: a.label, ingredients: [...new Set(found)] });
  }
  return hits;
}

export const allergenLabel = (key: string) => ALLERGENS.find((a) => a.key === key)?.label ?? key;
