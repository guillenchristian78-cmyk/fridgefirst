import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

/** False until .env.local has the Supabase project URL and anon (public) key. */
export const supabaseConfigured = Boolean(url && anonKey);

// The anon key is meant to be public; Row Level Security protects each user's rows.
export const supabase = createClient(url || "http://localhost:54321", anonKey || "missing-anon-key");
