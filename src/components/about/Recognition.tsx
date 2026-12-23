"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { recognition, recognitionText, type Recognition as Award } from "@/data/recognition";
import { labelClass } from "@/components/work-with-us/styles";

/*
 * 03 — Awards & festival recognition. The monochrome laurels in two tiers:
 * the six that matter most a size larger on the first row, the secondary
 * ones smaller beneath, and the rest of the selections behind "View all".
 * Hovering, focusing or tapping a laurel shows what it was for: the film,
 * the festival and year, and the distinction.
 */

const ease = [0.16, 1, 0.3, 1] as const;

/* Wide badges (Emmy, Climate Film Fest) read heavier than round laurels at the
   same height, so each is scaled by its shape to keep a row visually even */
const shapeScale = (width: number) => Math.max(0.5, Math.min(1, Math.sqrt(1.6 / (width / 192))));

function Laurel({
  r,
  id,
  size,
  open,
  setOpen,
}: {
  r: Award;
  id: string;
  size: "primary" | "secondary";
  open: string | null;
  setOpen: (id: string | null) => void;
}) {
  const on = open === id;
  const tip = useRef<HTMLSpanElement>(null);
  // Keep the details on screen when a laurel sits near the edge (phones)
  useLayoutEffect(() => {
    const el = tip.current;
    if (!on || !el) return;
    el.style.marginLeft = "0px";
    const r = el.getBoundingClientRect();
    const pad = 12;
    if (r.left < pad) el.style.marginLeft = `${pad - r.left}px`;
    else if (r.right > window.innerWidth - pad) el.style.marginLeft = `${window.innerWidth - pad - r.right}px`;
  }, [on]);
  return (
    <li
      className={`relative ${
        size === "primary"
          ? "[--laurel-h:3.5rem] md:[--laurel-h:4.75rem] lg:[--laurel-h:5.5rem]"
          : "[--laurel-h:2.5rem] md:[--laurel-h:3rem] lg:[--laurel-h:3.4rem]"
      }`}
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(id)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(null)}
    >
      <button
        type="button"
        aria-expanded={on}
        aria-describedby={on ? `${id}-tip` : undefined}
        onClick={() => setOpen(on ? null : id)}
        onFocus={() => setOpen(id)}
        onBlur={() => setOpen(null)}
        className="block h-[calc(var(--laurel-h)*var(--s))] outline-offset-4"
        style={{ ["--s" as string]: shapeScale(r.width) }}
      >
        <Image
          src={`/images/laurels/${r.file}`}
          alt={recognitionText(r)}
          width={r.width}
          height={192}
          className={`dark-art h-full w-auto transition-opacity duration-300 ${
            open && !on ? "opacity-45" : "opacity-85"
          }`}
          sizes={size === "primary" ? "(max-width: 768px) 180px, 320px" : "(max-width: 768px) 140px, 220px"}
        />
      </button>
      <AnimatePresence>
        {on && (
          <motion.span
            ref={tip}
            id={`${id}-tip`}
            role="tooltip"
            className="pointer-events-none absolute bottom-[calc(100%+0.75rem)] left-1/2 z-20 w-max max-w-[17rem] -translate-x-1/2 bg-brand-green px-3.5 py-3 text-left text-brand-bg shadow-[0_10px_30px_-12px_rgba(0,0,0,0.35)]"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.2, ease }}
          >
            {r.film && <span className="block text-[15px] font-medium leading-snug">{r.film}</span>}
            <span className={`block text-[13px] leading-snug ${r.film ? "mt-1 opacity-85" : "font-medium"}`}>
              {r.distinction}
            </span>
            <span className="mt-1.5 block text-[10px] uppercase tracking-[0.14em] opacity-70">
              {r.festival}
              {r.year ? ` · ${r.year}` : ""}
            </span>
          </motion.span>
        )}
      </AnimatePresence>
    </li>
  );
}

export default function Recognition() {
  const [open, setOpen] = useState<string | null>(null);
  const [all, setAll] = useState(false);
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);

  // A tap anywhere else closes a laurel's details
  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (!(e.target as Element).closest?.("[data-laurels] li")) setOpen(null);
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);

  const tier = (t: Award["tier"]) => recognition.filter((r) => r.tier === t);
  const list = (items: Award[], size: "primary" | "secondary", prefix: string, className: string) => (
    <ul className={`flex flex-wrap items-end justify-center ${className}`}>
      {items.map((r) => (
        <Laurel key={r.file} r={r} id={`${prefix}-${r.file}`} size={size} open={open} setOpen={setOpen} />
      ))}
    </ul>
  );

  return (
    <section ref={ref} id="recognition" className="scroll-mt-20 bg-brand-bg px-6 md:px-10 sec-y" aria-labelledby="awards-heading" data-laurels>
      <motion.div
        className="mx-auto max-w-[1400px]"
        initial={reduce ? false : { y: 60, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease }}
      >
        <h2 id="awards-heading" className={`${labelClass} stack-b text-center`}>
          Awards &amp; festival recognition
        </h2>

        {list(tier("primary"), "primary", "p", "gap-x-8 gap-y-8 md:gap-x-14 lg:gap-x-16")}
        <div aria-hidden className="mx-auto my-9 h-px w-16 bg-brand-green/20 md:my-11" />
        {list(tier("secondary"), "secondary", "s", "gap-x-7 gap-y-6 md:gap-x-10 md:gap-y-8")}

        <AnimatePresence initial={false}>
          {all && (
            <motion.div
              key="more"
              id="awards-more"
              className="overflow-hidden"
              initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
              animate={reduce ? { opacity: 1 } : { height: "auto", opacity: 1 }}
              exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
              transition={{ height: { duration: 0.6, ease }, opacity: { duration: 0.4 } }}
            >
              {/* Room above for the details of the first row */}
              <div className="pt-24 md:pt-28">
                {list(tier("more"), "secondary", "m", "gap-x-7 gap-y-6 md:gap-x-10 md:gap-y-8")}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="stack-t text-center">
          <button
            type="button"
            onClick={() => setAll((v) => !v)}
            aria-expanded={all}
            aria-controls="awards-more"
            className="group inline-flex items-center gap-2.5 text-[12px] font-medium uppercase tracking-[0.14em] text-brand-green"
          >
            {all ? "Show fewer" : "View all awards & selections"}
            <span
              aria-hidden
              className={`inline-block text-[15px] leading-none transition-transform duration-500 ${all ? "rotate-45" : ""}`}
            >
              +
            </span>
          </button>
        </div>
      </motion.div>
    </section>
  );
}
