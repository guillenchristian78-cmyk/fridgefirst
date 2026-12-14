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
