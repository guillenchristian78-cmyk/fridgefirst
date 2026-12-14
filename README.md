# FridgeFirst

Cook what you have before it goes bad. FridgeFirst is a mobile-style web app for students on a budget:

- **Pantry**: add what's in your fridge with its expiration date. Items are sorted by how many days they have left, so food about to go bad is at the top.
- **Recipes**: "What can I cook?" finds recipes for your pantry and ranks them by how many of your items they use, how soon those items expire, how few things you'd need to buy, and cost per serving. Save favorites.
- **Meal plan**: add recipes to the next 7 days, change servings, and see the estimated cost. Food that expires soon and isn't in any planned meal gets flagged.
- **Nutrition tracking**: every recipe shows calories, protein, carbs and fat per serving. Mark planned meals as eaten and the Today panel tracks them against your daily goals; each day shows its total.
- **Allergy warnings**: pick your allergens in Settings (dairy, eggs, gluten, peanuts, tree nuts, soy, fish, shellfish, sesame). Recipe search leaves those recipes out, and any recipe or planned meal that contains them is flagged with the ingredients that triggered it.
- **Grocery list**: built from your plan, scaled to your servings, minus what's already in your pantry, grouped by store aisle. Checked items can go straight into the pantry.

Made for MIS325.

## Tech

- [Next.js](https://nextjs.org) (App Router) on [Vercel](https://vercel.com)
- [Supabase](https://supabase.com) for login and the database (Row Level Security keeps each user's data private)
- [Spoonacular Food API](https://spoonacular.com/food-api) for recipes, ingredients and prices, called from a server route so the key never reaches the browser. If no key is set or the free daily limit is used up, the app falls back to 14 built-in budget recipes.

## Run it locally

1. `npm install`
2. Create the tables: in Supabase open **SQL Editor → New query**, paste [`supabase/schema.sql`](supabase/schema.sql) and press **Run**.
3. In Supabase, **Authentication → Sign In / Providers → Email**: turn off **Confirm email** so new accounts can log in right away.
4. `cp .env.local.example .env.local` and fill in the Supabase URL, the Supabase anon key, and a free Spoonacular key.
5. `npm run dev` and open http://localhost:3000

## Deploy

Import the repository in Vercel and add the same three environment variables under **Settings → Environment Variables**, then redeploy.

## Project layout

| Path | What it does |
| --- | --- |
| `app/page.tsx` | Pantry |
| `app/recipes/page.tsx` | Recipe search, results and saved recipes |
| `app/plan/page.tsx` | 7-day meal plan |
| `app/list/page.tsx` | Grocery list |
| `app/api/recipes/route.ts` | Server route that calls Spoonacular (or the built-in recipes) and ranks the results |
| `lib/rank.ts` | The ranking formula |
| `app/settings/page.tsx` | Allergies and daily nutrition goals (saved to the user's Supabase account) |
| `lib/allergens.ts` | Allergen list and ingredient checks |
| `lib/ingredients.ts` | Ingredient name matching ("chicken" matches "chicken breast") |
| `supabase/schema.sql` | Database tables and security rules |
