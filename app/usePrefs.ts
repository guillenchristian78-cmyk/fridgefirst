"use client";

import { supabase } from "@/lib/supabase";
import { ALLERGEN_KEYS } from "@/lib/allergens";
import { useAuth } from "./AuthProvider";

/** The user's settings. Stored in their Supabase account (user metadata), so they follow them to any device. */
export type Prefs = {
  /** Allergen keys from lib/allergens.ts. */
  allergens: string[];
  /** Leave recipes with those allergens out of search results. */
  hideAllergens: boolean;
  calorieGoal: number | null;
  proteinGoal: number | null;
  carbsGoal: number | null;
  fatGoal: number | null;
};

export const DEFAULT_PREFS: Prefs = { allergens: [], hideAllergens: true, calorieGoal: null, proteinGoal: null, carbsGoal: null, fatGoal: null };

const num = (v: unknown) => (typeof v === "number" && v > 0 ? Math.round(v) : null);

export function usePrefs() {
  const { session } = useAuth();
  const raw = (session?.user.user_metadata?.prefs ?? {}) as Partial<Prefs>;
  const prefs: Prefs = {
    allergens: Array.isArray(raw.allergens) ? raw.allergens.filter((k) => ALLERGEN_KEYS.has(k)) : [],
    hideAllergens: raw.hideAllergens !== false,
    calorieGoal: num(raw.calorieGoal),
    proteinGoal: num(raw.proteinGoal),
    carbsGoal: num(raw.carbsGoal),
    fatGoal: num(raw.fatGoal),
  };

  /** Saves the settings. The session updates itself afterwards, so every page sees the new values. */
  const save = async (next: Prefs) => {
    const { error } = await supabase.auth.updateUser({ data: { prefs: next } });
    return error?.message ?? null;
  };

  return { prefs, save };
}
