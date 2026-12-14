import type { RankedRecipe, Recipe, RecipeSearchRequest } from "./types";
import { isStaple, sameIngredient } from "./ingredients";

/**
 * FridgeFirst's ranking. Each recipe gets points for:
 *  - every pantry item it uses (+10),
 *  - pantry items that are about to expire (+20 if already past its date or due today,
 *    +15 within 2 days, +8 within 5 days),
 * and loses points for:
 *  - every ingredient the user would have to buy (−3),
 *  - cost (−2 per dollar per serving).
 * The higher the score, the higher the recipe appears.
 */
export function rankRecipes(
  recipes: Recipe[],
  pantry: RecipeSearchRequest["pantry"],
  { keepAll = false }: { keepAll?: boolean } = {},
): RankedRecipe[] {
  const ranked = recipes.map((r) => {
    const used = new Set<string>();
    const expiring = new Set<string>();
    let expiryPoints = 0;
    const missing = r.ingredients.filter((ing) => {
      const match = pantry.find((p) => sameIngredient(p.name, ing.name));
      if (match) {
        if (!used.has(match.name)) {
          used.add(match.name);
          const d = match.daysLeft;
          if (d !== null && d <= 5) {
            expiring.add(match.name);
            expiryPoints += d <= 0 ? 20 : d <= 2 ? 15 : 8;
          }
        }
        return false;
      }
      return !isStaple(ing.name);
    });

    const score = used.size * 10 + expiryPoints - missing.length * 3 - (r.pricePerServing / 100) * 2;
    return { ...r, score: Math.round(score * 10) / 10, used: [...used], expiring: [...expiring], missing };
  });

  return ranked
    .filter((r) => keepAll || r.used.length > 0)
    .sort((a, b) => b.score - a.score || a.pricePerServing - b.pricePerServing);
}
