"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useIntro } from "@/providers/IntroProvider";

export default function IntroAnimation() {
  const { hasPlayed, isAnimating, completeIntro } = useIntro();
  const [phase, setPhase] = useState<"logo" | "shrink" | "done">("logo");
  const [targetRect, setTargetRect] = useState<{
    x: number;
    y: number;
    scale: number;
  } | null>(null);
  const logoRef = useRef<HTMLDivElement>(null);

  // Measure where the header logo lives so we can animate to it
  useEffect(() => {
    if (hasPlayed || !isAnimating) return;

    // Wait a tick for layout to settle, then measure the header logo position
    const frame = requestAnimationFrame(() => {
      const headerLogo = document.querySelector("[data-header-logo]");
      const introLogo = logoRef.current;
      if (headerLogo && introLogo) {
        const headerRect = headerLogo.getBoundingClientRect();
        const introRect = introLogo.getBoundingClientRect();

        // Calculate how far to translate and how much to scale
        const scaleX = headerRect.width / introRect.width;
        const scaleY = headerRect.height / introRect.height;
        const scale = Math.min(scaleX, scaleY);

        const dx =
          headerRect.left +
          headerRect.width / 2 -
          (introRect.left + introRect.width / 2);
        const dy =
          headerRect.top +
          headerRect.height / 2 -
          (introRect.top + introRect.height / 2);

        setTargetRect({ x: dx, y: dy, scale });
      }
    });

    return () => cancelAnimationFrame(frame);
  }, [hasPlayed, isAnimating]);

  useEffect(() => {
    if (hasPlayed || !isAnimating) return;

    // Phase 1: Show logo centered (hold for 1.5s)
    const holdTimer = setTimeout(() => {
      setPhase("shrink");
    }, 1500);

    // Phase 2: After shrink animation completes, mark as done
    const completeTimer = setTimeout(() => {
      setPhase("done");
      completeIntro();
    }, 3000);

    return () => {
      clearTimeout(holdTimer);
      clearTimeout(completeTimer);
    };
  }, [hasPlayed, isAnimating, completeIntro]);

  if (hasPlayed && !isAnimating) return null;

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-brand-dark"
        >
          <motion.div
            ref={logoRef}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={
              phase === "logo"
                ? { opacity: 1, scale: 1, x: 0, y: 0 }
                : {
                    opacity: 1,
                    scale: targetRect?.scale ?? 0.3,
                    x: targetRect?.x ?? 0,
                    y: targetRect?.y ?? -300,
                  }
            }
            transition={
              phase === "logo"
                ? { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
                : { duration: 1.2, ease: [0.76, 0, 0.24, 1] }
            }
            className="select-none"
          >
            <Image
              src="/images/logo-cream.png"
              alt="Backroads Pictures"
              width={400}
              height={332}
              priority
              className="w-[250px] md:w-[350px] h-auto"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
