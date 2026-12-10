"use client";

import { useRef, useSyncExternalStore } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

/* Phones stack the slides vertically; the sideways scroll is desktop-only */
const WIDE = "(min-width: 768px)";
const subscribeWide = (cb: () => void) => {
  const mq = window.matchMedia(WIDE);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
function useWide() {
  return useSyncExternalStore(subscribeWide, () => window.matchMedia(WIDE).matches, () => false);
}

/* ------------------------------------------------------------------ */
/*  Self-contained horizontal scroll zone                              */
/*  Drop into a vertical page — scrolling down drives panels left.     */
/* ------------------------------------------------------------------ */

interface HorizontalStripProps {
  children: React.ReactNode;
  slideCount: number;
}

export default function HorizontalStrip({
  children,
  slideCount,
}: HorizontalStripProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  /* Smooth the raw scroll progress with a spring for buttery motion */
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  const x = useTransform(
    smoothProgress,
    [0, 1],
    ["0vw", `-${(slideCount - 1) * 100}vw`],
  );

  const wide = useWide();

  return (
    <section
      ref={containerRef}
      style={{ "--strip-h": `${slideCount * 100}vh` } as React.CSSProperties}
      className="relative md:h-[var(--strip-h)]"
    >
      <div className="md:sticky md:top-0 md:h-svh md:overflow-hidden">
        <motion.div
          className="flex flex-col md:flex-row md:h-full"
          style={wide ? { x, willChange: "transform" } : undefined}
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Slide wrapper — one viewport-width panel inside a HorizontalStrip  */
/* ------------------------------------------------------------------ */

export function Slide({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative w-full min-h-svh shrink-0 overflow-hidden md:w-screen md:h-svh md:min-h-0 ${className}`}
    >
      {children}
    </div>
  );
}
