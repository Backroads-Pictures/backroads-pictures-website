"use client";

import { useState, useCallback, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const VIMEO_VIDEO_ID = "1168603518";
const VIMEO_HASH = "841c99f66c";

export default function ReelPlayer() {
  const [isHovering, setIsHovering] = useState(false);
  const [iframeReady, setIframeReady] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const previewUrl = `https://player.vimeo.com/video/${VIMEO_VIDEO_ID}?h=${VIMEO_HASH}&background=1&autoplay=1&loop=1&muted=1&quality=auto`;

  const getModalUrl = useCallback(() => {
    return `https://player.vimeo.com/video/${VIMEO_VIDEO_ID}?h=${VIMEO_HASH}&autoplay=1&title=0&byline=0&portrait=0`;
  }, []);

  const handleMouseEnter = useCallback(() => {
    setIsHovering(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsHovering(false);
  }, []);

  const handleClick = useCallback(() => {
    setIsModalOpen(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") handleCloseModal();
    },
    [handleCloseModal]
  );

  useEffect(() => {
    if (isModalOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.classList.add("overflow-hidden");
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.classList.remove("overflow-hidden");
    };
  }, [isModalOpen, handleKeyDown]);

  return (
    <>
      {/* Hover-to-play card */}
      <div
        className="group relative aspect-video overflow-hidden rounded-lg bg-brand-card cursor-pointer"
        onClick={handleClick}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {/* Cover image */}
        <Image
          src="/images/reel-cover.jpg"
          alt="Backroads Pictures Reel"
          fill
          className={`object-cover transition-all duration-500 ${
            isHovering ? "scale-105" : "scale-100"
          } ${isHovering && iframeReady ? "opacity-0" : "opacity-100"}`}
          sizes="(max-width: 768px) 100vw, 80vw"
          priority
        />

        {/* Vimeo hover preview (pre-loaded, hidden until hover) */}
        <div
          className={`absolute inset-0 transition-opacity duration-300 ${
            isHovering && iframeReady ? "opacity-100" : "opacity-0"
          }`}
          style={{ pointerEvents: "none" }}
        >
          <iframe
            src={previewUrl}
            className="absolute inset-0 w-full h-full"
            style={{ border: "none" }}
            allow="autoplay; fullscreen"
            title="Backroads Pictures Reel preview"
            onLoad={() => setIframeReady(true)}
          />
        </div>

        {/* Hover overlay */}
        <div
          className={`absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent transition-opacity duration-300 ${
            isHovering ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Play icon */}
        <div
          className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
            isHovering ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-bg/90 backdrop-blur-sm">
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-6 w-6 text-brand-green ml-0.5"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>

        {/* Title on hover */}
        <div
          className={`absolute bottom-0 left-0 right-0 p-5 transition-all duration-300 ${
            isHovering
              ? "translate-y-0 opacity-100"
              : "translate-y-2 opacity-0"
          }`}
        >
          <p className="text-xs uppercase tracking-[0.15em] text-brand-cream/70 mb-1">
            Backroads Pictures
          </p>
          <h3 className="text-lg font-semibold text-brand-cream">
            Company Reel
          </h3>
        </div>
      </div>

      {/* Full-screen modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10"
            onClick={handleCloseModal}
          >
            <div className="absolute inset-0 bg-black/90 backdrop-blur-sm" />

            <button
              onClick={handleCloseModal}
              className="absolute top-6 right-6 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors duration-200"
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

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] as const }}
              className="relative z-10 w-full max-w-5xl aspect-video rounded-lg overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <iframe
                src={getModalUrl()}
                className="absolute inset-0 w-full h-full"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                title="Backroads Pictures Reel"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
