"use client";

import { motion, useReducedMotion } from "framer-motion";

/* A slow, quiet fade as something comes into view: no slide to speak of. */
export default function Fade({
  children,
  className,
  delay = 0,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "p" | "li";
}) {
  const reduce = useReducedMotion();
  const props = {
    className,
    initial: reduce ? false : { opacity: 0, y: 12 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -12% 0px" },
    transition: { duration: 1.4, delay, ease: [0.22, 1, 0.36, 1] as const },
  } as const;
  if (as === "p") return <motion.p {...props}>{children}</motion.p>;
  if (as === "li") return <motion.li {...props}>{children}</motion.li>;
  return <motion.div {...props}>{children}</motion.div>;
}
