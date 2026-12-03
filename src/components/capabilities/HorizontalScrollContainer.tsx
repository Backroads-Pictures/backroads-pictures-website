"use client";

import { useRef, createContext, useContext } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

/* ------------------------------------------------------------------ */
/*  Context so panels can read the global scroll progress              */
/* ------------------------------------------------------------------ */

const ScrollCtx = createContext<MotionValue<number> | null>(null);
export function useHorizontalProgress() {
  const ctx = useContext(ScrollCtx);
  if (!ctx) throw new Error("useHorizontalProgress must be used inside HorizontalScrollContainer");
  return ctx;
}

/* ------------------------------------------------------------------ */
/*  Panel wrapper — each child panel gets this                         */
/* ------------------------------------------------------------------ */

export function Panel({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`w-screen h-screen shrink-0 relative overflow-hidden ${className}`}
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Horizontal scroll container                                        */
/* ------------------------------------------------------------------ */

export default function HorizontalScrollContainer({
  children,
  panelCount,
}: {
  children: React.ReactNode;
  panelCount: number;
}) {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: targetRef });

  const x = useTransform(
    scrollYProgress,
    [0, 1],
    ["0vw", `-${(panelCount - 1) * 100}vw`],
  );
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <ScrollCtx.Provider value={scrollYProgress}>
      <section
        ref={targetRef}
        style={{ height: `${panelCount * 100}vh` }}
        className="relative"
      >
        <div className="sticky top-0 h-screen overflow-hidden">
          <motion.div style={{ x }} className="flex h-full">
            {children}
          </motion.div>

          {/* Progress bar */}
          <motion.div
            className="absolute bottom-0 left-0 h-[2px] bg-brand-sand/40 z-50"
            style={{ width: progressWidth }}
          />
        </div>
      </section>
    </ScrollCtx.Provider>
  );
}
