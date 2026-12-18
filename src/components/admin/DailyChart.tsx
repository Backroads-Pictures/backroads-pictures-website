"use client";

import { useState } from "react";
import { count, shortDay } from "./format";

/*
 * Visits per day as columns. Hover (or tap) a day for its numbers.
 * One series, so no legend: the card's title says what's plotted.
 */

type Day = { day: string; visits: number; views: number };

const H = 180; // plot height in px

function niceMax(n: number): number {
  if (n <= 4) return 4;
  const step = Math.pow(10, Math.floor(Math.log10(n)));
  for (const m of [1, 2, 2.5, 5, 10]) if (m * step >= n) return m * step;
  return 10 * step;
}

export default function DailyChart({ data }: { data: Day[] }) {
  const [active, setActive] = useState<number | null>(null);
  const top = niceMax(Math.max(...data.map((d) => d.visits), 0));
  const ticks = [0, top / 2, top];
  const shown = active ?? null;
  const labelEvery = data.length > 45 ? 14 : data.length > 14 ? 7 : 1;

  return (
    <div>
      <div className="relative" style={{ height: H + 28 }}>
        {/* Gridlines and their values */}
        {ticks.map((t) => (
          <div key={t} className="absolute left-0 right-0 flex items-center gap-3" style={{ bottom: 28 + (t / top) * H - 0.5 }}>
            <span className="w-8 shrink-0 text-right text-[11px] tabular-nums text-brand-text-muted font-[family-name:var(--font-mono)] -translate-y-px">
              {count(t)}
            </span>
            <span className="h-px flex-1 bg-brand-green/[0.09]" />
          </div>
        ))}

        {/* Columns */}
        <div
          className="absolute left-11 right-0 flex items-end gap-[2px]"
          style={{ bottom: 28, height: H }}
          onMouseLeave={() => setActive(null)}
        >
          {data.map((d, i) => {
            const h = top ? (d.visits / top) * H : 0;
            const on = shown === i;
            return (
              <button
                key={d.day}
                type="button"
                aria-label={`${shortDay(d.day)}: ${d.visits} visits, ${d.views} page views`}
                className="relative flex h-full flex-1 cursor-default items-end justify-center outline-none"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
              >
                <span
                  className={`block w-full max-w-[24px] rounded-t-[4px] transition-colors ${on ? "bg-[#dda15e]" : "bg-brand-green"}`}
                  style={{ height: Math.max(d.visits > 0 ? 2 : 0, h) }}
                />
              </button>
            );
          })}
        </div>

        {/* Day labels */}
        <div className="absolute bottom-0 left-11 right-0 flex gap-[2px]">
          {data.map((d, i) => (
            <span key={d.day} className="flex-1 text-center text-[11px] text-brand-text-muted font-[family-name:var(--font-mono)] whitespace-nowrap">
              {(data.length - 1 - i) % labelEvery === 0 ? shortDay(d.day) : ""}
            </span>
          ))}
        </div>

        {/* Hover readout */}
        {shown !== null && data[shown] && (
          <div
            className="pointer-events-none absolute top-0 z-10 -translate-x-1/2 rounded-lg bg-brand-green px-3 py-2 text-[12px] leading-snug text-brand-bg shadow-sm"
            style={{ left: `calc(2.75rem + (100% - 2.75rem) * ${(shown + 0.5) / data.length})` }}
          >
            <p className="font-semibold">{shortDay(data[shown].day)}</p>
            <p className="tabular-nums">
              {count(data[shown].visits)} visits · {count(data[shown].views)} views
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
