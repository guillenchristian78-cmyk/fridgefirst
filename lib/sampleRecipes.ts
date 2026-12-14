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
    steps: ["Crack 3 eggs into a bowl, add a pinch of salt and a pinch of black pepper, and whisk 30 seconds until no streaks of white remain.", "Heat a nonstick pan on medium and melt 1 tsp butter, swirling to coat the pan.", "Add 1 cup spinach and stir 1–2 minutes until just wilted. Spread it evenly across the pan.", "Turn the heat to medium-low and pour in the eggs. Let them sit 30 seconds, then gently pull the cooked edges toward the center with a spatula and tilt the pan so raw egg runs underneath. Repeat for 2–3 minutes until the top is barely wet.", "Sprinkle 1/4 cup crumbled feta over one half. Fold the other half over, cook 30 seconds more, and slide onto a plate."],
  },
  {
    ...base, id: 900002, nutrition: { calories: 560, protein: 52, carbs: 62, fat: 11 }, title: "Chicken and Broccoli Stir-Fry", readyInMinutes: 30, servings: 2, pricePerServing: 310,
    dishTypes: ["main course", "dinner", "lunch"], diets: ["dairy free"],
    ingredients: ing([["chicken breast", 1, "lb", "Meat"], ["broccoli", 2, "cups", "Produce"], ["soy sauce", 3, "tbsp", "Ethnic Foods"], ["garlic", 2, "cloves", "Produce"], ["ginger", 1, "tsp", "Produce"], ["rice", 1, "cup", "Pasta and Rice"], ["olive oil", 1, "tbsp", "Oil, Vinegar, Salad Dressing"]]),
    steps: ["Rinse 1 cup rice, then add it to a pot with 2 cups water and 1/2 tsp salt. Bring to a boil on high, stir once, cover, and turn the heat to low. Simmer 18 minutes, then take it off the heat and let it sit covered for 5 minutes before fluffing with a fork.", "While the rice cooks, slice 1 lb chicken breast into thin 1/2-inch strips. Season with 1/4 tsp salt and 1/4 tsp black pepper. Mince 2 garlic cloves and grate 1 tsp ginger.", "Heat 1 tbsp oil in a large skillet or wok on medium-high until it shimmers (about 1 minute).", "Add the chicken in one layer. Cook 3 minutes without moving it, flip, and cook 2–3 minutes more until no pink remains (165°F inside). Move it to a plate.", "Add 2 cups broccoli florets and 2 tbsp water to the same pan, cover, and steam on medium-high for 3 minutes until bright green.", "Uncover, add the garlic and ginger, and stir 30 seconds until fragrant.", "Return the chicken, add 3 tbsp soy sauce (optional: 1 tsp honey and 1/4 tsp red pepper flakes), and toss 1 minute until glossy. Serve over the rice."],
  },
  {
    ...base, id: 900003, nutrition: { calories: 640, protein: 30, carbs: 70, fat: 26 }, title: "Black Bean Quesadillas", readyInMinutes: 15, servings: 2, pricePerServing: 165,
    dishTypes: ["main course", "lunch", "dinner"], diets: ["vegetarian"],
    ingredients: ing([["flour tortillas", 4, "", "Bakery/Bread"], ["black beans", 1, "can", "Canned and Jarred"], ["cheddar cheese", 1, "cup", "Cheese"], ["bell pepper", 1, "", "Produce"], ["salsa", 0.5, "cup", "Ethnic Foods"]]),
    steps: ["Drain and rinse 1 can black beans. Mash them roughly with a fork and season with 1/2 tsp cumin and 1/4 tsp chili powder (both optional) and a pinch of salt.", "Slice 1 bell pepper into thin strips. Cook in a dry or lightly oiled skillet on medium for 4 minutes until softened, then set aside.", "Lay out 4 flour tortillas. Spread beans over half of each, top with peppers and 1/4 cup shredded cheddar, and fold in half.", "Wipe the skillet and heat it on medium. Cook 2 quesadillas at a time, 2–3 minutes per side, pressing with a spatula, until golden and the cheese melts.", "Air fryer option: 375°F for 6–8 minutes, flipping halfway; hold the top down with a toothpick if needed.", "Rest 1 minute, cut into wedges, and serve with 1/2 cup salsa."],
  },
  {
    ...base, id: 900004, nutrition: { calories: 690, protein: 24, carbs: 92, fat: 24 }, title: "Garlic Butter Pasta with Peas", readyInMinutes: 20, servings: 2, pricePerServing: 140,
    dishTypes: ["main course", "dinner"], diets: ["vegetarian"],
    ingredients: ing([["pasta", 8, "oz", "Pasta and Rice"], ["butter", 3, "tbsp", "Milk, Eggs, Other Dairy"], ["garlic", 3, "cloves", "Produce"], ["peas", 1, "cup", "Frozen"], ["parmesan", 0.5, "cup", "Cheese"]]),
    steps: ["Bring a large pot of water to a boil on high and add 1 tbsp salt.", "Add 8 oz pasta and cook according to the package (usually 9–11 minutes), stirring once or twice. Add 1 cup frozen peas for the last 2 minutes.", "Before draining, scoop out 1/2 cup of the pasta water. Drain the pasta and peas.", "In the empty pot on medium-low, melt 3 tbsp butter. Add 3 thinly sliced garlic cloves and cook 1–2 minutes, stirring, until fragrant and pale golden (don't let it brown).", "Add the pasta and peas, 1/2 cup grated parmesan, 1/4 tsp black pepper, and 1/4 cup of the pasta water. Toss 1 minute until silky, adding more water if it looks dry. Taste and add salt if needed."],
  },
  {
    ...base, id: 900005, nutrition: { calories: 560, protein: 38, carbs: 70, fat: 13 }, title: "Turkey Taco Rice Bowls", readyInMinutes: 30, servings: 3, pricePerServing: 275,
    dishTypes: ["main course", "lunch", "dinner"], diets: ["gluten free", "dairy free"],
    ingredients: ing([["ground turkey", 1, "lb", "Meat"], ["rice", 1, "cup", "Pasta and Rice"], ["black beans", 1, "can", "Canned and Jarred"], ["corn", 1, "cup", "Frozen"], ["salsa", 0.5, "cup", "Ethnic Foods"], ["lime", 1, "", "Produce"], ["onion", 1, "", "Produce"]]),
    steps: ["Rinse 1 cup rice, then add it to a pot with 2 cups water and 1/2 tsp salt. Bring to a boil on high, stir once, cover, and turn the heat to low. Simmer 18 minutes, then take it off the heat and let it sit covered for 5 minutes before fluffing with a fork.", "Dice 1 onion. Heat 1 tbsp oil in a large skillet on medium-high, add the onion, and cook 3–4 minutes until soft.", "Add 1 lb ground turkey. Break it up and cook 6–8 minutes until no pink remains (165°F inside).", "Season with 1 tsp chili powder, 1 tsp cumin, 1/2 tsp garlic powder (all optional), 1/2 tsp salt and 1/4 tsp pepper. Stir 1 minute.", "Add 1 can drained black beans, 1 cup frozen corn and 1/2 cup salsa. Turn the heat to medium and simmer 5 minutes, stirring occasionally.", "Spoon the turkey over rice and squeeze lime juice over each bowl."],
  },
  {
    ...base, id: 900006, nutrition: { calories: 590, protein: 22, carbs: 38, fat: 38 }, title: "Sheet-Pan Sausage and Vegetables", readyInMinutes: 35, servings: 3, pricePerServing: 290,
    dishTypes: ["main course", "dinner"], diets: ["gluten free", "dairy free"],
    ingredients: ing([["sausage", 12, "oz", "Meat"], ["potatoes", 1, "lb", "Produce"], ["bell pepper", 2, "", "Produce"], ["onion", 1, "", "Produce"], ["olive oil", 2, "tbsp", "Oil, Vinegar, Salad Dressing"]]),
    steps: ["Heat the oven to 425°F and line a sheet pan with foil or parchment.", "Cut 1 lb potatoes into 3/4-inch cubes, 2 bell peppers and 1 onion into 1-inch pieces, and 12 oz sausage into 1/2-inch coins.", "Toss the potatoes with 2 tbsp oil, 1/2 tsp salt, 1/4 tsp pepper, 1 tsp paprika and 1/2 tsp garlic powder (both optional). Spread on the pan and roast 10 minutes first, since they take longest.", "Add the peppers, onion and sausage, toss, and roast 18–20 minutes more, stirring once, until the potatoes are fork-tender and the sausage is browned (160°F inside for raw sausage).", "Air fryer option: 400°F for 18–20 minutes in batches, shaking the basket every 5 minutes."],
  },
  {
    ...base, id: 900007, nutrition: { calories: 190, protein: 4, carbs: 16, fat: 12 }, title: "Creamy Tomato Spinach Soup", readyInMinutes: 25, servings: 4, pricePerServing: 120,
    dishTypes: ["soup", "lunch", "dinner"], diets: ["vegetarian", "gluten free"],
    ingredients: ing([["tomato sauce", 2, "cans", "Canned and Jarred"], ["onion", 1, "", "Produce"], ["garlic", 2, "cloves", "Produce"], ["spinach", 2, "cups", "Produce"], ["heavy cream", 0.5, "cup", "Milk, Eggs, Other Dairy"]]),
    steps: ["Dice 1 onion and mince 2 garlic cloves.", "In a pot on medium, heat 1 tbsp oil. Cook the onion 4–5 minutes until soft, then add the garlic and stir 30 seconds.", "Add 2 cans tomato sauce, 2 cups water, 1/2 tsp salt, 1/4 tsp pepper, 1 tsp dried basil or Italian seasoning and 1/2 tsp sugar (both optional).", "Bring to a boil on high, then turn to low and simmer uncovered 15 minutes, stirring occasionally.", "Stir in 2 cups spinach and cook 1–2 minutes until wilted.", "Take off the heat and stir in 1/2 cup heavy cream. Blend with an immersion blender if you want it smooth. Taste and adjust salt."],
  },
  {
    ...base, id: 900008, nutrition: { calories: 330, protein: 12, carbs: 52, fat: 8 }, title: "Banana Oat Pancakes", readyInMinutes: 15, servings: 2, pricePerServing: 95,
    dishTypes: ["breakfast"], diets: ["vegetarian", "gluten free"],
    ingredients: ing([["bananas", 2, "", "Produce"], ["eggs", 2, "", "Milk, Eggs, Other Dairy"], ["oats", 1, "cup", "Cereal"], ["milk", 0.25, "cup", "Milk, Eggs, Other Dairy"], ["honey", 1, "tbsp", "Nut butters, Jams, and Honey"]]),
    steps: ["Add 2 ripe bananas, 2 eggs, 1 cup oats, 1/4 cup milk and a pinch of cinnamon and salt (both optional) to a blender. Blend 30–45 seconds until smooth, then let the batter sit 5 minutes to thicken.", "Heat a nonstick skillet on medium-low and lightly grease it with oil or butter.", "Pour about 3 tbsp batter per pancake. Cook 2–3 minutes until bubbles form and the edges look set.", "Flip and cook 1–2 minutes more until golden. Lower the heat if they brown too fast.", "Serve drizzled with 1 tbsp honey."],
  },
  {
    ...base, id: 900009, nutrition: { calories: 450, protein: 36, carbs: 12, fat: 29 }, title: "Lemon Garlic Salmon with Green Beans", readyInMinutes: 25, servings: 2, pricePerServing: 520,
    dishTypes: ["main course", "dinner"], diets: ["gluten free", "dairy free", "pescatarian"],
    ingredients: ing([["salmon", 2, "fillets", "Seafood"], ["green beans", 2, "cups", "Produce"], ["lemon", 1, "", "Produce"], ["garlic", 2, "cloves", "Produce"], ["olive oil", 2, "tbsp", "Oil, Vinegar, Salad Dressing"]]),
    steps: ["Heat the oven to 400°F and line a sheet pan with foil.", "Trim the ends off 2 cups green beans. Toss them on the pan with 1 tbsp oil, 1/4 tsp salt and a pinch of pepper, and push them to the sides.", "Pat 2 salmon fillets dry and place them in the middle of the pan. Mix 1 tbsp oil, 2 minced garlic cloves, the juice of half a lemon, 1/4 tsp salt and 1/4 tsp pepper, and spoon it over the salmon.", "Bake 12–15 minutes until the salmon flakes easily with a fork (145°F inside).", "Air fryer option: 390°F for 8–10 minutes for the salmon; cook the green beans separately at 390°F for 7–8 minutes.", "Serve with lemon wedges from the other half."],
  },
  {
    ...base, id: 900010, nutrition: { calories: 420, protein: 14, carbs: 64, fat: 11 }, title: "Vegetable Fried Rice", readyInMinutes: 20, servings: 2, pricePerServing: 130,
    dishTypes: ["main course", "lunch", "dinner"], diets: ["vegetarian", "dairy free"],
    ingredients: ing([["rice", 2, "cups cooked", "Pasta and Rice"], ["eggs", 2, "", "Milk, Eggs, Other Dairy"], ["carrots", 1, "", "Produce"], ["peas", 0.5, "cup", "Frozen"], ["soy sauce", 2, "tbsp", "Ethnic Foods"], ["onion", 0.5, "", "Produce"]]),
    steps: ["Use 2 cups cooked rice that's cold, ideally from the day before; fresh rice turns mushy. If cooking now, spread it on a plate and refrigerate 20 minutes.", "Dice 1/2 onion and 1 carrot into small pieces.", "Heat 1 tbsp oil in a large skillet or wok on medium-high. Cook the onion and carrot 3–4 minutes until the carrot starts to soften.", "Add 1/2 cup frozen peas and cook 1 minute.", "Push the vegetables aside, add 1 tsp oil, and crack in 2 eggs. Scramble 1–2 minutes until just set, then mix in.", "Turn the heat to high, add the rice, and press it flat. Let it sit 1 minute to crisp, then stir. Repeat 2–3 times (about 4 minutes total).", "Add 2 tbsp soy sauce (optional: 1 tsp sesame oil) and toss 1 minute until evenly coated."],
  },
  {
    ...base, id: 900011, nutrition: { calories: 430, protein: 16, carbs: 72, fat: 8 }, title: "Chickpea Spinach Curry", readyInMinutes: 35, servings: 4, pricePerServing: 150,
    dishTypes: ["main course", "dinner"], diets: ["vegan", "vegetarian", "gluten free", "dairy free"],
    ingredients: ing([["chickpeas", 2, "cans", "Canned and Jarred"], ["spinach", 3, "cups", "Produce"], ["tomato sauce", 1, "can", "Canned and Jarred"], ["onion", 1, "", "Produce"], ["garlic", 3, "cloves", "Produce"], ["curry powder", 2, "tbsp", "Spices and Seasonings"], ["rice", 1, "cup", "Pasta and Rice"]]),
    steps: ["Rinse 1 cup rice, then add it to a pot with 2 cups water and 1/2 tsp salt. Bring to a boil on high, stir once, cover, and turn the heat to low. Simmer 18 minutes, then take it off the heat and let it sit covered for 5 minutes before fluffing with a fork.", "Dice 1 onion and mince 3 garlic cloves.", "Heat 1 tbsp oil in a large pot on medium. Cook the onion 5 minutes until soft, then add the garlic and stir 30 seconds.", "Add 2 tbsp curry powder (optional: 1/2 tsp cumin and 1/4 tsp cayenne) and stir 1 minute to toast the spices.", "Add 2 cans drained chickpeas, 1 can tomato sauce, 1/2 cup water and 1/2 tsp salt. Bring to a boil on medium-high, then turn to low and simmer 15 minutes, stirring occasionally.", "Stir in 3 cups spinach until wilted, about 2 minutes. Taste and adjust salt, then serve over the rice."],
  },
  {
    ...base, id: 900012, nutrition: { calories: 640, protein: 41, carbs: 44, fat: 33 }, title: "Ground Beef and Potato Hash", readyInMinutes: 30, servings: 3, pricePerServing: 260,
    dishTypes: ["main course", "breakfast", "dinner"], diets: ["gluten free", "dairy free"],
    ingredients: ing([["ground beef", 1, "lb", "Meat"], ["potatoes", 1.5, "lb", "Produce"], ["onion", 1, "", "Produce"], ["bell pepper", 1, "", "Produce"], ["eggs", 3, "", "Milk, Eggs, Other Dairy"]]),
    steps: ["Dice 1.5 lb potatoes into 1/2-inch cubes. Heat 1 tbsp oil in a large skillet on medium-high, add the potatoes with 1/2 tsp salt, cover, and cook 8–10 minutes, stirring every few minutes, until almost tender.", "Uncover, push the potatoes aside, and add 1 lb ground beef, 1 diced onion and 1 diced bell pepper.", "Cook 7–8 minutes, breaking up the beef, until it's browned with no pink (160°F inside) and the potatoes are crisp.", "Season with 1 tsp paprika and 1/2 tsp garlic powder (both optional), 1/2 tsp salt and 1/4 tsp pepper.", "Make 3 wells in the hash and crack an egg into each. Turn the heat to medium-low, cover, and cook 4–6 minutes until the whites are set and the yolks are as runny as you like."],
  },
  {
    ...base, id: 900013, nutrition: { calories: 330, protein: 24, carbs: 45, fat: 6 }, title: "Greek Yogurt Berry Parfait", readyInMinutes: 5, servings: 1, pricePerServing: 210,
    dishTypes: ["breakfast", "snack"], diets: ["vegetarian", "gluten free"],
    ingredients: ing([["greek yogurt", 1, "cup", "Milk, Eggs, Other Dairy"], ["strawberries", 0.5, "cup", "Produce"], ["oats", 0.25, "cup", "Cereal"], ["honey", 1, "tbsp", "Nut butters, Jams, and Honey"]]),
    steps: ["Wash and slice 1/2 cup strawberries.", "In a glass or bowl, add 1/3 of 1 cup Greek yogurt, then 1/3 of the strawberries and 1/3 of 1/4 cup oats.", "Repeat two more times.", "Drizzle 1 tbsp honey over the top and eat right away (the oats soften if it sits overnight, which also works)."],
  },
  {
    ...base, id: 900014, nutrition: { calories: 520, protein: 19, carbs: 80, fat: 14 }, title: "Zucchini and Mushroom Pasta", readyInMinutes: 25, servings: 3, pricePerServing: 170,
    dishTypes: ["main course", "dinner"], diets: ["vegetarian"],
    ingredients: ing([["pasta", 12, "oz", "Pasta and Rice"], ["zucchini", 2, "", "Produce"], ["mushrooms", 8, "oz", "Produce"], ["garlic", 2, "cloves", "Produce"], ["parmesan", 0.5, "cup", "Cheese"], ["olive oil", 2, "tbsp", "Oil, Vinegar, Salad Dressing"]]),
    steps: ["Bring a large pot of water to a boil on high, add 1 tbsp salt, and cook 12 oz pasta according to the package (usually 9–11 minutes). Save 1/2 cup pasta water, then drain.", "Meanwhile, slice 8 oz mushrooms and 2 zucchini into half-moons. Mince 2 garlic cloves.", "Heat 2 tbsp oil in a large skillet on medium-high. Add the mushrooms in one layer and cook 5 minutes without stirring much, until browned.", "Add the zucchini with 1/2 tsp salt and 1/4 tsp pepper and cook 4–5 minutes until tender with some golden spots.", "Turn to medium-low, add the garlic (and optional 1/2 tsp Italian seasoning or red pepper flakes), and stir 30 seconds.", "Add the pasta, 1/2 cup parmesan and a splash of pasta water. Toss 1 minute until coated."],
  },
  // Short, few-ingredient recipes, so "Cook now" has options even with a small pantry.
  {
    ...base, id: 900015, nutrition: { calories: 310, protein: 18, carbs: 26, fat: 15 }, title: "Scrambled Eggs on Toast", readyInMinutes: 10, servings: 1, pricePerServing: 110,
    dishTypes: ["breakfast"], diets: ["vegetarian"],
    ingredients: ing([["eggs", 3, "", "Milk, Eggs, Other Dairy"], ["bread", 2, "slices", "Bakery/Bread"], ["butter", 1, "tsp", "Milk, Eggs, Other Dairy"]]),
    steps: ["Crack 3 eggs into a bowl with a pinch of salt and pepper and whisk until smooth.", "Toast 2 slices of bread in a toaster, or in a dry pan on medium for 2 minutes per side.", "Melt 1 tsp butter in a nonstick pan on low.", "Add the eggs. Stir slowly with a spatula, scraping the bottom, for 2–3 minutes. Take the pan off the heat while the eggs still look slightly wet; they finish cooking from the heat of the pan.", "Spoon over the toast. Optional: top with chopped chives or hot sauce."],
  },
  {
    ...base, id: 900016, nutrition: { calories: 420, protein: 13, carbs: 64, fat: 12 }, title: "Fried Rice with Egg", readyInMinutes: 15, servings: 2, pricePerServing: 95,
    dishTypes: ["main course", "lunch", "dinner"], diets: ["vegetarian", "dairy free"],
    ingredients: ing([["rice", 1.5, "cups", "Pasta and Rice"], ["eggs", 2, "", "Milk, Eggs, Other Dairy"], ["soy sauce", 2, "tbsp", "Ethnic Foods"], ["green onions", 2, "", "Produce"]]),
    steps: ["Use 1.5 cups cold cooked rice (day-old works best).", "Slice 2 green onions, keeping the white and green parts separate.", "Heat 1 tbsp oil in a large skillet on medium-high. Crack in 2 eggs, scramble 1 minute until just set, and move to a plate.", "Add 1 tsp oil and the white parts of the green onions and cook 30 seconds.", "Turn the heat to high, add the rice, press it flat, and let it crisp 1 minute. Stir and repeat for 3–4 minutes total.", "Add 2 tbsp soy sauce, the eggs and the green onion tops, plus a pinch of pepper (optional: 1/2 tsp garlic powder). Toss 1 minute and serve."],
  },
  {
    ...base, id: 900017, nutrition: { calories: 440, protein: 17, carbs: 32, fat: 27 }, title: "Grilled Cheese Sandwich", readyInMinutes: 10, servings: 1, pricePerServing: 120,
    dishTypes: ["lunch", "main course"], diets: ["vegetarian"],
    ingredients: ing([["bread", 2, "slices", "Bakery/Bread"], ["cheddar cheese", 2, "slices", "Cheese"], ["butter", 1, "tbsp", "Milk, Eggs, Other Dairy"]]),
    steps: ["Spread 1/2 tbsp soft butter on one side of each of 2 bread slices.", "Place one slice butter-side down in a cold skillet. Top with 2 slices cheddar, then the second slice butter-side up.", "Turn the heat to medium-low and cook 3–4 minutes until the bottom is deep golden. Low heat gives the cheese time to melt.", "Flip and cook 2–3 minutes more, pressing gently with a spatula, until golden and melted.", "Air fryer option: 370°F for 4 minutes per side; pin the top slice with a toothpick so it doesn't blow off."],
  },
  {
    ...base, id: 900018, nutrition: { calories: 350, protein: 11, carbs: 45, fat: 16 }, title: "Peanut Butter Banana Toast", readyInMinutes: 5, servings: 1, pricePerServing: 75,
    dishTypes: ["breakfast", "snack"], diets: ["vegetarian", "dairy free"],
    ingredients: ing([["bread", 2, "slices", "Bakery/Bread"], ["peanut butter", 2, "tbsp", "Nut butters, Jams, and Honey"], ["bananas", 1, "", "Produce"]]),
    steps: ["Toast 2 slices of bread in a toaster, or in a dry pan on medium for 2 minutes per side.", "Spread 1 tbsp peanut butter on each slice while still warm.", "Slice 1 banana into 1/4-inch rounds and lay them on top.", "Optional: sprinkle with a pinch of cinnamon or drizzle with 1 tsp honey."],
  },
  {
    ...base, id: 900019, nutrition: { calories: 400, protein: 15, carbs: 55, fat: 14 }, title: "Baked Potato with Cheese and Broccoli", readyInMinutes: 55, servings: 2, pricePerServing: 130,
    dishTypes: ["main course", "lunch", "dinner"], diets: ["vegetarian", "gluten free"],
    ingredients: ing([["potatoes", 2, "", "Produce"], ["broccoli", 1, "cup", "Produce"], ["cheddar cheese", 0.5, "cup", "Cheese"]]),
    steps: ["Heat the oven to 400°F. Scrub 2 potatoes, dry them, and poke each 6–8 times with a fork.", "Rub each with 1/2 tsp oil and sprinkle with salt. Bake directly on the oven rack 45–55 minutes, until a knife slides in easily.", "Air fryer option: 400°F for 35–40 minutes, turning once. Microwave option: 8–10 minutes on high, turning halfway.", "With 5 minutes left, steam 1 cup broccoli: put it in a pot with 1 inch of water, cover, and cook on medium-high for 4–5 minutes until bright green and tender.", "Split the potatoes, fluff the insides with a fork, and season with a pinch of salt and pepper.", "Top each with broccoli and 1/4 cup shredded cheddar. Put back in the oven for 2 minutes to melt the cheese."],
  },
  {
    ...base, id: 900020, nutrition: { calories: 480, protein: 15, carbs: 88, fat: 7 }, title: "Simple Tomato Pasta", readyInMinutes: 20, servings: 2, pricePerServing: 110,
    dishTypes: ["main course", "dinner"], diets: ["vegan", "vegetarian", "dairy free"],
    ingredients: ing([["pasta", 8, "oz", "Pasta and Rice"], ["tomato sauce", 1, "can", "Canned and Jarred"], ["garlic", 2, "cloves", "Produce"]]),
    steps: ["Bring a large pot of water to a boil on high, add 1 tbsp salt, and cook 8 oz pasta according to the package (usually 9–11 minutes). Save 1/4 cup pasta water, then drain.", "Meanwhile, thinly slice 2 garlic cloves. In a skillet on medium-low, warm 2 tbsp oil with the garlic for 1–2 minutes until fragrant and barely golden.", "Add 1 can tomato sauce, 1/2 tsp salt, 1/4 tsp pepper, 1 tsp dried basil or Italian seasoning and a pinch of red pepper flakes (both optional).", "Turn to medium, bring to a gentle bubble, then lower to low and simmer 10 minutes, stirring occasionally.", "Add the pasta and a splash of pasta water and toss 1 minute until coated."],
  },
  {
    ...base, id: 900021, nutrition: { calories: 520, protein: 45, carbs: 60, fat: 9 }, title: "Chicken and Rice", readyInMinutes: 30, servings: 2, pricePerServing: 230,
    dishTypes: ["main course", "dinner"], diets: ["gluten free", "dairy free"],
    ingredients: ing([["chicken breast", 1, "lb", "Meat"], ["rice", 1, "cup", "Pasta and Rice"], ["garlic", 2, "cloves", "Produce"]]),
    steps: ["Rinse 1 cup rice, then add it to a pot with 2 cups water and 1/2 tsp salt. Bring to a boil on high, stir once, cover, and turn the heat to low. Simmer 18 minutes, then take it off the heat and let it sit covered for 5 minutes before fluffing with a fork.", "Pat 1 lb chicken breast dry. If thick, pound to an even 3/4 inch. Season both sides with 1/2 tsp salt, 1/4 tsp pepper, 1/2 tsp paprika and 1/2 tsp garlic powder (both optional).", "Heat 1 tbsp oil in a skillet on medium-high until it shimmers. Add the chicken and cook 5–6 minutes without moving it until golden.", "Flip, turn to medium, and cook 5–6 minutes more, until 165°F inside or the juices run clear.", "Add 2 minced garlic cloves to the pan for the last minute and spoon them over the chicken.", "Rest the chicken 5 minutes, then slice and serve over the rice with the pan juices.", "Air fryer option for the chicken: 380°F for 18–20 minutes, flipping halfway, until 165°F."],
  },
  {
    ...base, id: 900022, nutrition: { calories: 450, protein: 15, carbs: 66, fat: 13 }, title: "Egg Fried Noodles", readyInMinutes: 15, servings: 2, pricePerServing: 90,
    dishTypes: ["main course", "lunch"], diets: ["vegetarian", "dairy free"],
    ingredients: ing([["pasta", 6, "oz", "Pasta and Rice"], ["eggs", 2, "", "Milk, Eggs, Other Dairy"], ["soy sauce", 2, "tbsp", "Ethnic Foods"], ["garlic", 1, "clove", "Produce"]]),
    steps: ["Boil 6 oz noodles or spaghetti in salted water on high according to the package (usually 8–10 minutes). Drain and toss with 1 tsp oil so they don't stick.", "Mince 1 garlic clove.", "Heat 1 tbsp oil in a large skillet on medium-high. Add the garlic and stir 30 seconds.", "Add the noodles and 2 tbsp soy sauce (optional: 1 tsp sugar or honey and a pinch of red pepper flakes). Toss 2 minutes.", "Push the noodles aside, crack in 2 eggs, and scramble 1 minute until just set. Toss everything together for 1 more minute."],
  },
  {
    ...base, id: 900023, nutrition: { calories: 520, protein: 22, carbs: 68, fat: 17 }, title: "Bean and Cheese Burrito", readyInMinutes: 10, servings: 2, pricePerServing: 130,
    dishTypes: ["main course", "lunch", "dinner"], diets: ["vegetarian"],
    ingredients: ing([["flour tortillas", 2, "", "Bakery/Bread"], ["black beans", 1, "can", "Canned and Jarred"], ["cheddar cheese", 0.5, "cup", "Cheese"]]),
    steps: ["Drain and rinse 1 can black beans. Warm them in a small pot on medium with 2 tbsp water, 1/2 tsp cumin and 1/4 tsp garlic powder (both optional) and a pinch of salt, about 4 minutes, then mash roughly.", "Warm 2 flour tortillas in a dry skillet on medium, 20 seconds per side, so they fold without cracking.", "Spread half the beans down the middle of each tortilla and top with 1/4 cup shredded cheddar.", "Fold in the sides, then roll tightly from the bottom.", "Put them seam-side down in the skillet on medium and toast 2 minutes per side until golden.", "Air fryer option: 375°F for 5–6 minutes."],
  },
  {
    ...base, id: 900024, nutrition: { calories: 320, protein: 12, carbs: 52, fat: 7 }, title: "Overnight Oats", readyInMinutes: 5, servings: 1, pricePerServing: 70,
    dishTypes: ["breakfast"], diets: ["vegetarian"],
    ingredients: ing([["oats", 0.5, "cup", "Cereal"], ["milk", 0.5, "cup", "Milk, Eggs, Other Dairy"], ["honey", 1, "tbsp", "Nut butters, Jams, and Honey"]]),
    steps: ["In a jar or container, stir together 1/2 cup oats, 1/2 cup milk, 1 tbsp honey and a pinch of salt (optional: 1/4 tsp cinnamon and 1 tbsp chia seeds).", "Cover and refrigerate at least 6 hours or overnight.", "Stir in the morning, adding a splash of milk if it's too thick. Eat cold or microwave 1 minute."],
  },
  {
    ...base, id: 900025, nutrition: { calories: 390, protein: 26, carbs: 30, fat: 18 }, title: "Tuna Salad Sandwich", readyInMinutes: 10, servings: 2, pricePerServing: 150,
    dishTypes: ["lunch"], diets: ["dairy free"],
    ingredients: ing([["canned tuna", 1, "can", "Canned and Jarred"], ["mayonnaise", 2, "tbsp", "Condiments"], ["bread", 4, "slices", "Bakery/Bread"]]),
    steps: ["Drain 1 can tuna well, pressing out the liquid with a fork.", "In a bowl, mix the tuna with 2 tbsp mayonnaise, 1/4 tsp black pepper and a pinch of salt (optional: 1 tsp lemon juice, 1 tbsp diced celery or onion).", "Toast 4 slices of bread if you like.", "Spread the tuna on 2 slices and top with the other 2. Cut in half."],
  },
  {
    ...base, id: 900026, nutrition: { calories: 160, protein: 4, carbs: 20, fat: 8 }, title: "Garlic Roasted Vegetables", readyInMinutes: 30, servings: 3, pricePerServing: 110,
    dishTypes: ["side dish", "dinner"], diets: ["vegan", "vegetarian", "gluten free", "dairy free"],
    ingredients: ing([["broccoli", 2, "cups", "Produce"], ["carrots", 3, "", "Produce"], ["garlic", 3, "cloves", "Produce"]]),
    steps: ["Heat the oven to 425°F and line a sheet pan with parchment.", "Cut 2 cups broccoli into florets and peel and slice 3 carrots into 1/4-inch coins. Smash and peel 3 garlic cloves.", "Toss on the pan with 2 tbsp oil, 1/2 tsp salt, 1/4 tsp pepper and 1/2 tsp Italian seasoning (optional). Spread in one layer so they roast instead of steam.", "Roast 20–25 minutes, stirring once halfway, until the edges are browned and the carrots are tender.", "Air fryer option: 400°F for 12–15 minutes, shaking the basket halfway."],
  },
  {
    ...base, id: 900027, nutrition: { calories: 400, protein: 26, carbs: 2, fat: 32 }, title: "Cheese Omelette", readyInMinutes: 10, servings: 1, pricePerServing: 90,
    dishTypes: ["breakfast"], diets: ["vegetarian", "gluten free"],
    ingredients: ing([["eggs", 3, "", "Milk, Eggs, Other Dairy"], ["cheddar cheese", 0.25, "cup", "Cheese"]]),
    steps: ["Whisk 3 eggs with a pinch of salt and pepper until smooth.", "Heat 1 tsp oil or butter in an 8-inch nonstick pan on medium.", "Pour in the eggs. After 30 seconds, pull the edges toward the center and tilt the pan so raw egg flows underneath. Repeat for 2 minutes.", "When the top is almost set, turn to low and sprinkle 1/4 cup shredded cheddar over half.", "Fold, cook 30–60 seconds more until the cheese melts, and slide onto a plate."],
  },
  {
    ...base, id: 900028, nutrition: { calories: 410, protein: 14, carbs: 78, fat: 3 }, title: "Rice and Beans", readyInMinutes: 30, servings: 3, pricePerServing: 85,
    dishTypes: ["main course", "lunch", "dinner"], diets: ["vegan", "vegetarian", "gluten free", "dairy free"],
    ingredients: ing([["rice", 1, "cup", "Pasta and Rice"], ["black beans", 1, "can", "Canned and Jarred"], ["onion", 1, "", "Produce"]]),
    steps: ["Rinse 1 cup rice, then add it to a pot with 2 cups water and 1/2 tsp salt. Bring to a boil on high, stir once, cover, and turn the heat to low. Simmer 18 minutes, then take it off the heat and let it sit covered for 5 minutes before fluffing with a fork.", "Dice 1 onion. Heat 1 tbsp oil in a saucepan on medium and cook the onion 5 minutes until soft.", "Add 1 tsp cumin, 1/2 tsp garlic powder and 1/2 tsp chili powder (all optional) and stir 30 seconds.", "Add 1 can black beans with their liquid and 1/4 tsp salt. Bring to a simmer, then turn to low and cook 8–10 minutes, stirring, until slightly thickened. Mash a few beans to make it creamier.", "Serve the beans over the rice."],
  },
  {
    ...base, id: 900029, nutrition: { calories: 560, protein: 40, carbs: 40, fat: 26 }, title: "Chicken Quesadilla", readyInMinutes: 15, servings: 2, pricePerServing: 220,
    dishTypes: ["main course", "lunch", "dinner"], diets: [],
    ingredients: ing([["flour tortillas", 2, "", "Bakery/Bread"], ["chicken breast", 0.5, "lb", "Meat"], ["cheddar cheese", 0.75, "cup", "Cheese"]]),
    steps: ["Season 1/2 lb chicken breast with 1/4 tsp salt, 1/4 tsp pepper and 1/2 tsp chili powder or cumin (optional).", "Heat 1 tsp oil in a skillet on medium-high and cook the chicken 5–6 minutes per side until 165°F inside. Rest 5 minutes, then dice.", "Wipe the skillet and turn to medium. Lay a tortilla in it, cover half with 3/8 cup cheddar and half the chicken, and fold.", "Cook 2–3 minutes per side, pressing gently, until crisp and melted. Repeat with the second tortilla.", "Air fryer option: 375°F for 6–8 minutes, flipping halfway.", "Cut into wedges. Optional: serve with salsa or sour cream."],
  },
  {
    ...base, id: 900030, nutrition: { calories: 520, protein: 17, carbs: 80, fat: 15 }, title: "Buttered Noodles with Parmesan", readyInMinutes: 15, servings: 2, pricePerServing: 85,
    dishTypes: ["main course", "dinner"], diets: ["vegetarian"],
    ingredients: ing([["pasta", 8, "oz", "Pasta and Rice"], ["butter", 2, "tbsp", "Milk, Eggs, Other Dairy"], ["parmesan", 0.25, "cup", "Cheese"]]),
    steps: ["Bring a large pot of water to a boil on high, add 1 tbsp salt, and cook 8 oz pasta according to the package (usually 9–11 minutes).", "Save 1/4 cup pasta water, then drain.", "Return the pasta to the pot on low. Add 2 tbsp butter, 1/4 cup parmesan, 1/4 tsp black pepper and 2 tbsp pasta water.", "Toss 1 minute until the butter and cheese turn glossy. Add more pasta water if it looks dry. Optional: a pinch of garlic powder."],
  },
  {
    ...base, id: 900031, nutrition: { calories: 330, protein: 15, carbs: 34, fat: 15 }, title: "Egg and Potato Breakfast Skillet", readyInMinutes: 25, servings: 2, pricePerServing: 90,
    dishTypes: ["breakfast"], diets: ["vegetarian", "gluten free", "dairy free"],
    ingredients: ing([["potatoes", 2, "", "Produce"], ["eggs", 4, "", "Milk, Eggs, Other Dairy"], ["onion", 1, "", "Produce"]]),
    steps: ["Dice 2 potatoes into 1/2-inch cubes and 1 onion into small pieces.", "Heat 1 tbsp oil in a large skillet on medium-high. Add the potatoes with 1/2 tsp salt, cover, and cook 8 minutes, stirring every few minutes.", "Uncover, add the onion, and cook 5–6 minutes more until the potatoes are golden and tender. Season with 1/4 tsp pepper and 1/2 tsp paprika (optional).", "Make 4 wells and crack an egg into each. Season the eggs with a pinch of salt.", "Turn to medium-low, cover, and cook 4–6 minutes until the whites are set."],
  },
  {
    ...base, id: 900032, nutrition: { calories: 250, protein: 6, carbs: 48, fat: 4 }, title: "Spinach Garlic Rice", readyInMinutes: 30, servings: 2, pricePerServing: 70,
    dishTypes: ["side dish", "lunch"], diets: ["vegan", "vegetarian", "gluten free", "dairy free"],
    ingredients: ing([["rice", 1, "cup", "Pasta and Rice"], ["spinach", 2, "cups", "Produce"], ["garlic", 2, "cloves", "Produce"]]),
    steps: ["Rinse 1 cup rice, then add it to a pot with 2 cups water and 1/2 tsp salt. Bring to a boil on high, stir once, cover, and turn the heat to low. Simmer 18 minutes, then take it off the heat and let it sit covered for 5 minutes before fluffing with a fork.", "Mince 2 garlic cloves.", "Heat 1 tbsp oil in a skillet on medium. Add the garlic and stir 30–60 seconds until fragrant (don't let it brown).", "Add 2 cups spinach and a pinch of salt and stir 1–2 minutes until wilted.", "Fold the spinach into the rice. Optional: finish with a squeeze of lemon or a little butter."],
  },
  {
    ...base, id: 900033, nutrition: { calories: 280, protein: 18, carbs: 44, fat: 4 }, title: "Yogurt with Banana and Honey", readyInMinutes: 5, servings: 1, pricePerServing: 120,
    dishTypes: ["breakfast", "snack"], diets: ["vegetarian", "gluten free"],
    ingredients: ing([["greek yogurt", 1, "cup", "Milk, Eggs, Other Dairy"], ["bananas", 1, "", "Produce"], ["honey", 1, "tbsp", "Nut butters, Jams, and Honey"]]),
    steps: ["Spoon 1 cup Greek yogurt into a bowl.", "Slice 1 banana into rounds and lay them on top.", "Drizzle with 1 tbsp honey. Optional: a pinch of cinnamon or a spoonful of oats for crunch."],
  },
  {
    ...base, id: 900034, nutrition: { calories: 480, protein: 28, carbs: 34, fat: 25 }, title: "Beef Tacos", readyInMinutes: 20, servings: 3, pricePerServing: 240,
    dishTypes: ["main course", "dinner"], diets: ["dairy free"],
    ingredients: ing([["ground beef", 1, "lb", "Meat"], ["flour tortillas", 6, "", "Bakery/Bread"], ["salsa", 0.5, "cup", "Ethnic Foods"], ["onion", 1, "", "Produce"]]),
    steps: ["Dice 1 onion. Heat 1 tsp oil in a large skillet on medium-high and cook the onion 3 minutes until it starts to soften.", "Add 1 lb ground beef. Break it up and cook 6–8 minutes until browned with no pink (160°F inside). Spoon off extra fat.", "Season with 1 tbsp chili powder, 1 tsp cumin, 1/2 tsp garlic powder, 1/2 tsp paprika (all optional), 1/2 tsp salt and 1/4 tsp pepper. Add 1/4 cup water.", "Turn to medium-low and simmer 3–5 minutes until the liquid thickens.", "Warm 6 tortillas in a dry skillet on medium, 20–30 seconds per side, or wrapped in a damp paper towel in the microwave for 30 seconds.", "Fill each tortilla with beef and top with salsa."],
  },
  // More variety: beef, pork, steak, shrimp, fish, tofu, lentils and eggs.
  {
    ...base, id: 900035, nutrition: { calories: 560, protein: 30, carbs: 68, fat: 18 }, title: "Spaghetti Bolognese", readyInMinutes: 35, servings: 4, pricePerServing: 210,
    dishTypes: ["main course", "dinner"], diets: ["dairy free"],
    ingredients: ing([["ground beef", 1, "lb", "Meat"], ["pasta", 12, "oz", "Pasta and Rice"], ["tomato sauce", 2, "cans", "Canned and Jarred"], ["onion", 1, "", "Produce"], ["garlic", 3, "cloves", "Produce"], ["carrots", 1, "", "Produce"]]),
    steps: ["Finely dice 1 onion and 1 carrot, and mince 3 garlic cloves.", "Heat 1 tbsp oil in a large pan on medium. Cook the onion and carrot 6–7 minutes, stirring, until soft.", "Turn to medium-high, add 1 lb ground beef, and break it up. Cook 6–8 minutes until browned with no pink (160°F inside). Spoon off extra fat.", "Add the garlic, 1 tsp dried oregano or Italian seasoning (optional), 3/4 tsp salt and 1/2 tsp pepper. Stir 1 minute.", "Add 2 cans tomato sauce and 1/2 cup water. Bring to a bubble, then turn to low, partly cover, and simmer 20 minutes, stirring now and then.", "Bring a large pot of water to a boil on high and add 1 tbsp salt. Cook 12 oz spaghetti or other pasta according to the package (usually 9–11 minutes), stirring once or twice. Save 1/2 cup pasta water, then drain.", "Toss the pasta with the sauce and a splash of pasta water. Optional: top with parmesan."],
  },
  {
    ...base, id: 900036, nutrition: { calories: 540, protein: 32, carbs: 52, fat: 22 }, title: "Ground Beef and Broccoli", readyInMinutes: 25, servings: 3, pricePerServing: 250,
    dishTypes: ["main course", "dinner"], diets: ["dairy free"],
    ingredients: ing([["ground beef", 1, "lb", "Meat"], ["broccoli", 3, "cups", "Produce"], ["soy sauce", 4, "tbsp", "Ethnic Foods"], ["garlic", 3, "cloves", "Produce"], ["rice", 1, "cup", "Pasta and Rice"], ["honey", 1, "tbsp", "Nut butters, Jams, and Honey"]]),
    steps: ["Rinse 1 cup rice and add it to a pot with 2 cups water and 1/2 tsp salt. Bring to a boil on high, stir once, cover, and turn to low. Simmer 18 minutes, then rest covered off the heat for 5 minutes and fluff.", "Mix 4 tbsp soy sauce, 1 tbsp honey, 3 minced garlic cloves, 1/4 cup water and 1/4 tsp red pepper flakes (optional) in a small bowl.", "Heat a large skillet on medium-high. Add 1 lb ground beef and cook 6–8 minutes, breaking it up, until browned (160°F inside). Spoon off extra fat.", "Add 3 cups broccoli florets and 3 tbsp water, cover, and cook 3–4 minutes until bright green and crisp-tender.", "Pour in the sauce and stir 2 minutes on medium until it thickens and coats everything. Serve over the rice."],
  },
  {
    ...base, id: 900037, nutrition: { calories: 430, protein: 30, carbs: 34, fat: 18 }, title: "Beef and Bean Chili", readyInMinutes: 45, servings: 5, pricePerServing: 230,
    dishTypes: ["main course", "dinner", "soup"], diets: ["gluten free", "dairy free"],
    ingredients: ing([["ground beef", 1, "lb", "Meat"], ["kidney beans", 2, "cans", "Canned and Jarred"], ["tomato sauce", 2, "cans", "Canned and Jarred"], ["onion", 1, "", "Produce"], ["chili powder", 2, "tbsp", "Spices and Seasonings"], ["garlic", 2, "cloves", "Produce"]]),
    steps: ["Dice 1 onion and mince 2 garlic cloves.", "Heat 1 tbsp oil in a large pot on medium-high. Cook the onion 4 minutes, then add 1 lb ground beef and cook 6–8 minutes, breaking it up, until browned (160°F inside).", "Stir in the garlic, 2 tbsp chili powder, 1 tsp cumin and 1/2 tsp paprika (both optional), 1 tsp salt and 1/2 tsp pepper. Cook 1 minute to toast the spices.", "Add 2 cans drained kidney beans, 2 cans tomato sauce and 1 cup water. Bring to a boil on high.", "Turn to low, partly cover, and simmer 25–30 minutes, stirring every 10 minutes, until thick. Taste and adjust salt.", "Optional toppings: shredded cheese, sour cream, green onion."],
  },
  {
    ...base, id: 900038, nutrition: { calories: 560, protein: 32, carbs: 30, fat: 34 }, title: "Classic Cheeseburgers", readyInMinutes: 20, servings: 4, pricePerServing: 260,
    dishTypes: ["main course", "lunch", "dinner"], diets: [],
    ingredients: ing([["ground beef", 1, "lb", "Meat"], ["hamburger buns", 4, "", "Bakery/Bread"], ["cheddar cheese", 4, "slices", "Cheese"], ["onion", 1, "", "Produce"]]),
    steps: ["Divide 1 lb ground beef into 4 equal balls and press into patties about 3/4 inch thick and slightly wider than the buns. Press a shallow dent in the center of each so they stay flat.", "Season both sides with 1/2 tsp salt and 1/4 tsp pepper total (optional: 1/2 tsp garlic powder).", "Heat a skillet or griddle on medium-high for 2 minutes. Cook the patties 4 minutes without pressing them.", "Flip and cook 3–4 minutes more until 160°F inside. Add a cheese slice to each for the last minute and cover so it melts.", "Air fryer option: 375°F for 8–10 minutes, flipping halfway, adding cheese for the last minute.", "Toast the buns cut-side down in the pan for 1 minute. Serve with sliced onion and your favorite toppings."],
  },
  {
    ...base, id: 900039, nutrition: { calories: 450, protein: 28, carbs: 36, fat: 21 }, title: "Stuffed Bell Peppers", readyInMinutes: 60, servings: 4, pricePerServing: 280,
    dishTypes: ["main course", "dinner"], diets: ["gluten free"],
    ingredients: ing([["bell pepper", 4, "", "Produce"], ["ground beef", 1, "lb", "Meat"], ["rice", 1, "cup cooked", "Pasta and Rice"], ["tomato sauce", 1, "can", "Canned and Jarred"], ["cheddar cheese", 1, "cup", "Cheese"], ["onion", 1, "", "Produce"]]),
    steps: ["Heat the oven to 375°F.", "Cut the tops off 4 bell peppers and remove the seeds. Stand them in a baking dish.", "Heat 1 tsp oil in a skillet on medium-high. Cook 1 diced onion 3 minutes, then add 1 lb ground beef and cook 6–8 minutes until browned (160°F). Drain the fat.", "Stir in 1 cup cooked rice, 3/4 of the can of tomato sauce, 1 tsp Italian seasoning (optional), 3/4 tsp salt and 1/4 tsp pepper.", "Pack the filling into the peppers and spoon the rest of the sauce over the tops. Add 1/4 cup water to the dish and cover with foil.", "Bake covered 35 minutes, then uncover, top with 1 cup cheddar, and bake 10–15 minutes more until the peppers are tender and the cheese is bubbly."],
  },
  {
    ...base, id: 900040, nutrition: { calories: 430, protein: 25, carbs: 38, fat: 19 }, title: "Sloppy Joes", readyInMinutes: 25, servings: 4, pricePerServing: 190,
    dishTypes: ["main course", "lunch", "dinner"], diets: ["dairy free"],
    ingredients: ing([["ground beef", 1, "lb", "Meat"], ["hamburger buns", 4, "", "Bakery/Bread"], ["ketchup", 0.5, "cup", "Condiments"], ["onion", 1, "", "Produce"], ["bell pepper", 1, "", "Produce"]]),
    steps: ["Finely dice 1 onion and 1 bell pepper.", "Heat a skillet on medium-high. Cook 1 lb ground beef with the onion and pepper for 8–10 minutes, breaking it up, until browned (160°F). Drain the fat.", "Stir in 1/2 cup ketchup, 1/2 cup water, 1 tbsp brown sugar and 1 tsp mustard (both optional), 1 tsp Worcestershire (optional), 1/2 tsp salt and 1/4 tsp pepper.", "Turn to low and simmer 10 minutes, stirring, until thick enough to hold on a spoon.", "Toast 4 buns and pile on the filling."],
  },
  {
    ...base, id: 900041, nutrition: { calories: 560, protein: 30, carbs: 62, fat: 20 }, title: "Korean Ground Beef Rice Bowls", readyInMinutes: 25, servings: 3, pricePerServing: 240,
    dishTypes: ["main course", "dinner"], diets: ["dairy free"],
    ingredients: ing([["ground beef", 1, "lb", "Meat"], ["rice", 1, "cup", "Pasta and Rice"], ["soy sauce", 4, "tbsp", "Ethnic Foods"], ["garlic", 3, "cloves", "Produce"], ["green onions", 3, "", "Produce"], ["brown sugar", 2, "tbsp", "Baking"]]),
    steps: ["Rinse 1 cup rice and add it to a pot with 2 cups water and 1/2 tsp salt. Bring to a boil on high, stir once, cover, and turn to low. Simmer 18 minutes, then rest covered off the heat for 5 minutes and fluff.", "Mix 4 tbsp soy sauce, 2 tbsp brown sugar, 3 minced garlic cloves, 1 tsp grated ginger and 1 tsp sesame oil (both optional) and 1/4 tsp red pepper flakes (optional).", "Heat a skillet on medium-high and cook 1 lb ground beef 6–8 minutes, breaking it up, until browned (160°F). Drain most of the fat.", "Pour in the sauce and simmer 2–3 minutes on medium until it's absorbed and sticky.", "Serve over rice topped with 3 sliced green onions. Optional: a fried egg on top."],
  },
  {
    ...base, id: 900042, nutrition: { calories: 420, protein: 38, carbs: 1, fat: 28 }, title: "Pan-Seared Pork Chops", readyInMinutes: 25, servings: 2, pricePerServing: 320,
    dishTypes: ["main course", "dinner"], diets: ["gluten free"],
    ingredients: ing([["pork chops", 2, "", "Meat"], ["garlic", 2, "cloves", "Produce"], ["butter", 2, "tbsp", "Milk, Eggs, Other Dairy"]]),
    steps: ["Take 2 pork chops (about 1 inch thick) out of the fridge 15 minutes before cooking and pat them dry.", "Season both sides with 1/2 tsp salt, 1/4 tsp pepper, and 1/2 tsp paprika and 1/2 tsp garlic powder (both optional).", "Heat 1 tbsp oil in a skillet on medium-high until it shimmers. Cook the chops 4–5 minutes without moving them until deep golden.", "Flip, turn to medium, and add 2 tbsp butter and 2 smashed garlic cloves. Spoon the melted butter over the chops for 3–5 minutes until 145°F inside.", "Rest 5 minutes before cutting so they stay juicy.", "Air fryer option: 400°F for 10–12 minutes, flipping halfway, until 145°F."],
  },
  {
    ...base, id: 900043, nutrition: { calories: 620, protein: 24, carbs: 70, fat: 26 }, title: "Sausage and Peppers Pasta", readyInMinutes: 30, servings: 4, pricePerServing: 230,
    dishTypes: ["main course", "dinner"], diets: ["dairy free"],
    ingredients: ing([["sausage", 12, "oz", "Meat"], ["pasta", 12, "oz", "Pasta and Rice"], ["bell pepper", 2, "", "Produce"], ["onion", 1, "", "Produce"], ["tomato sauce", 1, "can", "Canned and Jarred"]]),
    steps: ["Bring a large pot of water to a boil on high and add 1 tbsp salt. Cook 12 oz penne or other pasta according to the package (usually 9–11 minutes), stirring once or twice. Save 1/2 cup pasta water, then drain.", "Slice 12 oz sausage into 1/2-inch coins (or remove the casings and crumble it). Slice 2 bell peppers and 1 onion into strips.", "Heat 1 tbsp oil in a large skillet on medium-high. Brown the sausage 5–6 minutes (160°F inside for raw sausage), then move it to a plate.", "Cook the peppers and onion in the same pan 6–7 minutes on medium until soft with some browned spots. Add 1/2 tsp Italian seasoning and a pinch of red pepper flakes (both optional) and 1/2 tsp salt.", "Add 1 can tomato sauce and the sausage, turn to low, and simmer 5 minutes.", "Toss with the pasta and a splash of pasta water."],
  },
  {
    ...base, id: 900044, nutrition: { calories: 540, protein: 32, carbs: 64, fat: 16 }, title: "Garlic Butter Shrimp Pasta", readyInMinutes: 20, servings: 3, pricePerServing: 330,
    dishTypes: ["main course", "dinner"], diets: [],
    ingredients: ing([["shrimp", 1, "lb", "Seafood"], ["pasta", 8, "oz", "Pasta and Rice"], ["garlic", 4, "cloves", "Produce"], ["butter", 3, "tbsp", "Milk, Eggs, Other Dairy"], ["lemon", 1, "", "Produce"]]),
    steps: ["Bring a large pot of water to a boil on high and add 1 tbsp salt. Cook 8 oz spaghetti or linguine pasta according to the package (usually 9–11 minutes), stirring once or twice. Save 1/2 cup pasta water, then drain.", "Pat 1 lb peeled shrimp dry and season with 1/2 tsp salt, 1/4 tsp pepper and 1/2 tsp paprika (optional).", "Melt 1 tbsp butter with 1 tbsp oil in a large skillet on medium-high. Cook the shrimp in one layer 1–2 minutes per side until pink and curled into a C shape. Move to a plate.", "Turn to medium-low, add 2 tbsp butter and 4 minced garlic cloves, and stir 1 minute until fragrant (don't let it brown).", "Add the pasta, shrimp, the juice of 1 lemon and 1/4 cup pasta water. Toss 1 minute. Optional: red pepper flakes and chopped parsley."],
  },
  {
    ...base, id: 900045, nutrition: { calories: 380, protein: 27, carbs: 40, fat: 12 }, title: "Shrimp Tacos with Lime Slaw", readyInMinutes: 20, servings: 3, pricePerServing: 320,
    dishTypes: ["main course", "lunch", "dinner"], diets: ["dairy free"],
    ingredients: ing([["shrimp", 1, "lb", "Seafood"], ["flour tortillas", 6, "", "Bakery/Bread"], ["cabbage", 2, "cups", "Produce"], ["lime", 2, "", "Produce"], ["mayonnaise", 2, "tbsp", "Condiments"]]),
    steps: ["Make the slaw: toss 2 cups shredded cabbage with 2 tbsp mayonnaise, the juice of 1 lime and a pinch of salt. Chill while you cook.", "Pat 1 lb peeled shrimp dry and toss with 1 tsp chili powder, 1/2 tsp cumin, 1/2 tsp garlic powder (all optional), 1/2 tsp salt and 1 tbsp oil.", "Heat a skillet on medium-high. Cook the shrimp in one layer 1–2 minutes per side until pink and opaque.", "Air fryer option: 400°F for 6–8 minutes, shaking halfway.", "Warm 6 tortillas in a dry skillet on medium, 20–30 seconds per side.", "Fill with shrimp and slaw and serve with lime wedges."],
  },
  {
    ...base, id: 900046, nutrition: { calories: 430, protein: 20, carbs: 56, fat: 14 }, title: "Tofu and Vegetable Stir-Fry", readyInMinutes: 30, servings: 3, pricePerServing: 180,
    dishTypes: ["main course", "dinner"], diets: ["vegan", "vegetarian", "dairy free"],
    ingredients: ing([["tofu", 14, "oz", "Refrigerated"], ["broccoli", 2, "cups", "Produce"], ["bell pepper", 1, "", "Produce"], ["soy sauce", 3, "tbsp", "Ethnic Foods"], ["rice", 1, "cup", "Pasta and Rice"], ["garlic", 2, "cloves", "Produce"]]),
    steps: ["Rinse 1 cup rice and add it to a pot with 2 cups water and 1/2 tsp salt. Bring to a boil on high, stir once, cover, and turn to low. Simmer 18 minutes, then rest covered off the heat for 5 minutes and fluff.", "Drain 14 oz firm tofu, wrap it in a towel and press with something heavy for 10 minutes. Cut into 3/4-inch cubes.", "Toss the tofu with 1 tbsp soy sauce and 1 tbsp cornstarch (optional, for crispier tofu).", "Heat 2 tbsp oil in a large nonstick skillet on medium-high. Cook the tofu 8–10 minutes, turning every 2 minutes, until golden on most sides. Move to a plate.", "Air fryer option for the tofu: 400°F for 12–15 minutes, shaking every 5 minutes.", "Add 2 cups broccoli, 1 sliced bell pepper and 2 tbsp water to the pan, cover, and cook 3 minutes. Uncover, add 2 minced garlic cloves, and stir 30 seconds.", "Add the tofu and 2 tbsp soy sauce (optional: 1 tsp honey or maple syrup, 1 tsp sesame oil). Toss 1 minute and serve over rice."],
  },
  {
    ...base, id: 900047, nutrition: { calories: 280, protein: 16, carbs: 44, fat: 4 }, title: "Lentil Vegetable Soup", readyInMinutes: 45, servings: 5, pricePerServing: 110,
    dishTypes: ["soup", "lunch", "dinner"], diets: ["vegan", "vegetarian", "gluten free", "dairy free"],
    ingredients: ing([["lentils", 1, "cup", "Pasta and Rice"], ["carrots", 2, "", "Produce"], ["onion", 1, "", "Produce"], ["celery", 2, "stalks", "Produce"], ["garlic", 3, "cloves", "Produce"], ["tomato sauce", 1, "can", "Canned and Jarred"]]),
    steps: ["Rinse 1 cup dry lentils and pick out any small stones.", "Dice 1 onion, 2 carrots and 2 celery stalks, and mince 3 garlic cloves.", "Heat 2 tbsp oil in a large pot on medium. Cook the onion, carrots and celery 7–8 minutes until soft.", "Add the garlic, 1 tsp cumin and 1/2 tsp smoked paprika (both optional), 1 tsp salt and 1/2 tsp pepper. Stir 1 minute.", "Add the lentils, 1 can tomato sauce and 6 cups water or broth. Bring to a boil on high.", "Turn to low, partly cover, and simmer 25–30 minutes until the lentils are tender. Taste and adjust salt. Optional: a squeeze of lemon."],
  },
  {
    ...base, id: 900048, nutrition: { calories: 480, protein: 26, carbs: 70, fat: 10 }, title: "Lemon Tuna Pasta with Peas", readyInMinutes: 20, servings: 3, pricePerServing: 140,
    dishTypes: ["main course", "lunch", "dinner"], diets: ["dairy free"],
    ingredients: ing([["canned tuna", 2, "cans", "Canned and Jarred"], ["pasta", 8, "oz", "Pasta and Rice"], ["peas", 1, "cup", "Frozen"], ["lemon", 1, "", "Produce"], ["garlic", 2, "cloves", "Produce"]]),
    steps: ["Bring a large pot of water to a boil on high and add 1 tbsp salt. Cook 8 oz short pasta according to the package (usually 9–11 minutes), stirring once or twice. Save 1/2 cup pasta water, then drain.", "Add 1 cup frozen peas to the pasta pot for the last 2 minutes of cooking.", "While it cooks, warm 2 tbsp oil in a skillet on medium-low with 2 sliced garlic cloves for 1–2 minutes until fragrant.", "Add 2 cans drained tuna and break it up. Stir 1 minute just to warm through.", "Add the pasta and peas, the zest and juice of 1 lemon, 1/4 cup pasta water, 1/2 tsp salt and 1/4 tsp pepper. Toss 1 minute. Optional: red pepper flakes or parmesan."],
  },
  {
    ...base, id: 900049, nutrition: { calories: 260, protein: 30, carbs: 2, fat: 14 }, title: "Lemon Butter Baked Cod", readyInMinutes: 20, servings: 2, pricePerServing: 420,
    dishTypes: ["main course", "dinner"], diets: ["gluten free", "pescatarian"],
    ingredients: ing([["cod", 2, "fillets", "Seafood"], ["butter", 2, "tbsp", "Milk, Eggs, Other Dairy"], ["lemon", 1, "", "Produce"], ["garlic", 2, "cloves", "Produce"]]),
    steps: ["Heat the oven to 400°F and lightly grease a baking dish.", "Pat 2 cod fillets dry and place them in the dish. Season with 1/2 tsp salt, 1/4 tsp pepper and 1/2 tsp paprika (optional).", "Melt 2 tbsp butter and mix with 2 minced garlic cloves and the juice of half a lemon. Spoon over the fish.", "Bake 12–15 minutes, until the fish flakes easily with a fork (145°F inside).", "Air fryer option: 380°F for 10–12 minutes.", "Serve with lemon wedges and spoon the pan juices over the top."],
  },
  {
    ...base, id: 900050, nutrition: { calories: 380, protein: 28, carbs: 28, fat: 17 }, title: "Juicy Turkey Burgers", readyInMinutes: 25, servings: 4, pricePerServing: 240,
    dishTypes: ["main course", "lunch", "dinner"], diets: ["dairy free"],
    ingredients: ing([["ground turkey", 1, "lb", "Meat"], ["hamburger buns", 4, "", "Bakery/Bread"], ["onion", 0.5, "", "Produce"], ["garlic", 1, "clove", "Produce"]]),
    steps: ["Grate or finely mince 1/2 onion and 1 garlic clove.", "In a bowl, mix 1 lb ground turkey with the onion and garlic, 1 tbsp Worcestershire or soy sauce (optional), 3/4 tsp salt and 1/2 tsp pepper. Don't overmix.", "Shape into 4 patties about 3/4 inch thick with a small dent in the center. Wet hands help.", "Heat 1 tbsp oil in a skillet on medium. Cook 5–6 minutes per side until 165°F inside. Turkey must be fully cooked.", "Air fryer option: 360°F for 12–14 minutes, flipping halfway, until 165°F.", "Toast the buns and add your favorite toppings."],
  },
  {
    ...base, id: 900051, nutrition: { calories: 320, protein: 16, carbs: 20, fat: 20 }, title: "Shakshuka (Eggs in Tomato Sauce)", readyInMinutes: 30, servings: 2, pricePerServing: 150,
    dishTypes: ["breakfast", "main course", "dinner"], diets: ["vegetarian", "gluten free", "dairy free"],
    ingredients: ing([["eggs", 4, "", "Milk, Eggs, Other Dairy"], ["tomato sauce", 1, "can", "Canned and Jarred"], ["onion", 1, "", "Produce"], ["bell pepper", 1, "", "Produce"], ["garlic", 2, "cloves", "Produce"]]),
    steps: ["Dice 1 onion and 1 bell pepper and mince 2 garlic cloves.", "Heat 2 tbsp oil in a 10-inch skillet on medium. Cook the onion and pepper 7–8 minutes until soft.", "Add the garlic, 1 tsp cumin and 1 tsp paprika (both optional), 1/2 tsp salt and 1/4 tsp pepper, and a pinch of red pepper flakes (optional). Stir 1 minute.", "Add 1 can tomato sauce and 1/4 cup water. Simmer on medium-low 8–10 minutes until slightly thick.", "Make 4 wells with a spoon and crack an egg into each. Cover and cook on low 5–8 minutes until the whites are set and the yolks are still soft.", "Serve with bread or toast for dipping. Optional: crumbled feta or herbs on top."],
  },
  {
    ...base, id: 900052, nutrition: { calories: 420, protein: 18, carbs: 28, fat: 26 }, title: "Egg Salad Sandwiches", readyInMinutes: 20, servings: 2, pricePerServing: 110,
    dishTypes: ["lunch"], diets: ["vegetarian", "dairy free"],
    ingredients: ing([["eggs", 4, "", "Milk, Eggs, Other Dairy"], ["mayonnaise", 3, "tbsp", "Condiments"], ["bread", 4, "slices", "Bakery/Bread"]]),
    steps: ["Put 4 eggs in a pot and cover with cold water by 1 inch. Bring to a boil on high.", "As soon as it boils, turn off the heat, cover, and let the eggs sit 10–12 minutes.", "Move the eggs to a bowl of ice water for 5 minutes, then peel.", "Chop the eggs and mix with 3 tbsp mayonnaise, 1 tsp mustard (optional), 1/4 tsp salt and 1/4 tsp pepper. Optional: 1/4 tsp paprika or chopped green onion.", "Spread on 2 slices of bread and top with the other 2."],
  },
  {
    ...base, id: 900053, nutrition: { calories: 260, protein: 10, carbs: 46, fat: 5 }, title: "Hearty Minestrone Soup", readyInMinutes: 45, servings: 6, pricePerServing: 120,
    dishTypes: ["soup", "lunch", "dinner"], diets: ["vegan", "vegetarian", "dairy free"],
    ingredients: ing([["kidney beans", 1, "can", "Canned and Jarred"], ["pasta", 1, "cup", "Pasta and Rice"], ["carrots", 2, "", "Produce"], ["zucchini", 1, "", "Produce"], ["tomato sauce", 1, "can", "Canned and Jarred"], ["onion", 1, "", "Produce"]]),
    steps: ["Dice 1 onion, 2 carrots and 1 zucchini. Mince 2 garlic cloves (optional).", "Heat 2 tbsp oil in a large pot on medium. Cook the onion and carrots 6–7 minutes until soft. Add the garlic for the last minute.", "Add 1 can tomato sauce, 6 cups water or broth, 1 tsp Italian seasoning (optional), 1 1/2 tsp salt and 1/2 tsp pepper. Bring to a boil on high.", "Add the zucchini and 1 can drained kidney beans. Turn to medium-low and simmer 10 minutes.", "Add 1 cup small pasta and cook 8–10 minutes more, stirring now and then, until tender. Taste and adjust salt.", "Optional: top with parmesan."],
  },
  {
    ...base, id: 900054, nutrition: { calories: 640, protein: 42, carbs: 38, fat: 34 }, title: "Steak with Crispy Roasted Potatoes", readyInMinutes: 45, servings: 2, pricePerServing: 560,
    dishTypes: ["main course", "dinner"], diets: ["gluten free"],
    ingredients: ing([["steak", 1, "lb", "Meat"], ["potatoes", 1, "lb", "Produce"], ["butter", 2, "tbsp", "Milk, Eggs, Other Dairy"], ["garlic", 3, "cloves", "Produce"]]),
    steps: ["Heat the oven to 425°F. Cut 1 lb potatoes into 1-inch chunks and toss with 2 tbsp oil, 1/2 tsp salt, 1/4 tsp pepper and 1/2 tsp garlic powder (optional).", "Roast the potatoes 30–35 minutes, flipping halfway, until golden and crisp. Air fryer option: 400°F for 18–20 minutes, shaking every 5 minutes.", "Take the steak out of the fridge 20 minutes early. Pat dry and season with 3/4 tsp salt and 1/2 tsp pepper.", "Heat 1 tbsp oil in a heavy skillet on high until just smoking. Cook a 1-inch steak 3–4 minutes per side for medium-rare (130–135°F) or 5 minutes per side for medium (140°F).", "For the last minute, turn to medium, add 2 tbsp butter and 3 smashed garlic cloves, and spoon the butter over the steak.", "Rest the steak 5–10 minutes, then slice against the grain and serve with the potatoes."],
  },
  // Dishes from around the world: Indian, Thai, Korean, Japanese, Mexican, Cuban, Moroccan, Swedish and more.
  {
    ...base, id: 900055, nutrition: { calories: 520, protein: 38, carbs: 40, fat: 22 }, title: "Chicken Tikka Masala", readyInMinutes: 40, servings: 4, pricePerServing: 290,
    dishTypes: ["main course", "dinner"], diets: ["gluten free"],
    ingredients: ing([["chicken breast", 1.5, "lb", "Meat"], ["greek yogurt", 0.5, "cup", "Milk, Eggs, Other Dairy"], ["tomato sauce", 1, "can", "Canned and Jarred"], ["heavy cream", 0.5, "cup", "Milk, Eggs, Other Dairy"], ["onion", 1, "", "Produce"], ["garlic", 3, "cloves", "Produce"], ["garam masala", 2, "tsp", "Spices and Seasonings"], ["rice", 1, "cup", "Pasta and Rice"]]),
    steps: ["Cut 1.5 lb chicken breast into 1-inch pieces. Mix with 1/2 cup Greek yogurt, 1 tsp garam masala, 1/2 tsp salt and 1/2 tsp turmeric (optional). Let it sit 15 minutes (or up to overnight in the fridge).", "Rinse 1 cup rice and add it to a pot with 2 cups water and 1/2 tsp salt. Bring to a boil on high, stir once, cover, and turn to low. Simmer 18 minutes, then rest covered off the heat for 5 minutes and fluff.", "Heat 1 tbsp oil in a large skillet on medium-high. Shake extra yogurt off the chicken and sear it in one layer 3–4 minutes per side until browned. It finishes cooking in the sauce. Move to a plate.", "Turn to medium. Add 1 tbsp oil and 1 diced onion and cook 5–6 minutes until soft and golden. Add 3 minced garlic cloves, 1 tsp grated ginger (optional), 1 tsp garam masala, 1 tsp paprika and 1/2 tsp cumin (both optional). Stir 1 minute.", "Add 1 can tomato sauce and 1/4 cup water. Simmer on medium-low 8 minutes, stirring.", "Return the chicken and simmer 5–6 minutes until it reaches 165°F inside. Turn off the heat and stir in 1/2 cup heavy cream. Taste and add salt. Serve over the rice."],
  },
  {
    ...base, id: 900056, nutrition: { calories: 600, protein: 32, carbs: 50, fat: 30 }, title: "Beef Stroganoff", readyInMinutes: 30, servings: 4, pricePerServing: 280,
    dishTypes: ["main course", "dinner"], diets: [],
    ingredients: ing([["ground beef", 1, "lb", "Meat"], ["mushrooms", 8, "oz", "Produce"], ["pasta", 8, "oz", "Pasta and Rice"], ["sour cream", 0.75, "cup", "Milk, Eggs, Other Dairy"], ["onion", 1, "", "Produce"], ["beef broth", 1, "cup", "Canned and Jarred"], ["flour", 1, "tbsp", "Baking"]]),
    steps: ["Bring a large pot of water to a boil on high and add 1 tbsp salt. Cook 8 oz egg noodles or other pasta according to the package (usually 9–11 minutes). Save 1/2 cup pasta water, then drain.", "Heat 1 tbsp oil in a large skillet on medium-high. Brown 1 lb ground beef 6–8 minutes, breaking it up, until no pink remains (160°F). Spoon off the fat and move the beef to a plate.", "Add 1 tbsp butter or oil, 1 diced onion and 8 oz sliced mushrooms. Cook 7–8 minutes on medium until the mushrooms are browned and their liquid is gone.", "Sprinkle in 1 tbsp flour and stir 1 minute. Slowly pour in 1 cup beef broth, stirring, and add 1 tsp Worcestershire (optional), 1/2 tsp salt and 1/2 tsp pepper.", "Return the beef and simmer on medium-low 3–4 minutes until thick.", "Turn off the heat and stir in 3/4 cup sour cream (adding it off the heat keeps it from curdling). Toss with the noodles."],
  },
  {
    ...base, id: 900057, nutrition: { calories: 560, protein: 18, carbs: 72, fat: 24 }, title: "Thai Peanut Noodles", readyInMinutes: 20, servings: 3, pricePerServing: 120,
    dishTypes: ["main course", "lunch", "dinner"], diets: ["vegan", "vegetarian", "dairy free"],
    ingredients: ing([["pasta", 8, "oz", "Pasta and Rice"], ["peanut butter", 0.25, "cup", "Nut butters, Jams, and Honey"], ["soy sauce", 3, "tbsp", "Ethnic Foods"], ["carrots", 2, "", "Produce"], ["lime", 1, "", "Produce"], ["honey", 1, "tbsp", "Nut butters, Jams, and Honey"], ["green onions", 2, "", "Produce"]]),
    steps: ["Bring a large pot of water to a boil on high and add 1 tbsp salt. Cook 8 oz spaghetti or rice noodles according to the package (usually 9–11 minutes). Save 1/2 cup pasta water, then drain.", "Whisk 1/4 cup peanut butter, 3 tbsp soy sauce, 1 tbsp honey or maple syrup, the juice of 1 lime, 1 minced garlic clove (optional), 1 tsp sriracha (optional) and 3–4 tbsp hot water until smooth and pourable.", "Peel 2 carrots into thin ribbons or grate them, and slice 2 green onions.", "Toss the warm noodles with the sauce and carrots. Add a splash of pasta water if it looks thick.", "Top with green onions. Optional: chopped peanuts, cilantro, or cooked chicken or tofu. Good warm or cold."],
  },
  {
    ...base, id: 900058, nutrition: { calories: 560, protein: 36, carbs: 58, fat: 18 }, title: "Teriyaki Salmon Rice Bowls", readyInMinutes: 30, servings: 2, pricePerServing: 520,
    dishTypes: ["main course", "dinner"], diets: ["dairy free", "pescatarian"],
    ingredients: ing([["salmon", 2, "fillets", "Seafood"], ["soy sauce", 3, "tbsp", "Ethnic Foods"], ["honey", 2, "tbsp", "Nut butters, Jams, and Honey"], ["rice", 1, "cup", "Pasta and Rice"], ["broccoli", 2, "cups", "Produce"], ["garlic", 1, "clove", "Produce"]]),
    steps: ["Rinse 1 cup rice and add it to a pot with 2 cups water and 1/2 tsp salt. Bring to a boil on high, stir once, cover, and turn to low. Simmer 18 minutes, then rest covered off the heat for 5 minutes and fluff.", "Mix the teriyaki sauce: 3 tbsp soy sauce, 2 tbsp honey, 1 minced garlic clove, 1 tsp grated ginger (optional) and 2 tbsp water.", "Pat 2 salmon fillets dry and season lightly with pepper. Heat 1 tbsp oil in a nonstick skillet on medium-high. Cook skin-side up 4 minutes until golden, flip, and cook 3 minutes more.", "Turn to medium-low, pour in the sauce, and spoon it over the salmon for 1–2 minutes until sticky and the salmon reaches 145°F.", "Air fryer option: brush salmon with half the sauce and cook at 390°F for 8–10 minutes; simmer the rest of the sauce in a small pot for 2 minutes.", "Steam 2 cups broccoli in a covered pot with 1 inch of water on medium-high for 4–5 minutes.", "Serve the salmon and broccoli over rice with extra sauce. Optional: sesame seeds and sliced green onion."],
  },
  {
    ...base, id: 900059, nutrition: { calories: 420, protein: 32, carbs: 38, fat: 15 }, title: "Sizzling Chicken Fajitas", readyInMinutes: 30, servings: 4, pricePerServing: 250,
    dishTypes: ["main course", "dinner"], diets: ["dairy free"],
    ingredients: ing([["chicken breast", 1, "lb", "Meat"], ["bell pepper", 3, "", "Produce"], ["onion", 1, "", "Produce"], ["flour tortillas", 8, "", "Bakery/Bread"], ["lime", 1, "", "Produce"]]),
    steps: ["Slice 1 lb chicken breast into thin strips. Slice 3 bell peppers and 1 onion into strips.", "Toss the chicken with 1 tbsp oil, the juice of 1 lime, 2 tsp chili powder, 1 tsp cumin, 1/2 tsp garlic powder, 1/2 tsp paprika (all optional), 3/4 tsp salt and 1/4 tsp pepper.", "Heat a large skillet on high until very hot (about 2 minutes). Add 1 tbsp oil and the peppers and onion. Cook 5–6 minutes, stirring only every minute, until charred at the edges but still a bit crisp. Move to a plate.", "Add the chicken in one layer. Cook 2–3 minutes per side until browned and 165°F inside.", "Return the vegetables and toss 1 minute.", "Warm 8 tortillas in a dry skillet on medium, 20 seconds per side. Fill and serve. Optional: salsa, sour cream, avocado."],
  },
  {
    ...base, id: 900060, nutrition: { calories: 560, protein: 40, carbs: 58, fat: 18 }, title: "Crispy Chicken Katsu", readyInMinutes: 35, servings: 3, pricePerServing: 240,
    dishTypes: ["main course", "dinner"], diets: ["dairy free"],
    ingredients: ing([["chicken breast", 1, "lb", "Meat"], ["eggs", 1, "", "Milk, Eggs, Other Dairy"], ["breadcrumbs", 1, "cup", "Baking"], ["flour", 0.33, "cup", "Baking"], ["rice", 1, "cup", "Pasta and Rice"], ["ketchup", 2, "tbsp", "Condiments"], ["soy sauce", 1, "tbsp", "Ethnic Foods"]]),
    steps: ["Rinse 1 cup rice and add it to a pot with 2 cups water and 1/2 tsp salt. Bring to a boil on high, stir once, cover, and turn to low. Simmer 18 minutes, then rest covered off the heat for 5 minutes and fluff.", "Cut 1 lb chicken breast in half horizontally into thin cutlets, then pound to an even 1/2 inch. Season with 1/2 tsp salt and 1/4 tsp pepper.", "Set up 3 plates: 1/3 cup flour; 1 beaten egg; 1 cup breadcrumbs (panko is best). Coat each cutlet in flour, then egg, then press firmly into the crumbs.", "Heat 1/4 inch of oil in a large skillet on medium-high (350°F, or until a crumb sizzles right away). Fry 3–4 minutes per side until deep golden and 165°F inside. Drain on a paper towel.", "Air fryer option: spray both sides with oil and cook at 400°F for 10–12 minutes, flipping halfway, until 165°F.", "Make katsu sauce: 2 tbsp ketchup, 1 tbsp soy sauce, 1 tsp Worcestershire and 1 tsp honey (both optional).", "Slice the chicken into strips and serve over rice with the sauce. Optional: shredded cabbage on the side."],
  },
  {
    ...base, id: 900061, nutrition: { calories: 340, protein: 13, carbs: 34, fat: 18 }, title: "Mediterranean Chickpea Salad", readyInMinutes: 15, servings: 3, pricePerServing: 160,
    dishTypes: ["salad", "lunch", "side dish"], diets: ["vegetarian", "gluten free"],
    ingredients: ing([["chickpeas", 1, "can", "Canned and Jarred"], ["cucumber", 1, "", "Produce"], ["tomatoes", 2, "", "Produce"], ["red onion", 0.25, "", "Produce"], ["feta cheese", 0.5, "cup", "Cheese"], ["lemon", 1, "", "Produce"]]),
    steps: ["Drain and rinse 1 can chickpeas and shake them dry.", "Dice 1 cucumber and 2 tomatoes, and very thinly slice 1/4 red onion.", "Whisk the dressing: 3 tbsp olive oil, the juice of 1 lemon, 1/2 tsp dried oregano (optional), 1/2 tsp salt and 1/4 tsp pepper.", "Toss everything with the dressing and 1/2 cup crumbled feta.", "Let it sit 10 minutes so the flavors blend. Keeps 3 days in the fridge. Optional: olives, parsley."],
  },
  {
    ...base, id: 900062, nutrition: { calories: 480, protein: 22, carbs: 44, fat: 24 }, title: "Huevos Rancheros", readyInMinutes: 20, servings: 2, pricePerServing: 150,
    dishTypes: ["breakfast", "main course"], diets: ["vegetarian", "gluten free"],
    ingredients: ing([["eggs", 4, "", "Milk, Eggs, Other Dairy"], ["corn tortillas", 4, "", "Bakery/Bread"], ["black beans", 1, "can", "Canned and Jarred"], ["salsa", 0.75, "cup", "Ethnic Foods"], ["cheddar cheese", 0.5, "cup", "Cheese"]]),
    steps: ["Warm 1 can black beans (with a little of their liquid) in a small pot on medium with 1/2 tsp cumin (optional) and a pinch of salt, about 5 minutes. Mash lightly.", "Warm 3/4 cup salsa in another small pot on low.", "Heat 1 tsp oil in a skillet on medium-high and crisp 4 corn tortillas about 1 minute per side. Set on plates.", "Turn to medium. Add 1 tsp oil and fry 4 eggs 2–3 minutes until the whites are set and the yolks still runny (cover for the last minute if you like firmer whites).", "Top each tortilla with beans, an egg, warm salsa and shredded cheddar. Optional: avocado, cilantro, hot sauce."],
  },
  {
    ...base, id: 900063, nutrition: { calories: 390, protein: 17, carbs: 50, fat: 13 }, title: "Coconut Red Lentil Dal", readyInMinutes: 35, servings: 4, pricePerServing: 120,
    dishTypes: ["main course", "soup", "dinner"], diets: ["vegan", "vegetarian", "gluten free", "dairy free"],
    ingredients: ing([["lentils", 1, "cup", "Pasta and Rice"], ["coconut milk", 1, "can", "Ethnic Foods"], ["onion", 1, "", "Produce"], ["garlic", 3, "cloves", "Produce"], ["curry powder", 1, "tbsp", "Spices and Seasonings"], ["tomato sauce", 0.5, "can", "Canned and Jarred"], ["rice", 1, "cup", "Pasta and Rice"]]),
    steps: ["Rinse 1 cup rice and add it to a pot with 2 cups water and 1/2 tsp salt. Bring to a boil on high, stir once, cover, and turn to low. Simmer 18 minutes, then rest covered off the heat for 5 minutes and fluff.", "Rinse 1 cup red lentils until the water runs mostly clear.", "Heat 1 tbsp oil in a pot on medium. Cook 1 diced onion 5–6 minutes until soft, then add 3 minced garlic cloves, 1 tsp grated ginger (optional) and 1 tbsp curry powder. Stir 1 minute.", "Add the lentils, 1 can coconut milk, 1/2 can tomato sauce, 2 cups water and 1 tsp salt. Bring to a boil on high.", "Turn to low and simmer uncovered 18–20 minutes, stirring often so it doesn't stick, until the lentils fall apart and it's thick like porridge. Add water if it gets too thick.", "Finish with a squeeze of lemon or lime (optional) and serve over the rice."],
  },
  {
    ...base, id: 900064, nutrition: { calories: 610, protein: 38, carbs: 62, fat: 22 }, title: "Pesto Chicken Pasta", readyInMinutes: 25, servings: 4, pricePerServing: 280,
    dishTypes: ["main course", "dinner"], diets: [],
    ingredients: ing([["chicken breast", 1, "lb", "Meat"], ["pasta", 12, "oz", "Pasta and Rice"], ["pesto", 0.5, "cup", "Canned and Jarred"], ["cherry tomatoes", 1, "cup", "Produce"], ["parmesan", 0.25, "cup", "Cheese"]]),
    steps: ["Bring a large pot of water to a boil on high and add 1 tbsp salt. Cook 12 oz pasta according to the package (usually 9–11 minutes). Save 1/2 cup pasta water, then drain.", "Cut 1 lb chicken breast into bite-size pieces and season with 1/2 tsp salt and 1/4 tsp pepper.", "Heat 1 tbsp oil in a large skillet on medium-high. Cook the chicken 6–7 minutes, turning once, until golden and 165°F inside.", "Add 1 cup halved cherry tomatoes and cook 2 minutes until they start to soften.", "Turn off the heat. Add the pasta, 1/2 cup pesto and 1/4 cup pasta water and toss until glossy.", "Top with 1/4 cup parmesan. Optional: red pepper flakes."],
  },
  {
    ...base, id: 900065, nutrition: { calories: 480, protein: 18, carbs: 66, fat: 15 }, title: "Hawaiian Pineapple Fried Rice", readyInMinutes: 20, servings: 3, pricePerServing: 200,
    dishTypes: ["main course", "dinner"], diets: ["dairy free"],
    ingredients: ing([["rice", 3, "cups cooked", "Pasta and Rice"], ["pineapple", 1, "cup", "Produce"], ["ham", 1, "cup", "Meat"], ["eggs", 2, "", "Milk, Eggs, Other Dairy"], ["soy sauce", 3, "tbsp", "Ethnic Foods"], ["peas", 0.5, "cup", "Frozen"], ["green onions", 3, "", "Produce"]]),
    steps: ["Use 3 cups cold cooked rice (day-old is best). Dice 1 cup pineapple and 1 cup ham, and slice 3 green onions.", "Heat 1 tbsp oil in a large skillet or wok on medium-high. Scramble 2 eggs 1 minute until just set, then move to a plate.", "Add 1 tbsp oil, the ham and the pineapple. Cook 3–4 minutes until the pineapple is caramelized at the edges.", "Add 1/2 cup frozen peas and the white parts of the green onions and cook 1 minute.", "Turn to high, add the rice and press it flat. Let it crisp 1 minute, stir, and repeat for 3–4 minutes total.", "Add 3 tbsp soy sauce, the eggs and the green onion tops (optional: 1 tsp sesame oil). Toss 1 minute."],
  },
  {
    ...base, id: 900066, nutrition: { calories: 520, protein: 40, carbs: 50, fat: 16 }, title: "Chicken Shawarma Bowls", readyInMinutes: 35, servings: 4, pricePerServing: 260,
    dishTypes: ["main course", "dinner"], diets: ["gluten free"],
    ingredients: ing([["chicken breast", 1.5, "lb", "Meat"], ["greek yogurt", 0.75, "cup", "Milk, Eggs, Other Dairy"], ["lemon", 1, "", "Produce"], ["garlic", 3, "cloves", "Produce"], ["rice", 1, "cup", "Pasta and Rice"], ["cucumber", 1, "", "Produce"], ["tomatoes", 2, "", "Produce"]]),
    steps: ["Mix the marinade: 2 tbsp oil, the juice of half a lemon, 2 minced garlic cloves, 1 tsp cumin, 1 tsp paprika, 1/2 tsp turmeric, 1/4 tsp cinnamon (spices optional), 3/4 tsp salt and 1/4 tsp pepper. Toss with 1.5 lb chicken breast and rest 15 minutes.", "Rinse 1 cup rice and add it to a pot with 2 cups water and 1/2 tsp salt. Bring to a boil on high, stir once, cover, and turn to low. Simmer 18 minutes, then rest covered off the heat for 5 minutes and fluff.", "Heat the oven to 425°F. Spread the chicken on a lined sheet pan and roast 18–22 minutes until 165°F inside and browned at the edges. Rest 5 minutes and slice.", "Air fryer option: 380°F for 16–18 minutes, flipping halfway.", "Make the garlic sauce: 3/4 cup Greek yogurt, 1 minced garlic clove, the juice of the other lemon half and a pinch of salt.", "Dice 1 cucumber and 2 tomatoes. Build bowls with rice, chicken, vegetables and a spoonful of sauce."],
  },
  {
    ...base, id: 900067, nutrition: { calories: 560, protein: 24, carbs: 42, fat: 32 }, title: "Sausage and Potato Breakfast Burritos", readyInMinutes: 30, servings: 4, pricePerServing: 190,
    dishTypes: ["breakfast"], diets: [],
    ingredients: ing([["eggs", 6, "", "Milk, Eggs, Other Dairy"], ["potatoes", 2, "", "Produce"], ["flour tortillas", 4, "", "Bakery/Bread"], ["cheddar cheese", 1, "cup", "Cheese"], ["sausage", 8, "oz", "Meat"]]),
    steps: ["Dice 2 potatoes into 1/2-inch cubes. Cook in 1 tbsp oil in a covered skillet on medium for 8 minutes, then uncover and cook 4–5 minutes more until golden. Season with 1/2 tsp salt and 1/2 tsp paprika (optional).", "Move the potatoes aside and crumble 8 oz breakfast sausage into the pan. Cook 5–6 minutes on medium-high until browned (160°F).", "Whisk 6 eggs with a pinch of salt and pepper. Pour into the pan, turn to low, and stir gently 2–3 minutes until just set.", "Warm 4 tortillas, then fill each with the mixture and 1/4 cup cheddar. Fold in the sides and roll tightly.", "Toast seam-side down in a skillet on medium 1–2 minutes per side.", "Make ahead: wrap in foil and freeze. Reheat in the microwave 2 minutes, or in the oven at 375°F for 20 minutes."],
  },
  {
    ...base, id: 900068, nutrition: { calories: 420, protein: 15, carbs: 52, fat: 17 }, title: "Cinnamon French Toast", readyInMinutes: 20, servings: 2, pricePerServing: 90,
    dishTypes: ["breakfast"], diets: ["vegetarian"],
    ingredients: ing([["bread", 4, "slices", "Bakery/Bread"], ["eggs", 2, "", "Milk, Eggs, Other Dairy"], ["milk", 0.5, "cup", "Milk, Eggs, Other Dairy"], ["butter", 1, "tbsp", "Milk, Eggs, Other Dairy"], ["honey", 2, "tbsp", "Nut butters, Jams, and Honey"]]),
    steps: ["Whisk 2 eggs, 1/2 cup milk, 1/2 tsp cinnamon and 1/2 tsp vanilla (both optional) and a pinch of salt in a shallow dish.", "Heat a nonstick skillet on medium and melt 1/2 tbsp butter.", "Dip each slice of bread in the egg mixture for 5–10 seconds per side (thicker or day-old bread can soak longer).", "Cook 2–3 minutes per side until golden brown and no longer wet in the middle. Lower the heat if it browns too fast. Add more butter between batches.", "Serve with honey or maple syrup. Optional: berries or powdered sugar."],
  },
  {
    ...base, id: 900069, nutrition: { calories: 480, protein: 16, carbs: 78, fat: 12 }, title: "Loaded Sweet Potatoes", readyInMinutes: 50, servings: 2, pricePerServing: 160,
    dishTypes: ["main course", "lunch", "dinner"], diets: ["vegetarian", "gluten free"],
    ingredients: ing([["sweet potatoes", 2, "", "Produce"], ["black beans", 1, "can", "Canned and Jarred"], ["salsa", 0.5, "cup", "Ethnic Foods"], ["cheddar cheese", 0.5, "cup", "Cheese"], ["greek yogurt", 0.25, "cup", "Milk, Eggs, Other Dairy"]]),
    steps: ["Heat the oven to 400°F. Scrub 2 sweet potatoes, poke each 6–8 times with a fork, and set on a foil-lined pan.", "Bake 45–55 minutes until very soft when squeezed. Air fryer option: 380°F for 35–40 minutes. Microwave option: 8–10 minutes on high, turning halfway.", "With 10 minutes left, warm 1 can drained black beans with 1/2 tsp chili powder and 1/2 tsp cumin (both optional) and a pinch of salt in a small pot on medium.", "Split the potatoes and fluff the insides with a fork. Add a pinch of salt.", "Top with beans, 1/4 cup cheddar each, salsa and a spoonful of Greek yogurt. Optional: green onions or hot sauce."],
  },
  {
    ...base, id: 900070, nutrition: { calories: 520, protein: 22, carbs: 60, fat: 21 }, title: "Margherita Naan Pizzas", readyInMinutes: 15, servings: 2, pricePerServing: 200,
    dishTypes: ["main course", "lunch", "dinner", "snack"], diets: ["vegetarian"],
    ingredients: ing([["naan", 2, "", "Bakery/Bread"], ["tomato sauce", 0.5, "cup", "Canned and Jarred"], ["mozzarella cheese", 1, "cup", "Cheese"], ["tomatoes", 1, "", "Produce"], ["basil", 6, "leaves", "Produce"]]),
    steps: ["Heat the oven to 425°F and put the naan directly on a sheet pan.", "Stir 1/2 tsp dried oregano and 1/4 tsp garlic powder (both optional) and a pinch of salt into 1/2 cup tomato sauce.", "Spread the sauce over each naan, leaving a small border. Top with 1 cup shredded mozzarella and thin slices of 1 tomato.", "Bake 8–10 minutes until the cheese is melted and bubbly and the edges are crisp.", "Air fryer option: 375°F for 5–6 minutes, one at a time.", "Top with torn basil leaves and a drizzle of olive oil. Cut into slices."],
  },
  {
    ...base, id: 900071, nutrition: { calories: 620, protein: 32, carbs: 46, fat: 34 }, title: "Swedish Meatballs", readyInMinutes: 40, servings: 4, pricePerServing: 260,
    dishTypes: ["main course", "dinner"], diets: [],
    ingredients: ing([["ground beef", 1, "lb", "Meat"], ["breadcrumbs", 0.5, "cup", "Baking"], ["eggs", 1, "", "Milk, Eggs, Other Dairy"], ["onion", 0.5, "", "Produce"], ["beef broth", 1.5, "cups", "Canned and Jarred"], ["heavy cream", 0.5, "cup", "Milk, Eggs, Other Dairy"], ["butter", 2, "tbsp", "Milk, Eggs, Other Dairy"], ["flour", 2, "tbsp", "Baking"], ["pasta", 8, "oz", "Pasta and Rice"]]),
    steps: ["Grate 1/2 onion. Mix 1 lb ground beef, 1/2 cup breadcrumbs, 1 egg, the onion, 1/2 tsp salt, 1/4 tsp pepper and 1/4 tsp nutmeg or allspice (optional). Roll into 1-inch balls (about 24).", "Heat 1 tbsp oil in a large skillet on medium. Brown the meatballs in batches, turning, 6–8 minutes total until browned all over. They finish in the sauce. Move to a plate.", "Bring a large pot of water to a boil on high and add 1 tbsp salt. Cook 8 oz egg noodles according to the package (usually 9–11 minutes). Save 1/2 cup pasta water, then drain.", "In the same skillet on medium, melt 2 tbsp butter, whisk in 2 tbsp flour and cook 1 minute. Slowly whisk in 1.5 cups beef broth until smooth.", "Stir in 1/2 cup heavy cream and 1 tsp Worcestershire or soy sauce (optional). Return the meatballs, cover, and simmer on low 10 minutes until 160°F inside and the sauce is thick.", "Serve over the noodles. Optional: parsley and a spoonful of jam on the side, Swedish-style."],
  },
  {
    ...base, id: 900072, nutrition: { calories: 460, protein: 30, carbs: 40, fat: 20 }, title: "Cajun Shrimp and Sausage Skillet", readyInMinutes: 25, servings: 4, pricePerServing: 350,
    dishTypes: ["main course", "dinner"], diets: ["gluten free", "dairy free"],
    ingredients: ing([["shrimp", 0.75, "lb", "Seafood"], ["sausage", 8, "oz", "Meat"], ["bell pepper", 1, "", "Produce"], ["onion", 1, "", "Produce"], ["rice", 1, "cup", "Pasta and Rice"], ["tomato sauce", 0.5, "can", "Canned and Jarred"]]),
    steps: ["Rinse 1 cup rice and add it to a pot with 2 cups water and 1/2 tsp salt. Bring to a boil on high, stir once, cover, and turn to low. Simmer 18 minutes, then rest covered off the heat for 5 minutes and fluff.", "Slice 8 oz smoked sausage into coins and dice 1 bell pepper and 1 onion.", "Heat 1 tbsp oil in a large skillet on medium-high. Brown the sausage 4–5 minutes, then add the pepper and onion and cook 5 minutes until soft.", "Season with 2 tsp Cajun seasoning (or 1 tsp paprika, 1/2 tsp garlic powder, 1/2 tsp oregano and 1/4 tsp cayenne; all optional) and 1/4 tsp salt. Add 1/2 can tomato sauce and 1/4 cup water.", "Add 3/4 lb peeled shrimp, cover, and cook 3–4 minutes on medium, stirring once, until pink and opaque.", "Serve over the rice."],
  },
  {
    ...base, id: 900073, nutrition: { calories: 260, protein: 24, carbs: 24, fat: 7 }, title: "Homemade Chicken Noodle Soup", readyInMinutes: 40, servings: 6, pricePerServing: 150,
    dishTypes: ["soup", "lunch", "dinner"], diets: ["dairy free"],
    ingredients: ing([["chicken breast", 1, "lb", "Meat"], ["carrots", 3, "", "Produce"], ["celery", 3, "stalks", "Produce"], ["onion", 1, "", "Produce"], ["pasta", 1.5, "cups", "Pasta and Rice"], ["chicken broth", 8, "cups", "Canned and Jarred"]]),
    steps: ["Dice 1 onion, 3 carrots and 3 celery stalks.", "Heat 2 tbsp oil or butter in a large pot on medium. Cook the vegetables 7–8 minutes until soft. Add 2 minced garlic cloves (optional) for the last minute.", "Add 8 cups chicken broth, 1 tsp dried thyme and 1 bay leaf (both optional), 1 tsp salt and 1/2 tsp pepper. Add 1 lb whole chicken breasts.", "Bring to a boil on high, then turn to low, cover, and simmer 15–18 minutes until the chicken is 165°F inside.", "Take out the chicken and shred it with 2 forks. Bring the soup back to a boil on medium-high, add 1.5 cups egg noodles, and cook 6–8 minutes until tender.", "Return the chicken, remove the bay leaf, and taste for salt. Optional: a squeeze of lemon and parsley."],
  },
  {
    ...base, id: 900074, nutrition: { calories: 480, protein: 13, carbs: 70, fat: 15 }, title: "Creamy Mushroom Risotto", readyInMinutes: 40, servings: 3, pricePerServing: 200,
    dishTypes: ["main course", "dinner"], diets: ["vegetarian", "gluten free"],
    ingredients: ing([["rice", 1, "cup", "Pasta and Rice"], ["mushrooms", 8, "oz", "Produce"], ["onion", 1, "", "Produce"], ["parmesan", 0.5, "cup", "Cheese"], ["chicken broth", 4, "cups", "Canned and Jarred"], ["butter", 2, "tbsp", "Milk, Eggs, Other Dairy"]]),
    steps: ["Warm 4 cups broth (vegetable broth keeps it vegetarian) in a small pot on low.", "Melt 1 tbsp butter with 1 tbsp oil in a wide pot on medium-high. Cook 8 oz sliced mushrooms 6–7 minutes until browned, season with a pinch of salt, and move to a bowl.", "Turn to medium. Cook 1 finely diced onion 4–5 minutes until soft. Add 1 cup arborio rice (short-grain rice works) and stir 2 minutes until the edges look clear.", "Add 1/4 cup white wine or broth and stir until absorbed. Add warm broth 1/2 cup at a time, stirring often and waiting until each addition is mostly absorbed, for 18–22 minutes.", "The rice is done when creamy and tender with a slight bite. Turn off the heat and stir in the mushrooms, 1 tbsp butter, 1/2 cup parmesan and 1/4 tsp pepper. Taste for salt and serve right away."],
  },
  {
    ...base, id: 900075, nutrition: { calories: 380, protein: 15, carbs: 56, fat: 11 }, title: "Black Bean Burgers", readyInMinutes: 30, servings: 4, pricePerServing: 130,
    dishTypes: ["main course", "lunch", "dinner"], diets: ["vegetarian"],
    ingredients: ing([["black beans", 2, "cans", "Canned and Jarred"], ["breadcrumbs", 0.75, "cup", "Baking"], ["eggs", 1, "", "Milk, Eggs, Other Dairy"], ["hamburger buns", 4, "", "Bakery/Bread"], ["onion", 0.5, "", "Produce"]]),
    steps: ["Heat the oven to 325°F. Drain and rinse 2 cans black beans, spread on a sheet pan, and bake 15 minutes to dry them out (this keeps the burgers from being mushy).", "Finely dice 1/2 onion and cook in 1 tsp oil on medium 4 minutes until soft.", "Mash the beans in a bowl, leaving some chunks. Mix in the onion, 1 egg, 3/4 cup breadcrumbs, 1 tsp cumin, 1 tsp chili powder, 1/2 tsp garlic powder (all optional) and 1/2 tsp salt.", "Shape into 4 patties about 3/4 inch thick. Chill 10 minutes if they feel soft.", "Heat 1 tbsp oil in a skillet on medium. Cook 4–5 minutes per side until crisp and heated through (160°F, since there's egg).", "Air fryer option: 375°F for 10–12 minutes, flipping halfway. Serve on toasted buns with your toppings."],
  },
  {
    ...base, id: 900076, nutrition: { calories: 310, protein: 9, carbs: 58, fat: 6 }, title: "Apple Cinnamon Oatmeal", readyInMinutes: 10, servings: 2, pricePerServing: 70,
    dishTypes: ["breakfast"], diets: ["vegetarian"],
    ingredients: ing([["oats", 1, "cup", "Cereal"], ["apples", 1, "", "Produce"], ["milk", 1, "cup", "Milk, Eggs, Other Dairy"], ["honey", 1, "tbsp", "Nut butters, Jams, and Honey"]]),
    steps: ["Dice 1 apple (no need to peel).", "Add 1 cup oats, 1 cup milk, 1 cup water, the apple, 1/2 tsp cinnamon (optional) and a pinch of salt to a pot.", "Bring to a gentle boil on medium-high, then turn to medium-low and cook 5 minutes, stirring often, until creamy and the apple is soft.", "Turn off the heat and let it sit 1 minute to thicken.", "Top with 1 tbsp honey. Optional: chopped nuts, peanut butter or a splash of milk."],
  },
  {
    ...base, id: 900077, nutrition: { calories: 520, protein: 38, carbs: 34, fat: 26 }, title: "Chicken Caesar Wraps", readyInMinutes: 20, servings: 2, pricePerServing: 240,
    dishTypes: ["lunch", "main course"], diets: [],
    ingredients: ing([["chicken breast", 0.75, "lb", "Meat"], ["flour tortillas", 2, "", "Bakery/Bread"], ["lettuce", 3, "cups", "Produce"], ["parmesan", 0.25, "cup", "Cheese"], ["caesar dressing", 3, "tbsp", "Condiments"]]),
    steps: ["Season 3/4 lb chicken breast with 1/4 tsp salt, 1/4 tsp pepper and 1/2 tsp garlic powder (optional).", "Cook in 1 tsp oil in a skillet on medium-high, 5–6 minutes per side, until 165°F inside. Air fryer option: 380°F for 16–18 minutes, flipping halfway. Rest 5 minutes and slice.", "Chop 3 cups romaine lettuce and toss with 3 tbsp Caesar dressing and 1/4 cup parmesan.", "Warm 2 large tortillas 20 seconds per side so they fold without cracking.", "Fill with salad and chicken, fold in the sides, roll tightly and cut in half."],
  },
  {
    ...base, id: 900078, nutrition: { calories: 240, protein: 11, carbs: 16, fat: 15 }, title: "Zucchini Parmesan Fritters", readyInMinutes: 25, servings: 3, pricePerServing: 110,
    dishTypes: ["side dish", "lunch", "snack"], diets: ["vegetarian"],
    ingredients: ing([["zucchini", 2, "", "Produce"], ["eggs", 1, "", "Milk, Eggs, Other Dairy"], ["flour", 0.33, "cup", "Baking"], ["parmesan", 0.33, "cup", "Cheese"], ["garlic", 1, "clove", "Produce"]]),
    steps: ["Grate 2 zucchini, toss with 1/2 tsp salt in a colander, and let sit 10 minutes.", "Squeeze the zucchini hard in a clean towel until almost no liquid comes out. This is the key to crisp fritters.", "Mix the zucchini with 1 egg, 1/3 cup flour, 1/3 cup parmesan, 1 minced garlic clove and 1/4 tsp pepper.", "Heat 2 tbsp oil in a skillet on medium-high. Drop 2-tbsp scoops, flatten to 1/2 inch, and cook 3 minutes per side until golden.", "Air fryer option: spray with oil and cook at 375°F for 8–10 minutes, flipping halfway.", "Drain on a paper towel. Optional: serve with Greek yogurt or sour cream."],
  },
  {
    ...base, id: 900079, nutrition: { calories: 560, protein: 22, carbs: 58, fat: 26 }, title: "Stovetop Mac and Cheese", readyInMinutes: 25, servings: 4, pricePerServing: 120,
    dishTypes: ["main course", "dinner", "side dish"], diets: ["vegetarian"],
    ingredients: ing([["pasta", 8, "oz", "Pasta and Rice"], ["cheddar cheese", 2, "cups", "Cheese"], ["milk", 2, "cups", "Milk, Eggs, Other Dairy"], ["butter", 2, "tbsp", "Milk, Eggs, Other Dairy"], ["flour", 2, "tbsp", "Baking"]]),
    steps: ["Bring a large pot of water to a boil on high and add 1 tbsp salt. Cook 8 oz elbow macaroni according to the package (usually 9–11 minutes). Save 1/2 cup pasta water, then drain.", "In the empty pot on medium, melt 2 tbsp butter. Whisk in 2 tbsp flour and cook 1 minute, whisking, until bubbly.", "Slowly pour in 2 cups milk, whisking constantly so there are no lumps. Cook 4–5 minutes, stirring, until it thickens enough to coat a spoon.", "Turn the heat to low. Add 2 cups shredded cheddar a handful at a time, stirring until melted. Season with 1/2 tsp salt, 1/4 tsp pepper and 1/2 tsp mustard powder or paprika (optional).", "Stir in the pasta and cook 1 minute. Add a splash of milk if it gets too thick."],
  },
  {
    ...base, id: 900080, nutrition: { calories: 520, protein: 20, carbs: 48, fat: 28 }, title: "Chilaquiles with Fried Eggs", readyInMinutes: 20, servings: 2, pricePerServing: 140,
    dishTypes: ["breakfast", "main course"], diets: ["vegetarian", "gluten free"],
    ingredients: ing([["corn tortillas", 6, "", "Bakery/Bread"], ["salsa", 1, "cup", "Ethnic Foods"], ["eggs", 2, "", "Milk, Eggs, Other Dairy"], ["cheddar cheese", 0.5, "cup", "Cheese"], ["onion", 0.25, "", "Produce"]]),
    steps: ["Cut 6 corn tortillas into 6 wedges each.", "Heat 1/4 inch of oil in a large skillet on medium-high. Fry the wedges in batches 2–3 minutes, turning, until crisp and golden. Drain on paper towels and sprinkle with salt. Shortcut: use 4 big handfuls of tortilla chips.", "Pour out most of the oil. Add 1 cup salsa and 1/4 cup water to the skillet and simmer on medium 2 minutes.", "Add the chips and toss 1 minute until coated but still a little crunchy. Turn off the heat and top with 1/2 cup cheese.", "In another pan on medium, fry 2 eggs 2–3 minutes until the whites are set.", "Serve the chilaquiles topped with the eggs and finely diced onion. Optional: sour cream, cilantro, avocado."],
  },
  {
    ...base, id: 900081, nutrition: { calories: 360, protein: 12, carbs: 60, fat: 9 }, title: "Moroccan Chickpea and Sweet Potato Stew", readyInMinutes: 40, servings: 4, pricePerServing: 140,
    dishTypes: ["main course", "soup", "dinner"], diets: ["vegan", "vegetarian", "gluten free", "dairy free"],
    ingredients: ing([["chickpeas", 1, "can", "Canned and Jarred"], ["sweet potatoes", 2, "", "Produce"], ["tomato sauce", 1, "can", "Canned and Jarred"], ["onion", 1, "", "Produce"], ["garlic", 3, "cloves", "Produce"], ["spinach", 2, "cups", "Produce"]]),
    steps: ["Peel 2 sweet potatoes and cut into 3/4-inch cubes. Dice 1 onion and mince 3 garlic cloves.", "Heat 2 tbsp oil in a large pot on medium. Cook the onion 5 minutes until soft, then add the garlic and 1 tsp cumin, 1 tsp paprika, 1/2 tsp cinnamon and 1/2 tsp turmeric (all optional). Stir 1 minute.", "Add the sweet potatoes, 1 can drained chickpeas, 1 can tomato sauce, 2 cups water or broth and 1 tsp salt. Bring to a boil on high.", "Turn to low, cover, and simmer 20–25 minutes until the sweet potatoes are tender when pierced.", "Stir in 2 cups spinach until wilted. Optional: a squeeze of lemon and a handful of raisins. Serve with rice, couscous or bread."],
  },
  {
    ...base, id: 900082, nutrition: { calories: 480, protein: 26, carbs: 46, fat: 20 }, title: "Cuban Picadillo", readyInMinutes: 35, servings: 4, pricePerServing: 220,
    dishTypes: ["main course", "dinner"], diets: ["gluten free", "dairy free"],
    ingredients: ing([["ground beef", 1, "lb", "Meat"], ["potatoes", 2, "", "Produce"], ["tomato sauce", 1, "can", "Canned and Jarred"], ["onion", 1, "", "Produce"], ["bell pepper", 1, "", "Produce"], ["olives", 0.33, "cup", "Canned and Jarred"], ["rice", 1, "cup", "Pasta and Rice"]]),
    steps: ["Rinse 1 cup rice and add it to a pot with 2 cups water and 1/2 tsp salt. Bring to a boil on high, stir once, cover, and turn to low. Simmer 18 minutes, then rest covered off the heat for 5 minutes and fluff.", "Dice 2 potatoes into 1/2-inch cubes. Cook in 1 tbsp oil in a covered skillet on medium 8–10 minutes, stirring occasionally, until almost tender. Move to a plate.", "In the same skillet on medium-high, cook 1 diced onion and 1 diced bell pepper 4 minutes. Add 1 lb ground beef and cook 6–8 minutes, breaking it up, until browned (160°F). Drain the fat.", "Add 2 minced garlic cloves (optional), 1 tsp cumin and 1 tsp oregano (both optional), 3/4 tsp salt and 1/4 tsp pepper. Stir 1 minute.", "Add 1 can tomato sauce, 1/3 cup sliced green olives, 1/4 cup raisins (optional), the potatoes and 1/4 cup water.", "Simmer on low 10 minutes, stirring, until thick and the potatoes are tender. Serve over the rice."],
  },
  {
    ...base, id: 900083, nutrition: { calories: 580, protein: 30, carbs: 64, fat: 22 }, title: "Bibimbap Rice Bowls", readyInMinutes: 40, servings: 3, pricePerServing: 240,
    dishTypes: ["main course", "dinner"], diets: ["dairy free"],
    ingredients: ing([["rice", 1, "cup", "Pasta and Rice"], ["ground beef", 0.5, "lb", "Meat"], ["spinach", 3, "cups", "Produce"], ["carrots", 2, "", "Produce"], ["eggs", 3, "", "Milk, Eggs, Other Dairy"], ["soy sauce", 3, "tbsp", "Ethnic Foods"]]),
    steps: ["Rinse 1 cup rice and add it to a pot with 2 cups water and 1/2 tsp salt. Bring to a boil on high, stir once, cover, and turn to low. Simmer 18 minutes, then rest covered off the heat for 5 minutes and fluff.", "Cook 1/2 lb ground beef in a skillet on medium-high 5–6 minutes until browned (160°F). Add 2 tbsp soy sauce, 1 tsp sugar and 1 minced garlic clove (both optional) and cook 1 minute. Move to a bowl.", "Cut 2 carrots into thin matchsticks. Cook in 1 tsp oil on medium 3 minutes until crisp-tender, season with a pinch of salt, and set aside.", "Wilt 3 cups spinach in the pan 1–2 minutes, then toss with 1 tbsp soy sauce and 1 tsp sesame oil (optional).", "Fry 3 eggs sunny-side up on medium 2–3 minutes until the whites are set.", "Build bowls: rice, then beef, carrots and spinach in sections, topped with an egg. Optional: gochujang or sriracha. Mix everything together before eating."],
  },
  {
    ...base, id: 900084, nutrition: { calories: 450, protein: 34, carbs: 50, fat: 12 }, title: "Thai Basil Chicken", readyInMinutes: 20, servings: 3, pricePerServing: 230,
    dishTypes: ["main course", "dinner"], diets: ["dairy free"],
    ingredients: ing([["chicken breast", 1, "lb", "Meat"], ["basil", 1, "cup", "Produce"], ["soy sauce", 2, "tbsp", "Ethnic Foods"], ["garlic", 4, "cloves", "Produce"], ["rice", 1, "cup", "Pasta and Rice"], ["bell pepper", 1, "", "Produce"]]),
    steps: ["Rinse 1 cup rice and add it to a pot with 2 cups water and 1/2 tsp salt. Bring to a boil on high, stir once, cover, and turn to low. Simmer 18 minutes, then rest covered off the heat for 5 minutes and fluff.", "Finely chop 1 lb chicken breast (or use ground chicken). Mince 4 garlic cloves and slice 1 bell pepper and 1–2 chilies (optional).", "Mix the sauce: 2 tbsp soy sauce, 1 tbsp oyster sauce (optional), 1 tsp sugar and 2 tbsp water.", "Heat 1 tbsp oil in a wok or skillet on high. Stir-fry the garlic and chilies 20 seconds.", "Add the chicken and cook 4–5 minutes, breaking it up, until no pink remains (165°F). Add the bell pepper and cook 1 minute.", "Pour in the sauce and toss 1 minute. Turn off the heat and stir in 1 cup basil leaves until wilted.", "Serve over rice. Optional: a fried egg on top, Thai-style."],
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

/** Steps for a recipe; built-in recipes saved earlier get the latest, more detailed steps. */
export function stepsOf(r: Pick<Recipe, "id" | "steps" | "sample">) {
  return (r.sample && SAMPLE_RECIPES.find((x) => x.id === r.id)?.steps) || r.steps;
}
