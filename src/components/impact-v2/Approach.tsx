"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Img } from "@/data/impact-v2";

/*
 * 05 — Our approach: five numbered steps that open one at a time, each with its
 * own photograph alongside (above it on phones), dissolving as the step changes.
 */
export default function Approach({ steps }: { steps: { title: string; text: string; image: Img }[] }) {
  const [open, setOpen] = useState(0);
  const reduce = useReducedMotion();
  const img = steps[open].image;

  return (
    <div className="grid gap-8 md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] md:gap-14">
      <ol className="order-2 border-t border-brand-green/15 md:order-1">
        {steps.map((s, k) => {
          const on = k === open;
          return (
            <li key={s.title} className="border-b border-brand-green/15">
              <h3>
                <button
                  type="button"
                  aria-expanded={on}
                  aria-controls={`approach-${k}`}
                  onClick={() => setOpen(k)}
                  className="group flex w-full items-baseline gap-5 py-5 text-left md:gap-8 md:py-6"
                >
                  <span className="w-8 shrink-0 text-[12px] uppercase tracking-[0.14em] text-brand-text-muted">
                    {String(k + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`text-[clamp(1.5rem,2.6vw,2.25rem)] leading-tight transition-colors duration-500 font-[family-name:var(--font-garamond)] ${
                      on ? "text-brand-green" : "text-brand-green/55 group-hover:text-brand-green"
                    }`}
                  >
                    {s.title}
                  </span>
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {on && (
                  <motion.div
                    id={`approach-${k}`}
                    initial={reduce ? false : { height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={reduce ? { height: 0 } : { height: 0, opacity: 0 }}
                    transition={{ duration: reduce ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="max-w-xl pb-7 pl-[3.25rem] text-[16px] leading-relaxed text-brand-text md:pl-16 md:text-[17px]">
                      {s.text}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ol>

      <div className="order-1 md:order-2">
        <div className="relative aspect-[4/3] overflow-hidden bg-brand-card md:sticky md:top-28 md:aspect-[4/5]">
          <AnimatePresence initial={false}>
            <motion.div
              key={img.src}
              className="absolute inset-0"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 1.1, ease: "easeInOut" }}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 767px) 100vw, 40vw"
                className="object-cover"
                style={img.position ? { objectPosition: img.position } : undefined}
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
