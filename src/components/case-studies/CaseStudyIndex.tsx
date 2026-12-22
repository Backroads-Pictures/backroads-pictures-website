"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import NumberTicker from "@/components/fancy/NumberTicker";

/*
 * The case studies as an index, one row each: number, partner (and the work
 * under it), place, years, focus, its films (up to four, at their own 16:9
 * shape) running right, and the
 * key numbers beneath. Moving across a row picks out the nearest still and a
 * small tag follows the pointer. Choosing a row opens it in place: the whole
 * case study (videos, numbers, laurels, the story, frames, credits,
 * testimonial) drops down under it, one at a time.
 */

export interface CaseStudyRow {
  slug: string;
  partner: string;
  title: string;
  place: string;
  detail: string;
  years: string;
  focus: string;
  metrics: { value: string; label: string }[];
  stills: string[];
}

const ease = [0.22, 1, 0.36, 1] as const;
const MAX = 4;

// From lg the table's columns; below that each row stacks
const cols =
  "lg:grid-cols-[2.5rem_minmax(0,17rem)_minmax(0,11rem)_4.5rem_minmax(0,9.5rem)_minmax(0,1fr)] xl:grid-cols-[3rem_minmax(0,20rem)_minmax(0,12rem)_5rem_minmax(0,11rem)_minmax(0,1fr)]";

