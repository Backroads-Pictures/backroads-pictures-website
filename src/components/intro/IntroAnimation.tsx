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

  // Calculate where the header logo sits so we can animate to it.
  // The header is fixed, 80px tall (h-20) with the logo centered inside.
  // We compute the target directly instead of measuring getBoundingClientRect
  // to avoid race conditions with opacity / image-loading timing.
  useEffect(() => {
    if (hasPlayed || !isAnimating) return;

    const frame = requestAnimationFrame(() => {
      const introLogo = logoRef.current;
      if (!introLogo) return;

      const introRect = introLogo.getBoundingClientRect();
      const vw = window.innerWidth;

      // Header logo: h-14 (56px), centred in an 80px-tall fixed header
      const headerLogoHeight = 56;
      const headerHeight = 80;
      const targetCenterX = vw / 2;
      const targetCenterY = headerHeight / 2;

      const introCenterX = introRect.left + introRect.width / 2;
      const introCenterY = introRect.top + introRect.height / 2;

      const scale = headerLogoHeight / introRect.height;

      setTargetRect({
        x: targetCenterX - introCenterX,
        y: targetCenterY - introCenterY,
        scale,
      });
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
            /* One transform string (not x/y/scale) so the browser runs the
               move on the GPU while the page loads underneath */
            initial={{ opacity: 0, transform: "translate(0px, 0px) scale(0.8)" }}
            animate={
              phase === "logo"
                ? { opacity: 1, transform: "translate(0px, 0px) scale(1)" }
                : {
                    opacity: 1,
                    transform: `translate(${targetRect?.x ?? 0}px, ${targetRect?.y ?? -300}px) scale(${
                      targetRect?.scale ?? 0.3
                    })`,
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
              sizes="(max-width: 767px) 250px, 350px"
              className="w-[250px] md:w-[350px] h-auto"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
