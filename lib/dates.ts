// Date helpers. Dates are stored as "YYYY-MM-DD" strings and read in the user's local time zone.

export function toISODate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function parseISODate(s: string): Date {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function today(): Date {
  const d = new Date();
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

export function addDays(d: Date, n: number): Date {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
}

/** Whole days from today until the date: 0 = today, negative = already past. */
export function daysUntil(iso: string | null): number | null {
  if (!iso) return null;
  return Math.round((parseISODate(iso).getTime() - today().getTime()) / 86_400_000);
}

/** Monday of the week that contains `d`. */
export function startOfWeek(d: Date): Date {
  const offset = (d.getDay() + 6) % 7; // Monday = 0
  return addDays(d, -offset);
}

export const weekdayShort = (d: Date) => d.toLocaleDateString("en-US", { weekday: "short" });
export const monthDay = (d: Date) => d.toLocaleDateString("en-US", { month: "short", day: "numeric" });

/** "Expired 2 days ago", "Expires today", "3 days left" … */
export function freshnessText(days: number | null): string {
  if (days === null) return "No date";
  if (days < -1) return `Expired ${-days} days ago`;
  if (days === -1) return "Expired yesterday";
  if (days === 0) return "Expires today";
  if (days === 1) return "1 day left";
  return `${days} days left`;
}

/** Freshness band used for color: red, yellow, green or none. */
export function freshnessBand(days: number | null): "gone" | "soon" | "week" | "later" | "none" {
  if (days === null) return "none";
  if (days < 0) return "gone";
  if (days <= 2) return "soon";
  if (days <= 5) return "week";
  return "later";
}

export const money = (cents: number) =>
  (cents / 100).toLocaleString("en-US", { style: "currency", currency: "USD" });
