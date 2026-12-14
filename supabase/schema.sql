-- FridgeFirst database tables.
-- Run this once in Supabase: Dashboard → SQL Editor → New query → paste → Run.
-- Every table has Row Level Security, so each signed-in user can only
-- see and change their own rows. Signed-out visitors get no access.

-- 1. Pantry: what the user has and when it expires.
create table if not exists public.ff_pantry_items (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null default auth.uid() references auth.users (id) on delete cascade,
  created_at  timestamptz not null default now(),
  name        text not null check (length(trim(name)) > 0),
  quantity    numeric check (quantity is null or quantity > 0),
  unit        text not null default '',
  expires_on  date
);
create index if not exists ff_pantry_user_idx on public.ff_pantry_items (user_id, expires_on);

-- 2. Saved recipes (favorites). The recipe details are stored as JSON so
--    the app does not need to call the recipe API again.
create table if not exists public.ff_saved_recipes (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null default auth.uid() references auth.users (id) on delete cascade,
  created_at  timestamptz not null default now(),
  recipe_id   bigint not null,
  recipe      jsonb not null,
  unique (user_id, recipe_id)
);

-- 3. Meal plan: one row per planned meal.
create table if not exists public.ff_meal_plan (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null default auth.uid() references auth.users (id) on delete cascade,
  created_at  timestamptz not null default now(),
  day         date not null,
  slot        text not null check (slot in ('breakfast', 'lunch', 'dinner')),
  servings    integer not null default 2 check (servings between 1 and 12),
  eaten       boolean not null default false,
  recipe      jsonb not null
);
-- Added later: lets the user mark a planned meal as eaten (calorie tracking).
alter table public.ff_meal_plan add column if not exists eaten boolean not null default false;
create index if not exists ff_meal_plan_user_day_idx on public.ff_meal_plan (user_id, day);

-- 4. Grocery list.
create table if not exists public.ff_grocery_items (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null default auth.uid() references auth.users (id) on delete cascade,
  created_at  timestamptz not null default now(),
  name        text not null check (length(trim(name)) > 0),
  amount      text not null default '',
  aisle       text not null default 'Other',
  checked     boolean not null default false,
  from_plan   boolean not null default false
);
create index if not exists ff_grocery_user_idx on public.ff_grocery_items (user_id, aisle);

-- Row Level Security: the same four rules on every table.
do $$
declare t text;
begin
  foreach t in array array['ff_pantry_items', 'ff_saved_recipes', 'ff_meal_plan', 'ff_grocery_items'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('grant select, insert, update, delete on public.%I to authenticated', t);
    execute format('revoke all on public.%I from anon', t);

    execute format('drop policy if exists "Own rows: read" on public.%I', t);
    execute format('create policy "Own rows: read" on public.%I for select to authenticated using ((select auth.uid()) = user_id)', t);

    execute format('drop policy if exists "Own rows: add" on public.%I', t);
    execute format('create policy "Own rows: add" on public.%I for insert to authenticated with check ((select auth.uid()) = user_id)', t);

    execute format('drop policy if exists "Own rows: change" on public.%I', t);
    execute format('create policy "Own rows: change" on public.%I for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id)', t);

    execute format('drop policy if exists "Own rows: delete" on public.%I', t);
    execute format('create policy "Own rows: delete" on public.%I for delete to authenticated using ((select auth.uid()) = user_id)', t);
  end loop;
end $$;
