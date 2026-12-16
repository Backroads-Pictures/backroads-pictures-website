"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import HeroVideo from "@/components/hero/HeroVideo";
import VideoPlayer from "@/components/video/VideoPlayer";

const VIMEO_ID = "1168603518";
const VIMEO_HASH = "841c99f66c";
const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/* The 2026 reel, muted and full-bleed behind the page title; "Watch the reel" plays it with sound. */
export default function WorkWithUsHero() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.classList.add("overflow-hidden");
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("overflow-hidden");
    };
  }, [open]);

  return (
    <section data-hero className="relative -mt-20 flex h-[100svh] min-h-[min(560px,100svh)] items-end overflow-hidden bg-brand-dark-deep">
      <HeroVideo videoId={VIMEO_ID} hash={VIMEO_HASH} />
      <div className="absolute inset-0 z-[1] bg-gradient-to-t from-black/75 via-black/30 to-black/40" />

      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 md:px-10 pb-10 md:pb-14">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: EASE }}
        >
          <h1 className="text-[clamp(3.75rem,11vw,11.5rem)] leading-[0.84] [word-spacing:-0.06em] uppercase text-brand-cream font-[family-name:var(--font-anzeigen)]">
            Work with us
          </h1>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.35, ease: EASE }}
          className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <p className="max-w-xl text-lg md:text-[20px] font-light leading-[1.6] text-brand-cream/85">
            A creative studio for branded documentary and impact storytelling.
          </p>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="tap-target group inline-flex items-center gap-3 self-start md:self-auto text-[12px] uppercase tracking-[0.14em] font-medium text-brand-cream"
          >
            Watch the reel
            <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
          </button>
        </motion.div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 md:p-10"
            onClick={() => setOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Backroads Pictures reel"
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="absolute right-6 top-6 text-[12px] uppercase tracking-[0.14em] text-brand-cream/80 hover:text-brand-cream"
            >
              Close
            </button>
            <div className="relative w-full max-w-6xl" onClick={(e) => e.stopPropagation()}>
              <VideoPlayer
                videoId={VIMEO_ID}
                videoHash={VIMEO_HASH}
                title="Backroads Pictures reel"
                poster="/images/reel-cover.jpg"
                autoPlay
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
