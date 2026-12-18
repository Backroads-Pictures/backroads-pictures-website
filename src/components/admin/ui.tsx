import Link from "next/link";

/*
 * Dashboard building blocks. One look throughout: flour page, quiet cards,
 * Garamond titles, Inter for everything you read, green as the only data
 * colour (honey marks the one thing worth noticing).
 */

export const ink = "text-brand-green";
export const muted = "text-brand-text-muted";

export function PageTitle({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: React.ReactNode }) {
  return (
    <header className="mb-10">
      {eyebrow && (
        <p className="mb-3 text-[11px] uppercase tracking-[0.18em] text-brand-text-muted font-[family-name:var(--font-mono)]">
          {eyebrow}
        </p>
      )}
      <h1 className="text-4xl md:text-5xl leading-[1.05] text-brand-green font-[family-name:var(--font-garamond)]">
        {title}
      </h1>
      {children && <div className="mt-3 text-[15px] text-brand-text-muted">{children}</div>}
    </header>
  );
}

export function Card({ title, note, children, className = "" }: { title?: string; note?: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={`rounded-2xl bg-brand-white/60 ring-1 ring-brand-green/[0.07] p-6 md:p-7 ${className}`}>
      {title && (
        <div className="mb-5">
          <h2 className="text-[15px] font-semibold text-brand-green">{title}</h2>
          {note && <p className="mt-1 text-[13px] text-brand-text-muted">{note}</p>}
        </div>
      )}
      {children}
    </section>
  );
}

/** A headline number. `delta` is the change against the previous period (0.12 = +12%). */
export function Stat({ label, value, delta, sub }: { label: string; value: string; delta?: number | null; sub?: string }) {
  return (
    <div className="rounded-2xl bg-brand-white/60 ring-1 ring-brand-green/[0.07] px-6 py-5">
      <p className="text-[13px] text-brand-text-muted">{label}</p>
      <p className="mt-1 text-[34px] leading-tight font-semibold tracking-tight text-brand-green tabular-nums">{value}</p>
      {delta !== undefined && delta !== null && <Delta value={delta} />}
      {sub && <p className="mt-1 text-[13px] text-brand-text-muted">{sub}</p>}
    </div>
  );
}

function Delta({ value }: { value: number }) {
  const flat = Math.abs(value) < 0.005;
  const up = value > 0;
  const text = flat ? "No change" : `${up ? "▲" : "▼"} ${Math.round(Math.abs(value) * 100)}% vs. previous`;
  const colour = flat ? "text-brand-text-muted" : up ? "text-brand-green-light" : "text-[#bc6c25]";
  return <p className={`mt-1 text-[13px] font-medium ${colour}`}>{text}</p>;
}

export type BarRow = {
  key: string;
  label: string;
  value: number;
  display: string;
  href?: string;
  highlight?: boolean;
  faded?: boolean;
  title?: string;
};

/** Horizontal bars: name, bar, number. Scaled to `max` (default: the largest row). */
export function BarList({ rows, max, empty = "Nothing yet." }: { rows: BarRow[]; max?: number; empty?: string }) {
  if (rows.length === 0) return <p className="text-[14px] text-brand-text-muted">{empty}</p>;
  const top = max ?? Math.max(...rows.map((r) => r.value), 1);
  return (
    <ul className="space-y-1">
      {rows.map((r) => {
        const width = top > 0 ? Math.max(r.value > 0 ? 1.5 : 0, (r.value / top) * 100) : 0;
        const inner = (
          <div
            className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1.5 rounded-lg px-2 py-[7px] hover:bg-brand-green/[0.04] md:grid-cols-[minmax(0,14rem)_1fr_auto]"
            title={r.title ?? `${r.label}: ${r.display}`}
          >
            <span className={`col-start-1 row-start-1 truncate text-[14px] ${r.faded ? "text-brand-text-muted" : "text-brand-green"}`}>
              {r.label}
            </span>
            {/* Phones: the bar runs full width under its name; wider screens: between name and number */}
            <span className="relative col-span-2 col-start-1 row-start-2 h-[10px] rounded-[4px] bg-brand-green/[0.06] md:col-span-1 md:col-start-2 md:row-start-1 md:h-[18px]">
              <span
                className={`absolute inset-y-0 left-0 rounded-[4px] ${r.highlight ? "bg-[#dda15e]" : "bg-brand-green"} ${r.faded ? "opacity-30" : ""}`}
                style={{ width: `${width}%` }}
              />
            </span>
            <span className="col-start-2 row-start-1 min-w-[3.5rem] text-right text-[14px] font-medium tabular-nums text-brand-green md:col-start-3">
              {r.display}
            </span>
          </div>
        );
        return (
          <li key={r.key}>
            {r.href ? (
              <Link href={r.href} className="block">
                {inner}
              </Link>
            ) : (
              inner
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function Pill({ children, tone = "quiet" }: { children: React.ReactNode; tone?: "quiet" | "good" | "new" }) {
  const styles = {
    quiet: "bg-brand-green/[0.06] text-brand-text-muted",
    good: "bg-brand-green text-brand-bg",
    new: "bg-[#dda15e]/30 text-brand-green",
  }[tone];
  return <span className={`inline-flex items-center rounded-full px-2.5 py-[3px] text-[12px] font-medium ${styles}`}>{children}</span>;
}

export function Notice({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-8 rounded-2xl border border-[#dda15e]/50 bg-[#dda15e]/10 px-6 py-5">
      <p className="text-[15px] font-semibold text-brand-green">{title}</p>
      <div className="mt-1 text-[14px] text-brand-green/80">{children}</div>
    </div>
  );
}
