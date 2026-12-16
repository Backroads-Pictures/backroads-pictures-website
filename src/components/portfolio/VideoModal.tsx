"use client";

import { useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Project } from "@/types";
import VideoPlayer from "@/components/video/VideoPlayer";

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: Project;
}

export default function VideoModal({
  isOpen,
  onClose,
  project,
}: VideoModalProps) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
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
          className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4 md:p-10 short:p-3"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/95" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="tap-target corner-safe absolute z-20 flex h-10 w-10 items-center justify-center rounded-full bg-brand-cream/10 text-brand-cream hover:bg-brand-cream/20 transition-colors duration-200"
            aria-label="Close video"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-5 w-5"
              aria-hidden
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>

          {/* Video container: as wide as the screen allows, but never taller than
              it, leaving room for the title underneath. A phone on its side gives
              the whole height to the film. */}
          <motion.div
            initial={{ transform: "scale(0.9)", opacity: 0 }}
            animate={{ transform: "scale(1)", opacity: 1 }}
            exit={{ transform: "scale(0.9)", opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-[min(72rem,calc((100svh-15rem)*16/9))] short:max-w-[calc((100svh-1.5rem)*16/9)]"
            onClick={(e) => e.stopPropagation()}
          >
            <VideoPlayer
              provider={project.videoProvider === "youtube" ? "youtube" : "vimeo"}
              videoId={project.videoId ?? ""}
              videoHash={project.videoHash}
              title={project.title}
              poster={project.thumbnailUrl}
              autoPlay
              className="shadow-2xl"
            />
          </motion.div>

          {/* Project info below video */}
          <motion.div
            initial={{ opacity: 0, transform: "translateY(10px)" }}
            animate={{ opacity: 1, transform: "translateY(0px)" }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="relative z-10 mt-6 w-full max-w-3xl text-center short:hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {project.client && (
              <p className="text-xs uppercase tracking-[0.15em] text-brand-cream/50 mb-1">
                {project.client}
              </p>
            )}
            <h2 className="text-lg font-semibold text-brand-cream">
              {project.title}
            </h2>
            {project.description && (
              <p className="mt-2 mx-auto max-w-2xl px-6 text-sm md:text-base leading-relaxed text-brand-cream/70">
                {project.description}
              </p>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
