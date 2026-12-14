"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { useRequireSession } from "./AuthProvider";

const TABS = [
  { href: "/", label: "Pantry", icon: "M4 3h16v18H4zM4 10h16M8 6v1M8 13v3" },
  { href: "/recipes", label: "Recipes", icon: "M5 11h14a7 7 0 0 1-14 0zM9 4c0 1.5 1 1.5 1 3M13 4c0 1.5 1 1.5 1 3" },
  { href: "/plan", label: "Plan", icon: "M4 5h16v15H4zM4 9h16M8 3v4M16 3v4M8 13h3M8 16h6" },
  { href: "/list", label: "List", icon: "M9 6h11M9 12h11M9 18h11M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2" },
];

/**
 * Page frame used by every signed-in screen: a header with the page title,
 * the page content, the "Made for MIS325" footer, and the bottom tab bar.
 */
export default function Shell({
  title,
  intro,
  action,
  children,
}: {
  title: string;
  intro?: React.ReactNode;
  action?: React.ReactNode;
  children: (userId: string) => React.ReactNode;
}) {
  const { session, ready } = useRequireSession();
  const path = usePathname();

  return (
    <div className="app">
      <header className="top">
        <div className="brandrow">
          <Link href="/" className="brand" aria-label="FridgeFirst home">
            <span className="brand-mark" aria-hidden="true" />
            FridgeFirst
          </Link>
          {ready && (
            <div className="toplinks">
              <Link href="/settings" className="link-btn" aria-current={path === "/settings" ? "page" : undefined}>
                Settings
              </Link>
              <button className="link-btn" onClick={() => supabase.auth.signOut()}>
                Log out
              </button>
            </div>
          )}
        </div>
        <div className="titlerow">
          <h1>{title}</h1>
          {action}
        </div>
        {intro && <p className="intro">{intro}</p>}
      </header>

      <main className="content">{ready && session ? children(session.user.id) : <p className="muted pad">Loading…</p>}</main>

      <footer className="foot">Made for MIS325</footer>

      <nav className="tabbar" aria-label="Main">
        {TABS.map((t) => {
          const active = t.href === "/" ? path === "/" : path.startsWith(t.href);
          return (
            <Link key={t.href} href={t.href} className="tab" aria-current={active ? "page" : undefined}>
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                <path d={t.icon} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {t.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