export default function CaseStudyIndex({ rows, panels }: { rows: CaseStudyRow[]; panels?: ReactNode[] }) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState<{ row: number; frame: number } | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const heads = useRef<(HTMLElement | null)[]>([]);

  // Opening one closes the other; once the one above has folded away, bring
  // the opened row's head back into view if it slid off the top
  const toggle = (k: number) => {
    setOpen((o) => (o === k ? null : k));
    window.setTimeout(() => {
      const el = heads.current[k];
      if (!el) return;
      const top = el.getBoundingClientRect().top;
      if (top < 72) window.scrollTo({ top: window.scrollY + top - 96, behavior: reduce ? "auto" : "smooth" });
    }, 520);
  };

  // Arriving at #case-<slug> opens that one
  useEffect(() => {
    const at = rows.findIndex((r) => `#case-${r.slug}` === window.location.hash);
    if (at < 0) return;
    const t = window.setTimeout(() => {
      setOpen(at);
      heads.current[at]?.scrollIntoView({ block: "start" });
    }, 0);
    return () => window.clearTimeout(t);
  }, [rows]);
  const listRef = useRef<HTMLOListElement>(null);
  const tagRef = useRef<HTMLSpanElement>(null);
  const strips = useRef<(HTMLSpanElement | null)[]>([]);

  const move = (e: PointerEvent, row: number) => {
    if (e.pointerType !== "mouse") return;
    const frames = strips.current[row]?.children;
    let best = 0;
    let dist = Infinity;
    for (let k = 0; frames && k < frames.length; k++) {
      const r = frames[k].getBoundingClientRect();
      const d = Math.abs(r.left + r.width / 2 - e.clientX);
      if (d < dist) {
        dist = d;
        best = k;
      }
    }
    if (active?.row !== row || active.frame !== best) setActive({ row, frame: best });
    const list = listRef.current?.getBoundingClientRect();
    if (tagRef.current && list) {
      tagRef.current.style.transform = `translate(${e.clientX - list.left + 14}px, ${e.clientY - list.top + 16}px)`;
    }
  };

  return (
    <div>
      {/* Column heads */}
      <div
        aria-hidden
        className={`hidden border-b border-brand-green/15 pb-3 text-[11px] uppercase tracking-[0.14em] text-brand-text-muted lg:grid lg:gap-x-6 ${cols}`}
      >
        <span>Nº</span>
        <span>Partner</span>
        <span>Place</span>
        <span>Years</span>
        <span>Focus</span>
        <span className="text-right">Films</span>
      </div>

      <ol
        ref={listRef}
        className="relative border-t border-brand-green/15 lg:border-t-0"
        onPointerLeave={() => setActive(null)}
      >
        {rows.map((r, k) => {
          const on = active?.row === k;
          const stills = r.stills.slice(0, MAX);
          return (
            <motion.li
              key={r.slug}
              className="border-b border-brand-green/15"
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ duration: 0.9, delay: Math.min(k, 4) * 0.07, ease }}
            >
              <button
                type="button"
                id={`case-${r.slug}`}
                ref={(el) => {
                  heads.current[k] = el;
                }}
                onClick={() => toggle(k)}
                onPointerMove={(e) => move(e, k)}
                onPointerLeave={() => setActive(null)}
                aria-expanded={open === k}
                aria-controls={panels ? `case-panel-${r.slug}` : undefined}
                data-no-cursor-grow
                className={`group grid w-full scroll-mt-24 grid-cols-[minmax(0,1fr)] items-start gap-x-6 gap-y-4 py-7 text-left lg:items-center ${cols}`}
              >
                <span className="hidden text-[12px] uppercase tracking-[0.14em] text-brand-text-muted lg:block">
                  {String(k + 1).padStart(2, "0")}
                </span>

                <span className="block">
                  <span className="flex items-baseline justify-between gap-4 lg:block">
                    <span
                      className={`block text-[clamp(1.85rem,2.7vw,2.75rem)] font-medium leading-[1.02] tracking-[-0.035em] transition-colors duration-300 ${
                        on || open === k ? "text-[#606c38]" : "text-brand-green"
                      }`}
                    >
                      {r.partner}
                    </span>
                    <span className="shrink-0 text-[11px] uppercase tracking-[0.14em] text-brand-text-muted lg:hidden">
                      {r.years}
                    </span>
                  </span>
                  {r.title !== r.partner && <span className="mt-2 block text-[15px] text-brand-text">{r.title}</span>}
                </span>

                <span className="hidden lg:block">
                  <span className="block text-[12px] uppercase tracking-[0.12em] text-brand-green">{r.place}</span>
                  <span className="mt-1.5 block text-[11px] uppercase tracking-[0.12em] text-brand-text-muted">{r.detail}</span>
                </span>
                <span className="hidden text-[12px] uppercase tracking-[0.12em] text-brand-green lg:block">{r.years}</span>
                <span className="hidden text-[12px] uppercase tracking-[0.12em] text-brand-text-muted lg:block">{r.focus}</span>

                {/* Four equal cells; a row with fewer stills keeps their size and sits right */}
                <span
                  ref={(el) => {
                    strips.current[k] = el;
                  }}
                  className="grid grid-cols-3 gap-1.5 lg:grid-cols-4"
                >
                  {stills.map((src, n) => {
                    const lit = on && active?.frame === n;
                    return (
                      <span
                        key={src}
                        style={{ "--c": MAX - stills.length + n + 1 } as CSSProperties}
                        className={`relative aspect-video overflow-hidden bg-brand-card outline-offset-2 transition-[outline-color,transform] duration-200 lg:[grid-column-start:var(--c)] ${
                          lit ? "z-[1] scale-[1.05] outline outline-1 outline-brand-green" : "outline outline-1 outline-transparent"
                        } ${n === 3 ? "hidden lg:block" : ""}`}
                      >
                        <Image
                          src={src}
                          alt=""
                          fill
                          priority={k === 0 && n === 0}
                          sizes="(max-width: 1023px) 33vw, 220px"
                          className="object-cover"
                        />
                      </span>
                    );
                  })}
                </span>

                {/* The key numbers, under the row, and the way in */}
                <span className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5 lg:col-span-5 lg:col-start-2">
                  <span className="flex flex-wrap gap-x-9 gap-y-4">
                    {r.metrics.map((m) => (
                      <span key={m.label} className="flex flex-col">
                        <span className="text-[clamp(1.6rem,2.2vw,2.25rem)] font-semibold leading-none tracking-[-0.035em] text-brand-green">
                          <NumberTicker value={m.value} />
                        </span>
                        <span className="mt-1.5 max-w-[14rem] text-[13px] leading-snug text-brand-text-muted">{m.label}</span>
                      </span>
                    ))}
                  </span>
                  <span className="inline-flex items-center gap-2.5 text-[12px] font-medium uppercase tracking-[0.14em] text-brand-green">
                    {open === k ? "Close" : "Open the case study"}
                    <span
                      aria-hidden
                      className={`flex h-7 w-7 items-center justify-center rounded-full border border-brand-green/30 text-[15px] leading-none transition-transform duration-500 group-hover:border-brand-green ${
                        open === k ? "rotate-45" : ""
                      }`}
                    >
                      +
                    </span>
                  </span>
                </span>
              </button>

              {/* The whole case study, dropped down under its row */}
              <AnimatePresence initial={false}>
                {open === k && panels?.[k] && (
                  <motion.div
                    key="panel"
                    id={`case-panel-${r.slug}`}
                    role="region"
                    aria-labelledby={`case-${r.slug}`}
                    className="overflow-hidden"
                    initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                    animate={reduce ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                    exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                    transition={{ height: { duration: 0.6, ease }, opacity: { duration: 0.4 } }}
                  >
                    <div className="border-t border-brand-green/15 stack-pb pt-8">
                      {panels[k]}
                      <div className="stack-t flex flex-wrap items-center justify-between gap-4 border-t border-brand-green/15 pt-6">
                        <button
                          type="button"
                          onClick={() => toggle(k)}
                          className="tap-target text-[12px] uppercase tracking-[0.14em] text-brand-text-muted hover:text-brand-green"
                        >
                          Close &uarr;
                        </button>
                        <Link
                          href={`/case-studies/${r.slug}`}
                          className="group/l inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.14em] text-brand-green"
                        >
                          The case study on its own page
                          <span aria-hidden className="transition-transform duration-300 group-hover/l:translate-x-1">
                            &rarr;
                          </span>
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.li>
          );
        })}
        <span
          ref={tagRef}
          aria-hidden
          className={`pointer-events-none absolute left-0 top-0 z-10 hidden whitespace-nowrap bg-brand-green px-1.5 py-0.5 text-[11px] uppercase tracking-[0.12em] text-brand-bg transition-opacity duration-150 lg:block ${
            active ? "opacity-100" : "opacity-0"
          }`}
        >
          {active && open === active.row ? "Close" : "Open"}
        </span>
      </ol>
    </div>
  );
}
