"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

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

  return (
    <section
      ref={containerRef}
      style={{ height: `${slideCount * 100}vh` }}
      className="relative"
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        <motion.div
          className="flex h-full"
          style={{ x, willChange: "transform" }}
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
      className={`w-screen h-screen shrink-0 relative overflow-hidden ${className}`}
    >
      {children}
    </div>
  );
}
