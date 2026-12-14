import type { Recipe } from "./types";

// Built-in budget recipes. The app uses these when no Spoonacular key is set or when the
// free API's daily limit has been reached, so recipe search always returns something.
// Prices (cents) and nutrition are rough per-serving estimates.

type Line = [name: string, amount: number, unit: string, aisle: string];
const ing = (lines: Line[]) => lines.map(([name, amount, unit, aisle]) => ({ name, amount, unit, aisle }));

const base = { image: null, sourceUrl: null, sample: true } as const;

export const SAMPLE_RECIPES: Recipe[] = [
  {
    ...base, id: 900001, nutrition: { calories: 380, protein: 26, carbs: 5, fat: 28 }, title: "Spinach and Feta Omelette", readyInMinutes: 15, servings: 1, pricePerServing: 185,
    dishTypes: ["breakfast"], diets: ["vegetarian", "gluten free"],
    ingredients: ing([["eggs", 3, "", "Milk, Eggs, Other Dairy"], ["spinach", 1, "cup", "Produce"], ["feta cheese", 0.25, "cup", "Cheese"], ["butter", 1, "tsp", "Milk, Eggs, Other Dairy"], ["salt", 1, "pinch", "Spices and Seasonings"]]),
    steps: ["Whisk the eggs with a pinch of salt.", "Melt the butter in a pan over medium heat and wilt the spinach.", "Pour in the eggs and cook until almost set.", "Sprinkle feta over one half, fold, and serve."],
  },
  {
    ...base, id: 900002, nutrition: { calories: 560, protein: 52, carbs: 62, fat: 11 }, title: "Chicken and Broccoli Stir-Fry", readyInMinutes: 25, servings: 2, pricePerServing: 310,
    dishTypes: ["main course", "dinner", "lunch"], diets: ["dairy free"],
    ingredients: ing([["chicken breast", 1, "lb", "Meat"], ["broccoli", 2, "cups", "Produce"], ["soy sauce", 3, "tbsp", "Ethnic Foods"], ["garlic", 2, "cloves", "Produce"], ["ginger", 1, "tsp", "Produce"], ["rice", 1, "cup", "Pasta and Rice"], ["olive oil", 1, "tbsp", "Oil, Vinegar, Salad Dressing"]]),
    steps: ["Cook the rice according to the package.", "Slice the chicken into strips and brown it in oil.", "Add broccoli, garlic and ginger; stir-fry for 4 minutes.", "Add soy sauce and a splash of water, toss, and serve over rice."],
  },
  {
    ...base, id: 900003, nutrition: { calories: 640, protein: 30, carbs: 70, fat: 26 }, title: "Black Bean Quesadillas", readyInMinutes: 15, servings: 2, pricePerServing: 165,
    dishTypes: ["main course", "lunch", "dinner"], diets: ["vegetarian"],
    ingredients: ing([["flour tortillas", 4, "", "Bakery/Bread"], ["black beans", 1, "can", "Canned and Jarred"], ["cheddar cheese", 1, "cup", "Cheese"], ["bell pepper", 1, "", "Produce"], ["salsa", 0.5, "cup", "Ethnic Foods"]]),
    steps: ["Drain and lightly mash the black beans.", "Spread beans on half of each tortilla, add sliced pepper and cheese, and fold.", "Cook in a dry pan 2–3 minutes per side until golden.", "Cut into wedges and serve with salsa."],
  },
  {
    ...base, id: 900004, nutrition: { calories: 690, protein: 24, carbs: 92, fat: 24 }, title: "Garlic Butter Pasta with Peas", readyInMinutes: 20, servings: 2, pricePerServing: 140,
    dishTypes: ["main course", "dinner"], diets: ["vegetarian"],
    ingredients: ing([["pasta", 8, "oz", "Pasta and Rice"], ["butter", 3, "tbsp", "Milk, Eggs, Other Dairy"], ["garlic", 3, "cloves", "Produce"], ["peas", 1, "cup", "Frozen"], ["parmesan", 0.5, "cup", "Cheese"]]),
    steps: ["Boil the pasta; add the peas for the last 2 minutes.", "Melt butter and gently cook the sliced garlic until fragrant.", "Drain the pasta, saving a little water.", "Toss everything with parmesan and a splash of pasta water."],
  },
  {
    ...base, id: 900005, nutrition: { calories: 560, protein: 38, carbs: 70, fat: 13 }, title: "Turkey Taco Rice Bowls", readyInMinutes: 25, servings: 3, pricePerServing: 275,
    dishTypes: ["main course", "lunch", "dinner"], diets: ["gluten free", "dairy free"],
    ingredients: ing([["ground turkey", 1, "lb", "Meat"], ["rice", 1, "cup", "Pasta and Rice"], ["black beans", 1, "can", "Canned and Jarred"], ["corn", 1, "cup", "Frozen"], ["salsa", 0.5, "cup", "Ethnic Foods"], ["lime", 1, "", "Produce"], ["onion", 1, "", "Produce"]]),
    steps: ["Cook the rice.", "Brown the turkey with diced onion.", "Stir in beans, corn and salsa and heat through.", "Spoon over rice and finish with lime juice."],
  },
  {
    ...base, id: 900006, nutrition: { calories: 590, protein: 22, carbs: 38, fat: 38 }, title: "Sheet-Pan Sausage and Vegetables", readyInMinutes: 35, servings: 3, pricePerServing: 290,
    dishTypes: ["main course", "dinner"], diets: ["gluten free", "dairy free"],
    ingredients: ing([["sausage", 12, "oz", "Meat"], ["potatoes", 1, "lb", "Produce"], ["bell pepper", 2, "", "Produce"], ["onion", 1, "", "Produce"], ["olive oil", 2, "tbsp", "Oil, Vinegar, Salad Dressing"]]),
    steps: ["Heat the oven to 425°F.", "Cut potatoes, peppers, onion and sausage into bite-size pieces.", "Toss with oil and salt on a sheet pan.", "Roast 25–30 minutes, stirring once."],
  },
  {
    ...base, id: 900007, nutrition: { calories: 190, protein: 4, carbs: 16, fat: 12 }, title: "Creamy Tomato Spinach Soup", readyInMinutes: 25, servings: 4, pricePerServing: 120,
    dishTypes: ["soup", "lunch", "dinner"], diets: ["vegetarian", "gluten free"],
    ingredients: ing([["tomato sauce", 2, "cans", "Canned and Jarred"], ["onion", 1, "", "Produce"], ["garlic", 2, "cloves", "Produce"], ["spinach", 2, "cups", "Produce"], ["heavy cream", 0.5, "cup", "Milk, Eggs, Other Dairy"]]),
    steps: ["Soften the onion and garlic in a pot.", "Add the tomato sauce and 2 cups of water; simmer 15 minutes.", "Stir in the spinach until wilted.", "Add the cream, season, and blend if you like it smooth."],
  },
  {
    ...base, id: 900008, nutrition: { calories: 330, protein: 12, carbs: 52, fat: 8 }, title: "Banana Oat Pancakes", readyInMinutes: 15, servings: 2, pricePerServing: 95,
    dishTypes: ["breakfast"], diets: ["vegetarian", "gluten free"],
    ingredients: ing([["bananas", 2, "", "Produce"], ["eggs", 2, "", "Milk, Eggs, Other Dairy"], ["oats", 1, "cup", "Cereal"], ["milk", 0.25, "cup", "Milk, Eggs, Other Dairy"], ["honey", 1, "tbsp", "Nut butters, Jams, and Honey"]]),
    steps: ["Blend bananas, eggs, oats and milk into a batter.", "Cook small pancakes in a greased pan, 2 minutes per side.", "Serve with honey."],
  },
  {
    ...base, id: 900009, nutrition: { calories: 450, protein: 36, carbs: 12, fat: 29 }, title: "Lemon Garlic Salmon with Green Beans", readyInMinutes: 25, servings: 2, pricePerServing: 520,
    dishTypes: ["main course", "dinner"], diets: ["gluten free", "dairy free", "pescatarian"],
    ingredients: ing([["salmon", 2, "fillets", "Seafood"], ["green beans", 2, "cups", "Produce"], ["lemon", 1, "", "Produce"], ["garlic", 2, "cloves", "Produce"], ["olive oil", 2, "tbsp", "Oil, Vinegar, Salad Dressing"]]),
    steps: ["Heat the oven to 400°F.", "Put salmon and green beans on a sheet pan.", "Drizzle with oil, garlic and lemon juice.", "Bake 12–15 minutes until the salmon flakes."],
  },
  {
    ...base, id: 900010, nutrition: { calories: 420, protein: 14, carbs: 64, fat: 11 }, title: "Vegetable Fried Rice", readyInMinutes: 20, servings: 2, pricePerServing: 130,
    dishTypes: ["main course", "lunch", "dinner"], diets: ["vegetarian", "dairy free"],
    ingredients: ing([["rice", 2, "cups cooked", "Pasta and Rice"], ["eggs", 2, "", "Milk, Eggs, Other Dairy"], ["carrots", 1, "", "Produce"], ["peas", 0.5, "cup", "Frozen"], ["soy sauce", 2, "tbsp", "Ethnic Foods"], ["onion", 0.5, "", "Produce"]]),
    steps: ["Scramble the eggs in a hot pan and set aside.", "Stir-fry diced carrot and onion for 3 minutes.", "Add rice and peas and fry until hot.", "Stir in soy sauce and the eggs."],
  },
  {
    ...base, id: 900011, nutrition: { calories: 430, protein: 16, carbs: 72, fat: 8 }, title: "Chickpea Spinach Curry", readyInMinutes: 30, servings: 4, pricePerServing: 150,
    dishTypes: ["main course", "dinner"], diets: ["vegan", "vegetarian", "gluten free", "dairy free"],
    ingredients: ing([["chickpeas", 2, "cans", "Canned and Jarred"], ["spinach", 3, "cups", "Produce"], ["tomato sauce", 1, "can", "Canned and Jarred"], ["onion", 1, "", "Produce"], ["garlic", 3, "cloves", "Produce"], ["curry powder", 2, "tbsp", "Spices and Seasonings"], ["rice", 1, "cup", "Pasta and Rice"]]),
    steps: ["Cook the rice.", "Soften the onion and garlic, then stir in curry powder for 1 minute.", "Add chickpeas and tomato sauce; simmer 15 minutes.", "Stir in spinach until wilted and serve over rice."],
  },
  {
    ...base, id: 900012, nutrition: { calories: 640, protein: 41, carbs: 44, fat: 33 }, title: "Ground Beef and Potato Hash", readyInMinutes: 30, servings: 3, pricePerServing: 260,
    dishTypes: ["main course", "breakfast", "dinner"], diets: ["gluten free", "dairy free"],
    ingredients: ing([["ground beef", 1, "lb", "Meat"], ["potatoes", 1.5, "lb", "Produce"], ["onion", 1, "", "Produce"], ["bell pepper", 1, "", "Produce"], ["eggs", 3, "", "Milk, Eggs, Other Dairy"]]),
    steps: ["Dice the potatoes and cook them in a covered skillet with a little oil for 10 minutes.", "Add beef, onion and pepper and cook until browned.", "Make wells and crack in the eggs.", "Cover until the eggs are set."],
  },
  {
    ...base, id: 900013, nutrition: { calories: 330, protein: 24, carbs: 45, fat: 6 }, title: "Greek Yogurt Berry Parfait", readyInMinutes: 5, servings: 1, pricePerServing: 210,
    dishTypes: ["breakfast", "snack"], diets: ["vegetarian", "gluten free"],
    ingredients: ing([["greek yogurt", 1, "cup", "Milk, Eggs, Other Dairy"], ["strawberries", 0.5, "cup", "Produce"], ["oats", 0.25, "cup", "Cereal"], ["honey", 1, "tbsp", "Nut butters, Jams, and Honey"]]),
    steps: ["Layer yogurt, sliced strawberries and oats in a glass.", "Drizzle with honey."],
  },
  {
    ...base, id: 900014, nutrition: { calories: 520, protein: 19, carbs: 80, fat: 14 }, title: "Zucchini and Mushroom Pasta", readyInMinutes: 25, servings: 3, pricePerServing: 170,
    dishTypes: ["main course", "dinner"], diets: ["vegetarian"],
    ingredients: ing([["pasta", 12, "oz", "Pasta and Rice"], ["zucchini", 2, "", "Produce"], ["mushrooms", 8, "oz", "Produce"], ["garlic", 2, "cloves", "Produce"], ["parmesan", 0.5, "cup", "Cheese"], ["olive oil", 2, "tbsp", "Oil, Vinegar, Salad Dressing"]]),
    steps: ["Boil the pasta.", "Sauté sliced mushrooms and zucchini in oil until golden, then add garlic.", "Toss with the drained pasta and parmesan."],
  },
];

/** Applies the same filters the Spoonacular search would. */
export function filterSamples(type?: string, diet?: string, maxReadyTime?: number): Recipe[] {
  return SAMPLE_RECIPES.filter(
    (r) =>
      (!type || r.dishTypes.includes(type)) &&
      (!diet || r.diets.includes(diet)) &&
      (!maxReadyTime || r.readyInMinutes <= maxReadyTime),
  );
}

/** Nutrition for a recipe saved before nutrition was added (built-in recipes only). */
export function nutritionOf(r: Pick<Recipe, "id" | "nutrition">) {
  return r.nutrition ?? SAMPLE_RECIPES.find((x) => x.id === r.id)?.nutrition ?? null;
}
