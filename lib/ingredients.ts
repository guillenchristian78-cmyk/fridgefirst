// Ingredient name helpers shared by the browser and the server.

/** Shown to users so they know what "nothing to buy" assumes. */
export const STAPLES_TEXT = "salt, pepper, cooking oil and water";
/** Things almost every kitchen has, so they never count as "missing". */
const STAPLES = [
  "salt", "pepper", "black pepper", "water", "ice", "salt and pepper", "kosher salt", "sea salt",
  "oil", "olive oil", "vegetable oil", "canola oil", "cooking oil", "cooking spray", "extra virgin olive oil",
];

/** Lowercase, drop extra words, and turn simple plurals into singular: "Fresh Tomatoes" → "tomato". */
export function normalize(name: string): string {
  let s = name.toLowerCase().trim();
  s = s.replace(/\b(fresh|large|small|medium|chopped|diced|sliced|minced|boneless|skinless|raw|whole|frozen|canned|dried)\b/g, " ");
  s = s.replace(/[^a-z\s]/g, " ").replace(/\s+/g, " ").trim();
  return s
    .split(" ")
    .map((w) => (w.endsWith("ies") ? w.slice(0, -3) + "y" : w.endsWith("oes") ? w.slice(0, -2) : w.endsWith("s") && !w.endsWith("ss") ? w.slice(0, -1) : w))
    .join(" ");
}

export const isStaple = (name: string) => STAPLES.includes(normalize(name)) || STAPLES.includes(name.toLowerCase().trim());

/**
 * Does a pantry item cover a recipe ingredient? True when one name contains the other
 * as whole words, so "chicken" matches "chicken breast" but "egg" does not match "eggplant".
 */
export function sameIngredient(pantryName: string, recipeName: string): boolean {
  const a = normalize(pantryName);
  const b = normalize(recipeName);
  if (!a || !b) return false;
  if (a === b) return true;
  const contains = (long: string, short: string) => new RegExp(`(^| )${short}( |$)`).test(long);
  return contains(b, a) || contains(a, b);
}

/** Suggestions for the "add item" box. */
export const COMMON_INGREDIENTS = [
  "Apples", "Avocado", "Bacon", "Bananas", "Basil", "Bell pepper", "Black beans", "Bread", "Broccoli", "Brown rice",
  "Butter", "Cabbage", "Carrots", "Cauliflower", "Celery", "Cheddar cheese", "Chicken breast", "Chicken thighs",
  "Chickpeas", "Cilantro", "Corn", "Cream cheese", "Cucumber", "Eggs", "Feta cheese", "Flour tortillas", "Garlic",
  "Ginger", "Greek yogurt", "Green beans", "Ground beef", "Ground turkey", "Ham", "Heavy cream", "Honey", "Kale",
  "Lemon", "Lettuce", "Lime", "Milk", "Mozzarella", "Mushrooms", "Oats", "Olive oil", "Onion", "Orange", "Parmesan",
  "Pasta", "Peanut butter", "Peas", "Pork chops", "Potatoes", "Quinoa", "Red onion", "Rice", "Salmon", "Salsa",
  "Sausage", "Shrimp", "Sour cream", "Soy sauce", "Spinach", "Strawberries", "Sweet potato", "Tofu", "Tomato sauce",
  "Tomatoes", "Tuna", "Zucchini",
];
