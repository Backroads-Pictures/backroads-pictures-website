"use client";

import { MotionConfig } from "framer-motion";

/*
 * If someone has asked their device for reduced motion, Framer Motion skips
 * movement (slides, scales, layout moves) and keeps simple fades.
 */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
