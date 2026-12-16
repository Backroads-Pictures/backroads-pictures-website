"use client";

import { useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Project } from "@/types";
import type { FeatureFilm as Feature } from "@/data/features";
import FeatureFilm from "./FeatureFilm";

/* Same fade-in pop-up as the other films, but it scrolls: the trailer first,
   then the rest of the film's story underneath. */
export default function FeatureModal({
  isOpen,
  onClose,
  project,
  feature,
}: {
  isOpen: boolean;
  onClose: () => void;
  project: Project;
  feature: Feature;
}) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose],
  );

  useEffect(() => {
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.classList.add("overflow-hidden");
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.classList.remove("overflow-hidden");
    };
  }, [isOpen, handleKeyDown]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50"
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
        >
          {/* Backdrop: solid, since the story scrolls over it */}
          <div className="absolute inset-0 bg-black" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="tap-target corner-safe absolute z-20 flex h-10 w-10 items-center justify-center rounded-full bg-brand-cream/10 text-brand-cream backdrop-blur-md transition-colors duration-200 hover:bg-brand-cream/20"
            aria-label="Close"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5" aria-hidden>
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>

          {/* The story scrolls inside the pop-up */}
          <div className="absolute inset-0 overflow-y-auto overscroll-contain">
            <motion.div
              initial={{ transform: "scale(0.96)", opacity: 0 }}
              animate={{ transform: "scale(1)", opacity: 1 }}
              exit={{ transform: "scale(0.96)", opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative origin-top pb-24 pt-20 text-brand-cream md:pb-32 md:pt-24"
            >
              <FeatureFilm project={project} feature={feature} autoPlay titleAs="h2" width="max-w-6xl" />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
