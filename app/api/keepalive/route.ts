/**
 * Keeps the free Supabase project from pausing after 7 quiet days.
 * Vercel Cron calls this once a day (see vercel.json). It sends one tiny query to
 * the database; row-level security means it sees no user data.
 */
import { connection } from "next/server";

export async function GET() {
  await connection(); // run on every request, never cached at build time
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) return Response.json({ ok: false, error: "Supabase is not configured." }, { status: 500 });

  const res = await fetch(`${url}/rest/v1/ff_pantry_items?select=id&limit=1`, {
    headers: { apikey: anonKey },
    cache: "no-store",
  });
  // Logged-out requests are refused by row-level security (401), but Postgres still answered,
  // which is the activity Supabase looks for. Only a 5xx means the database didn't respond.
  const reached = res.status < 500;
  return Response.json({ ok: reached, status: res.status, at: new Date().toISOString() }, { status: reached ? 200 : 502 });
}
