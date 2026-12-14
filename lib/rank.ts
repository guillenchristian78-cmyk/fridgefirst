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
 * Orders the ranked list so recipes that use MORE of your food always come first, with variety
 * inside each level. Recipes are put in tiers by how many of your main items they use (onion, garlic
 * and the like don't count). Inside a tier, recipes are grouped by the main item they're built around
 * (soonest-to-expire first) and the groups take turns, best recipe first. So with ground beef and rice,
 * every dish using both comes before dishes using only one, and those alternate beef, rice, beef…
 * Recipes that only use onion, garlic and the like go last.
 */
export function diversify(list: RankedRecipe[], pantry: RecipeSearchRequest["pantry"]): RankedRecipe[] {
  const days = new Map(pantry.map((p) => [p.name, p.daysLeft ?? 999]));
  const mains = (r: RankedRecipe) =>
    r.used.filter((u) => !isMinor(u)).sort((a, b) => (days.get(a) ?? 999) - (days.get(b) ?? 999));

  const tiers = new Map<number, RankedRecipe[]>();
  for (const r of list) {
    const n = mains(r).length;
    tiers.set(n, [...(tiers.get(n) ?? []), r]);
  }

  const out: RankedRecipe[] = [];
  for (const n of [...tiers.keys()].sort((a, b) => b - a)) {
    const tier = tiers.get(n)!;
    if (n === 0) {
      out.push(...tier);
      continue;
    }
    const groups = new Map<string, RankedRecipe[]>();
    for (const r of tier) {
      const k = mains(r)[0];
      groups.set(k, [...(groups.get(k) ?? []), r]);
    }
    const queues = [...groups.values()];
    const start = out.length;
    while (out.length - start < tier.length) {
      for (const q of queues) if (q.length) out.push(q.shift()!);
    }
  }
  return out;
}
