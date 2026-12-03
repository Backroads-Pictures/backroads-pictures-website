"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import {
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
  motion,
} from "framer-motion";

interface MaskTextProps {
  children: React.ReactNode;
  maskedChildren: React.ReactNode;
  className?: string;
}

export default function MaskText({
  children,
  maskedChildren,
  className = "",
}: MaskTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Raw cursor position relative to container (no spring — instant tracking)
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);

  // Spring only on the circle size for smooth grow / shrink
  const rawSize = useMotionValue(40);
  const size = useSpring(rawSize, { damping: 20, stiffness: 200, mass: 0.4 });

  // Derive mask position: cursor pos minus half the (animated) size → always centred
  const maskX = useTransform(() => cursorX.get() - size.get() / 2);
  const maskY = useTransform(() => cursorY.get() - size.get() / 2);

  const maskPosition = useMotionTemplate`${maskX}px ${maskY}px`;
  const maskSizeStr = useMotionTemplate`${size}px`;

  useEffect(() => {
    rawSize.set(isHovered ? 400 : 40);
  }, [isHovered, rawSize]);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      const container = containerRef.current;
      if (!container) return;
      const r = container.getBoundingClientRect();
      cursorX.set(e.clientX - r.left);
      cursorY.set(e.clientY - r.top);
    },
    [cursorX, cursorY],
  );

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [handleMouseMove]);

  return (
    <div
      ref={containerRef}
      className={`relative ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Masked layer — sits exactly on top of the default layer.
          A CSS circle mask follows the cursor to reveal alternate content. */}
      <motion.div
        className="absolute inset-0 z-10 bg-[#2b3a1e] overflow-hidden pointer-events-none"
        style={{
          WebkitMaskImage:
            "url(\"data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><circle cx='50' cy='50' r='50' fill='black'/></svg>\")",
          WebkitMaskRepeat: "no-repeat",
          WebkitMaskPosition: maskPosition,
          WebkitMaskSize: maskSizeStr,
          maskImage:
            "url(\"data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><circle cx='50' cy='50' r='50' fill='black'/></svg>\")",
          maskRepeat: "no-repeat",
          maskPosition: maskPosition,
          maskSize: maskSizeStr,
        }}
      >
        {maskedChildren}
      </motion.div>

      {/* Default layer */}
      {children}
    </div>
  );
}
