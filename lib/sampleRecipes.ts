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
  // Short, few-ingredient recipes, so "Cook now" has options even with a small pantry.
  {
    ...base, id: 900015, nutrition: { calories: 310, protein: 18, carbs: 26, fat: 15 }, title: "Scrambled Eggs on Toast", readyInMinutes: 10, servings: 1, pricePerServing: 110,
    dishTypes: ["breakfast"], diets: ["vegetarian"],
    ingredients: ing([["eggs", 3, "", "Milk, Eggs, Other Dairy"], ["bread", 2, "slices", "Bakery/Bread"], ["butter", 1, "tsp", "Milk, Eggs, Other Dairy"]]),
    steps: ["Toast the bread.", "Whisk the eggs with a pinch of salt.", "Cook in butter over low heat, stirring, until just set.", "Pile onto the toast."],
  },
  {
    ...base, id: 900016, nutrition: { calories: 420, protein: 13, carbs: 64, fat: 12 }, title: "Fried Rice with Egg", readyInMinutes: 15, servings: 2, pricePerServing: 95,
    dishTypes: ["main course", "lunch", "dinner"], diets: ["vegetarian", "dairy free"],
    ingredients: ing([["rice", 1.5, "cups", "Pasta and Rice"], ["eggs", 2, "", "Milk, Eggs, Other Dairy"], ["soy sauce", 2, "tbsp", "Ethnic Foods"], ["green onions", 2, "", "Produce"]]),
    steps: ["Use leftover or freshly cooked, cooled rice.", "Scramble the eggs in an oiled pan and set aside.", "Fry the rice until hot, add soy sauce, eggs and sliced green onion."],
  },
  {
    ...base, id: 900017, nutrition: { calories: 440, protein: 17, carbs: 32, fat: 27 }, title: "Grilled Cheese Sandwich", readyInMinutes: 10, servings: 1, pricePerServing: 120,
    dishTypes: ["lunch", "main course"], diets: ["vegetarian"],
    ingredients: ing([["bread", 2, "slices", "Bakery/Bread"], ["cheddar cheese", 2, "slices", "Cheese"], ["butter", 1, "tbsp", "Milk, Eggs, Other Dairy"]]),
    steps: ["Butter the outside of each slice.", "Put cheese between the slices.", "Cook in a pan over medium heat until golden on both sides."],
  },
  {
    ...base, id: 900018, nutrition: { calories: 350, protein: 11, carbs: 45, fat: 16 }, title: "Peanut Butter Banana Toast", readyInMinutes: 5, servings: 1, pricePerServing: 75,
    dishTypes: ["breakfast", "snack"], diets: ["vegetarian", "dairy free"],
    ingredients: ing([["bread", 2, "slices", "Bakery/Bread"], ["peanut butter", 2, "tbsp", "Nut butters, Jams, and Honey"], ["bananas", 1, "", "Produce"]]),
    steps: ["Toast the bread.", "Spread with peanut butter.", "Top with sliced banana."],
  },
  {
    ...base, id: 900019, nutrition: { calories: 400, protein: 15, carbs: 55, fat: 14 }, title: "Baked Potato with Cheese and Broccoli", readyInMinutes: 45, servings: 2, pricePerServing: 130,
    dishTypes: ["main course", "lunch", "dinner"], diets: ["vegetarian", "gluten free"],
    ingredients: ing([["potatoes", 2, "", "Produce"], ["broccoli", 1, "cup", "Produce"], ["cheddar cheese", 0.5, "cup", "Cheese"]]),
    steps: ["Bake the potatoes at 400°F for 45 minutes (or microwave 8–10).", "Steam the broccoli.", "Split the potatoes and top with broccoli and cheese."],
  },
  {
    ...base, id: 900020, nutrition: { calories: 480, protein: 15, carbs: 88, fat: 7 }, title: "Simple Tomato Pasta", readyInMinutes: 20, servings: 2, pricePerServing: 110,
    dishTypes: ["main course", "dinner"], diets: ["vegan", "vegetarian", "dairy free"],
    ingredients: ing([["pasta", 8, "oz", "Pasta and Rice"], ["tomato sauce", 1, "can", "Canned and Jarred"], ["garlic", 2, "cloves", "Produce"]]),
    steps: ["Boil the pasta.", "Warm the garlic in oil, then add the tomato sauce and simmer 10 minutes.", "Toss with the drained pasta."],
  },
  {
    ...base, id: 900021, nutrition: { calories: 520, protein: 45, carbs: 60, fat: 9 }, title: "Chicken and Rice", readyInMinutes: 30, servings: 2, pricePerServing: 230,
    dishTypes: ["main course", "dinner"], diets: ["gluten free", "dairy free"],
    ingredients: ing([["chicken breast", 1, "lb", "Meat"], ["rice", 1, "cup", "Pasta and Rice"], ["garlic", 2, "cloves", "Produce"]]),
    steps: ["Cook the rice.", "Season the chicken and cook it in a hot oiled pan, 6 minutes per side.", "Add garlic for the last minute, slice and serve over rice."],
  },
  {
    ...base, id: 900022, nutrition: { calories: 450, protein: 15, carbs: 66, fat: 13 }, title: "Egg Fried Noodles", readyInMinutes: 15, servings: 2, pricePerServing: 90,
    dishTypes: ["main course", "lunch"], diets: ["vegetarian", "dairy free"],
    ingredients: ing([["pasta", 6, "oz", "Pasta and Rice"], ["eggs", 2, "", "Milk, Eggs, Other Dairy"], ["soy sauce", 2, "tbsp", "Ethnic Foods"], ["garlic", 1, "clove", "Produce"]]),
    steps: ["Boil the noodles and drain.", "Fry garlic in oil, add noodles and soy sauce.", "Push to the side, scramble the eggs, then toss together."],
  },
  {
    ...base, id: 900023, nutrition: { calories: 520, protein: 22, carbs: 68, fat: 17 }, title: "Bean and Cheese Burrito", readyInMinutes: 10, servings: 2, pricePerServing: 130,
    dishTypes: ["main course", "lunch", "dinner"], diets: ["vegetarian"],
    ingredients: ing([["flour tortillas", 2, "", "Bakery/Bread"], ["black beans", 1, "can", "Canned and Jarred"], ["cheddar cheese", 0.5, "cup", "Cheese"]]),
    steps: ["Warm and mash the beans.", "Spoon onto tortillas, add cheese, and roll up.", "Toast seam-side down in a pan."],
  },
  {
    ...base, id: 900024, nutrition: { calories: 320, protein: 12, carbs: 52, fat: 7 }, title: "Overnight Oats", readyInMinutes: 5, servings: 1, pricePerServing: 70,
    dishTypes: ["breakfast"], diets: ["vegetarian"],
    ingredients: ing([["oats", 0.5, "cup", "Cereal"], ["milk", 0.5, "cup", "Milk, Eggs, Other Dairy"], ["honey", 1, "tbsp", "Nut butters, Jams, and Honey"]]),
    steps: ["Stir oats, milk and honey together in a jar.", "Refrigerate overnight and eat cold."],
  },
  {
    ...base, id: 900025, nutrition: { calories: 390, protein: 26, carbs: 30, fat: 18 }, title: "Tuna Salad Sandwich", readyInMinutes: 10, servings: 2, pricePerServing: 150,
    dishTypes: ["lunch"], diets: ["dairy free"],
    ingredients: ing([["canned tuna", 1, "can", "Canned and Jarred"], ["mayonnaise", 2, "tbsp", "Condiments"], ["bread", 4, "slices", "Bakery/Bread"]]),
    steps: ["Drain the tuna and mix it with mayonnaise and pepper.", "Spread on bread and close the sandwiches."],
  },
  {
    ...base, id: 900026, nutrition: { calories: 160, protein: 4, carbs: 20, fat: 8 }, title: "Garlic Roasted Vegetables", readyInMinutes: 30, servings: 3, pricePerServing: 110,
    dishTypes: ["side dish", "dinner"], diets: ["vegan", "vegetarian", "gluten free", "dairy free"],
    ingredients: ing([["broccoli", 2, "cups", "Produce"], ["carrots", 3, "", "Produce"], ["garlic", 3, "cloves", "Produce"]]),
    steps: ["Heat the oven to 425°F.", "Toss chopped vegetables and garlic with oil and salt.", "Roast 20–25 minutes until browned."],
  },
  {
    ...base, id: 900027, nutrition: { calories: 400, protein: 26, carbs: 2, fat: 32 }, title: "Cheese Omelette", readyInMinutes: 10, servings: 1, pricePerServing: 90,
    dishTypes: ["breakfast"], diets: ["vegetarian", "gluten free"],
    ingredients: ing([["eggs", 3, "", "Milk, Eggs, Other Dairy"], ["cheddar cheese", 0.25, "cup", "Cheese"]]),
    steps: ["Whisk the eggs with salt.", "Cook in an oiled pan until almost set.", "Add cheese, fold and serve."],
  },
  {
    ...base, id: 900028, nutrition: { calories: 410, protein: 14, carbs: 78, fat: 3 }, title: "Rice and Beans", readyInMinutes: 25, servings: 3, pricePerServing: 85,
    dishTypes: ["main course", "lunch", "dinner"], diets: ["vegan", "vegetarian", "gluten free", "dairy free"],
    ingredients: ing([["rice", 1, "cup", "Pasta and Rice"], ["black beans", 1, "can", "Canned and Jarred"], ["onion", 1, "", "Produce"]]),
    steps: ["Cook the rice.", "Soften diced onion in oil, add beans and a splash of water and simmer 5 minutes.", "Serve the beans over the rice."],
  },
  {
    ...base, id: 900029, nutrition: { calories: 560, protein: 40, carbs: 40, fat: 26 }, title: "Chicken Quesadilla", readyInMinutes: 15, servings: 2, pricePerServing: 220,
    dishTypes: ["main course", "lunch", "dinner"], diets: [],
    ingredients: ing([["flour tortillas", 2, "", "Bakery/Bread"], ["chicken breast", 0.5, "lb", "Meat"], ["cheddar cheese", 0.75, "cup", "Cheese"]]),
    steps: ["Cook and shred or dice the chicken.", "Fill tortillas with chicken and cheese and fold.", "Cook in a dry pan until crisp on both sides."],
  },
  {
    ...base, id: 900030, nutrition: { calories: 520, protein: 17, carbs: 80, fat: 15 }, title: "Buttered Noodles with Parmesan", readyInMinutes: 15, servings: 2, pricePerServing: 85,
    dishTypes: ["main course", "dinner"], diets: ["vegetarian"],
    ingredients: ing([["pasta", 8, "oz", "Pasta and Rice"], ["butter", 2, "tbsp", "Milk, Eggs, Other Dairy"], ["parmesan", 0.25, "cup", "Cheese"]]),
    steps: ["Boil the pasta.", "Drain and toss with butter, parmesan and black pepper."],
  },
  {
    ...base, id: 900031, nutrition: { calories: 330, protein: 15, carbs: 34, fat: 15 }, title: "Egg and Potato Breakfast Skillet", readyInMinutes: 25, servings: 2, pricePerServing: 90,
    dishTypes: ["breakfast"], diets: ["vegetarian", "gluten free", "dairy free"],
    ingredients: ing([["potatoes", 2, "", "Produce"], ["eggs", 4, "", "Milk, Eggs, Other Dairy"], ["onion", 1, "", "Produce"]]),
    steps: ["Dice the potatoes and onion and cook in oil, covered, until tender.", "Uncover and brown them.", "Crack in the eggs and cover until set."],
  },
  {
    ...base, id: 900032, nutrition: { calories: 250, protein: 6, carbs: 48, fat: 4 }, title: "Spinach Garlic Rice", readyInMinutes: 20, servings: 2, pricePerServing: 70,
    dishTypes: ["side dish", "lunch"], diets: ["vegan", "vegetarian", "gluten free", "dairy free"],
    ingredients: ing([["rice", 1, "cup", "Pasta and Rice"], ["spinach", 2, "cups", "Produce"], ["garlic", 2, "cloves", "Produce"]]),
    steps: ["Cook the rice.", "Sauté garlic in oil, add spinach until wilted.", "Fold into the rice."],
  },
  {
    ...base, id: 900033, nutrition: { calories: 280, protein: 18, carbs: 44, fat: 4 }, title: "Yogurt with Banana and Honey", readyInMinutes: 5, servings: 1, pricePerServing: 120,
    dishTypes: ["breakfast", "snack"], diets: ["vegetarian", "gluten free"],
    ingredients: ing([["greek yogurt", 1, "cup", "Milk, Eggs, Other Dairy"], ["bananas", 1, "", "Produce"], ["honey", 1, "tbsp", "Nut butters, Jams, and Honey"]]),
    steps: ["Slice the banana over the yogurt.", "Drizzle with honey."],
  },
  {
    ...base, id: 900034, nutrition: { calories: 480, protein: 28, carbs: 34, fat: 25 }, title: "Beef Tacos", readyInMinutes: 20, servings: 3, pricePerServing: 240,
    dishTypes: ["main course", "dinner"], diets: ["dairy free"],
    ingredients: ing([["ground beef", 1, "lb", "Meat"], ["flour tortillas", 6, "", "Bakery/Bread"], ["salsa", 0.5, "cup", "Ethnic Foods"], ["onion", 1, "", "Produce"]]),
    steps: ["Brown the beef with diced onion and season.", "Warm the tortillas.", "Fill with beef and top with salsa."],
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
