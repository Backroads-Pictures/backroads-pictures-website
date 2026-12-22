"use client";

import { useRef, useSyncExternalStore } from "react";
import { useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import RevealLines from "@/components/impact/RevealText";
import type { KeyLinePart } from "@/data/impact";

/*
 * 03 — The heartbeat of the page: the two sentences alone on deep charcoal,
 * held on screen while scrolling fills them in, letter by letter, in reading
 * order (the same fill as the first Impact page's key lines). Nothing else
 * competes. Once filled, the words stay filled: scrolling back up doesn't
 * empty them again, so anyone looking around quickly isn't made to wait. With
 * reduced motion they simply sit there, whole.
 */
export default function Signature({ lines }: { lines: { id: string; parts: KeyLinePart[] }[] }) {
  const ref = useRef<HTMLElement>(null);
  const prefersStill = useReducedMotion();
  // Only once hydrated, so the page matches the server's
  const hydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const reduce = hydrated && prefersStill;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const fill = useTransform(scrollYProgress, [0.08, 0.82], [0, 1]);
  // The furthest the fill has reached: it only ever goes forward
  const progress = useMotionValue(0);
  useMotionValueEvent(fill, "change", (v) => {
    if (v > progress.get()) progress.set(v);
  });

  return (
    <section
      ref={ref}
      className={`relative bg-[#171915] ${reduce ? "" : "h-[240svh]"}`}
      aria-label="Our philosophy, in two sentences"
    >
      <div
        className={`flex items-center px-6 md:px-10 ${
          reduce ? "sec-y" : "sticky top-0 h-svh supports-[height:100lvh]:h-lvh"
        }`}
      >
        <RevealLines
          lines={lines}
          progress={progress}
          className="mx-auto w-full max-w-[1400px] space-y-8 md:space-y-12"
          lineClassName="max-w-[24ch] text-[clamp(2rem,4.8vw,4.75rem)] font-medium leading-[1.04] tracking-[-0.04em] text-[#ebe4d9] [&:nth-child(2)]:ml-auto [&:nth-child(2)]:text-right"
        />
      </div>
    </section>
  );
}
