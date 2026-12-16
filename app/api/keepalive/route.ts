/**
 * Keeps the free Supabase project from pausing after 7 quiet days.
 * Vercel Cron calls this once a day (see vercel.json). It runs one tiny read on
 * the database; row-level security means it sees no user data.
 */
import { connection } from "next/server";

export async function GET() {
  await connection(); // run on every request, never cached at build time
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) return Response.json({ ok: false, error: "Supabase is not configured." }, { status: 500 });

  const res = await fetch(`${url}/rest/v1/ff_pantry_items?select=id&limit=1`, {
    headers: { apikey: anonKey, Authorization: `Bearer ${anonKey}` },
    cache: "no-store",
  });
  return Response.json({ ok: res.ok, status: res.status, at: new Date().toISOString() }, { status: res.ok ? 200 : 502 });
}
