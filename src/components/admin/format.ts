/* Number, time and date wording for the dashboard. Dates read in New York time. */

const TZ = "America/New_York";

export function duration(ms: number): string {
  const s = Math.round(ms / 1000);
  if (s < 1) return "0s";
  if (s < 60) return `${s}s`;
  const m = Math.floor(s / 60);
  if (m < 60) return s % 60 ? `${m}m ${s % 60}s` : `${m}m`;
  const h = Math.floor(m / 60);
  return m % 60 ? `${h}h ${m % 60}m` : `${h}h`;
}

export function count(n: number): string {
  if (n >= 10_000) return `${(n / 1000).toFixed(n >= 100_000 ? 0 : 1).replace(/\.0$/, "")}K`;
  return n.toLocaleString("en-US");
}

export function percent(share: number): string {
  return `${Math.round(share * 100)}%`;
}

function dayKey(d: Date): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
}

/** "Today, 3:42 PM" · "Yesterday, 9:05 AM" · "Dec 12, 4:10 PM" · "Dec 12, 2025" */
export function when(d: Date | null, withTime = true): string {
  if (!d) return "—";
  const now = new Date();
  const time = new Intl.DateTimeFormat("en-US", { timeZone: TZ, hour: "numeric", minute: "2-digit" }).format(d);
  const today = dayKey(now);
  const yesterday = dayKey(new Date(now.getTime() - 86_400_000));
  const key = dayKey(d);
  let day: string;
  if (key === today) day = "Today";
  else if (key === yesterday) day = "Yesterday";
  else
    day = new Intl.DateTimeFormat("en-US", {
      timeZone: TZ,
      month: "short",
      day: "numeric",
      ...(key.slice(0, 4) !== today.slice(0, 4) ? { year: "numeric" } : {}),
    }).format(d);
  return withTime ? `${day}, ${time}` : day;
}

/** "Dec 18" from "2026-12-18" */
export function shortDay(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" }).format(
    new Date(Date.UTC(y, m - 1, d)),
  );
}

/** Change against the previous period, or null when there's nothing to compare */
export function change(now: number, before: number): number | null {
  if (!before) return null;
  return (now - before) / before;
}
