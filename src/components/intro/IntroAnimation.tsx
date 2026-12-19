"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useIntro } from "@/providers/IntroProvider";

const LOGO = {
  src: "/images/logo-cream.png",
  alt: "Backroads Pictures",
  width: 400,
  height: 332,
  sizes: "(max-width: 767px) 250px, 350px",
  className: "w-[250px] md:w-[350px] h-auto",
};

export default function IntroAnimation() {
  const { hasPlayed, isAnimating, introResolved, completeIntro } = useIntro();
  /* Whether the static opening frame was already on screen (see below), read
     before anything removes the marker. Only used once the intro starts. */
  const [preShown] = useState(
    () => typeof document !== "undefined" && document.documentElement.getAttribute("data-intro") === "pending"
  );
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

  /* The intro's overlay is up: the early cover from <head> can go */
  useEffect(() => {
    if (isAnimating) document.documentElement.removeAttribute("data-intro");
  }, [isAnimating]);

  useEffect(() => {
    if (hasPlayed || !isAnimating) return;

    // Phase 1: Show logo centered (hold for 1.5s). When the logo has been up
    // since the first paint, the time it's already been showing counts, so a
    // phone that took a while to load doesn't hold it longer than a laptop.
    const hold = preShown ? Math.max(400, 1500 - performance.now()) : 1500;
    const holdTimer = setTimeout(() => {
      setPhase("shrink");
    }, hold);

    // Phase 2: After shrink animation completes, mark as done
    const completeTimer = setTimeout(() => {
      setPhase("done");
      completeIntro();
    }, hold + 1500);

    return () => {
      clearTimeout(holdTimer);
      clearTimeout(completeTimer);
    };
  }, [hasPlayed, isAnimating, completeIntro, preShown]);

  /* Until the scripts have decided whether the intro plays: a static copy of its
     opening frame, in the page's HTML. CSS shows it only on a visit's first view
     of the home page (html[data-intro="pending"], set before the first paint),
     so there the logo is up at once instead of after the scripts load. */
  if (!introResolved) {
    return (
      <div aria-hidden className="intro-precover fixed inset-0 z-50 hidden items-center justify-center bg-brand-dark">
        <Image {...LOGO} alt="" priority className={`${LOGO.className} select-none animate-[intro-logo_0.6s_cubic-bezier(0.16,1,0.3,1)_both]`} />
      </div>
    );
  }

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
            /* Already showing in the static opening frame: carry on from there */
            initial={preShown ? false : { opacity: 0, transform: "translate(0px, 0px) scale(0.8)" }}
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
            <Image {...LOGO} priority />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
