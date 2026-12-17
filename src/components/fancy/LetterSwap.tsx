"use client";

import { useEffect, useRef } from "react";
import { motion, stagger, useAnimate, useReducedMotion } from "framer-motion";

/*
 * A label whose letters roll up and are replaced, one after another, when the
 * pointer enters the button or link around it.
 * Adapted from Fancy Components' Letter Swap Forward (MIT, Daniel Petho):
 * set off by the whole button, not just the letters, and still under reduced
 * motion.
 */
export default function LetterSwap({
  label,
  className,
  stagger: step = 0.025,
}: {
  label: string;
  className?: string;
  stagger?: number;
}) {
  const [scope, animate] = useAnimate<HTMLSpanElement>();
  const reduce = useReducedMotion();
  const busy = useRef(false);

  useEffect(() => {
    const el = scope.current;
    const host = (el?.closest("a, button") as HTMLElement | null) ?? el;
    if (!el || !host || reduce) return;
    const run = async () => {
      if (busy.current) return;
      busy.current = true;
      const t = { type: "spring" as const, duration: 0.6, bounce: 0.15, delay: stagger(step) };
      await Promise.all([
        animate(el.querySelectorAll(".ls-a"), { y: "-100%" }, t),
        animate(el.querySelectorAll(".ls-b"), { y: "-100%" }, t),
      ]);
      // Back to the start, unseen: the second row now looks exactly like the first
      await Promise.all([
        animate(el.querySelectorAll(".ls-a"), { y: 0 }, { duration: 0 }),
        animate(el.querySelectorAll(".ls-b"), { y: 0 }, { duration: 0 }),
      ]);
      busy.current = false;
    };
    host.addEventListener("pointerenter", run);
    return () => host.removeEventListener("pointerenter", run);
  }, [animate, reduce, scope, step]);

  return (
    <span ref={scope} className={`relative inline-flex overflow-hidden ${className ?? ""}`}>
      <span className="sr-only">{label}</span>
      {[...label].map((ch, i) => (
        <span key={i} aria-hidden className="relative inline-flex whitespace-pre">
          <motion.span className="ls-a inline-block">{ch}</motion.span>
          <motion.span className="ls-b absolute left-0 top-full inline-block">{ch}</motion.span>
        </span>
      ))}
    </span>
  );
}
