"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase, supabaseConfigured } from "@/lib/supabase";
import { useAuth } from "../AuthProvider";

type Mode = "signin" | "signup";

export default function LoginPage() {
  const { session, loading } = useAuth();
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Already signed in? Go straight to the pantry.
  useEffect(() => {
    if (!loading && session) router.replace("/");
  }, [loading, session, router]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    if (mode === "signin") {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) setError(error.message === "Invalid login credentials" ? "That email and password don't match an account." : error.message);
    } else {
      const { data, error } = await supabase.auth.signUp({ email, password });
      if (error) setError(error.message);
      else if (!data.session) setError("Account created. Check your email to confirm it, then log in.");
    }
    setBusy(false);
  };

  const switchTo = (m: Mode) => {
    setMode(m);
    setError(null);
  };

  return (
    <main className="login">
      <div className="brand">
        <span className="brand-mark" aria-hidden="true" />
        FridgeFirst
      </div>
      <h1>Cook what you have before it goes bad.</h1>
      <p className="lede">Track your fridge, get recipes that use the food expiring first, and shop only for what you&apos;re missing.</p>

      <section className="panel">
        {!supabaseConfigured && (
          <p className="notice error" style={{ marginBottom: 14 }}>
            The database isn&apos;t connected. Add the Supabase URL and anon key to <code>.env.local</code> and restart the app.
          </p>
        )}
        <div className="seg" role="group" aria-label="Log in or create an account">
          <button type="button" aria-pressed={mode === "signin"} onClick={() => switchTo("signin")}>
            Log in
          </button>
          <button type="button" aria-pressed={mode === "signup"} onClick={() => switchTo("signup")}>
            Create account
          </button>
        </div>
        <form onSubmit={submit} className="stack">
          <div>
            <label htmlFor="email">Email</label>
            <input id="email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div>
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              autoComplete={mode === "signin" ? "current-password" : "new-password"}
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {mode === "signup" && <p className="muted small" style={{ marginTop: 4 }}>At least 6 characters.</p>}
          </div>
          {error && (
            <p className="notice error" role="alert">
              {error}
            </p>
          )}
          <button className="btn primary block" type="submit" disabled={busy || !supabaseConfigured}>
            {busy ? "Please wait…" : mode === "signin" ? "Log in" : "Create account"}
          </button>
        </form>
      </section>

      <ol className="how">
        <li><b>1</b>Add what&apos;s in your fridge and when it expires.</li>
        <li><b>2</b>Get recipes ranked by what expires first and what costs least.</li>
        <li><b>3</b>Plan your week, then shop with a list of only what you&apos;re missing.</li>
      </ol>

      <footer className="foot" style={{ marginTop: "auto" }}>Made for MIS325</footer>
    </main>
  );
}
