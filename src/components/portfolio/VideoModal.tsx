"use client";

import { useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Project } from "@/types";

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

  const embedUrl =
    project.videoProvider === "youtube"
      ? `https://www.youtube.com/embed/${project.videoId}?autoplay=1&rel=0&modestbranding=1`
      : project.videoHash
        ? `https://player.vimeo.com/video/${project.videoId}?h=${project.videoHash}&autoplay=1&title=0&byline=0&portrait=0`
        : `https://player.vimeo.com/video/${project.videoId}?autoplay=1&title=0&byline=0&portrait=0`;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10"
          onClick={onClose}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-brand-dark/90 backdrop-blur-sm" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-brand-cream/10 text-brand-cream hover:bg-brand-cream/20 transition-colors duration-200"
            aria-label="Close video"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-5 w-5"
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>

          {/* Video container */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-5xl aspect-video rounded-lg overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              src={embedUrl}
              className="absolute inset-0 w-full h-full"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              title={project.title}
            />
          </motion.div>

          {/* Project info below video */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="absolute bottom-8 left-0 right-0 text-center z-10"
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
