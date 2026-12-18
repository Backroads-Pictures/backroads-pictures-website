"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

/*
 * "What we do": each capability opens to its list, the height easing open
 * and the lines coming in one after another; it folds away the same way.
 */

const ease = [0.22, 1, 0.36, 1] as const;

export default function CapabilityList({ items }: { items: { title: string; items: string[] }[] }) {
  const [open, setOpen] = useState<Set<number>>(() => new Set());
  const reduce = useReducedMotion();
  const base = useId();

  const toggle = (k: number) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(k)) next.delete(k);
      else next.add(k);
      return next;
    });

  return (
    <div className="border-t border-brand-green/15">
      {items.map((c, k) => {
        const on = open.has(k);
        const panel = `${base}-${k}`;
        return (
          <div key={c.title} className="border-b border-brand-green/15">
            <button
              type="button"
              onClick={() => toggle(k)}
              aria-expanded={on}
              aria-controls={panel}
              className="group flex w-full items-center justify-between gap-4 py-5 text-left text-[19px] text-brand-green"
            >
              <span className="transition-transform duration-500 ease-out group-hover:translate-x-1">{c.title}</span>
              <span
                aria-hidden
                className={`text-[22px] leading-none text-brand-text-muted transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  on ? "rotate-45" : ""
                }`}
              >
                +
              </span>
            </button>
            <AnimatePresence initial={false}>
              {on && (
                <motion.div
                  key="panel"
                  id={panel}
                  className="overflow-hidden"
                  initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  animate={reduce ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                  exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ height: { duration: 0.55, ease }, opacity: { duration: 0.35, ease } }}
                >
                  <ul className="pb-6 text-[16px] leading-relaxed text-brand-text">
                    {c.items.map((it, n) => (
                      <motion.li
                        key={it}
                        className="py-1"
                        initial={reduce ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45, delay: 0.08 + n * 0.045, ease }}
                      >
                        {it}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
