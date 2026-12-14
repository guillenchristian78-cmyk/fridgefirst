import type { RankedRecipe, Recipe, RecipeSearchRequest } from "./types";
import { isStaple, normalize, sameIngredient } from "./ingredients";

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

/** Flavor items that show up in almost every recipe, so they shouldn't decide what a dish is "about". */
const MINOR = new Set(["onion", "garlic", "lemon", "lime", "butter", "ginger", "green onion", "scallion", "cilantro", "parsley", "olive oil", "oil", "soy sauce", "salt", "pepper", "sugar", "flour"]);
export const isMinor = (name: string) => MINOR.has(normalize(name));

/**
 * Mixes the ranked list so one ingredient doesn't fill the whole page. Each recipe is grouped by the
 * main pantry item it uses (ignoring onion, garlic and the like, soonest-to-expire first); then the
 * groups take turns, best recipe first. With chicken, beef and rice in the pantry you get a chicken
 * dish, a beef dish, a rice dish, then the next best of each, and so on.
 */
export function diversify(list: RankedRecipe[], pantry: RecipeSearchRequest["pantry"]): RankedRecipe[] {
  const days = new Map(pantry.map((p) => [p.name, p.daysLeft ?? 999]));
  const lead = (r: RankedRecipe) =>
    [...r.used].sort((a, b) => Number(isMinor(a)) - Number(isMinor(b)) || (days.get(a) ?? 999) - (days.get(b) ?? 999))[0] ?? "";
  const groups = new Map<string, RankedRecipe[]>();
  const rest: RankedRecipe[] = []; // recipes that only use onion, garlic and the like go last
  for (const r of list) {
    const k = lead(r);
    if (!k || isMinor(k)) rest.push(r);
    else groups.set(k, [...(groups.get(k) ?? []), r]);
  }
  const queues = [...groups.values()];
  const out: RankedRecipe[] = [];
  while (out.length < list.length - rest.length) {
    for (const q of queues) if (q.length) out.push(q.shift()!);
  }
  return [...out, ...rest];
}
