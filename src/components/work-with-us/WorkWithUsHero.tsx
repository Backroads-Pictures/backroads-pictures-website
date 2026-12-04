"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

const VIMEO_ID = "1168603518";
const VIMEO_HASH = "841c99f66c";
const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/* Full-bleed reel behind the page title, like a title card. */
export default function WorkWithUsHero() {
  const [ready, setReady] = useState(false);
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
    <section data-hero className="relative flex h-[100svh] min-h-[560px] items-end overflow-hidden bg-brand-dark-deep">
      <Image src="/images/reel-cover.jpg" alt="" fill priority className="object-cover" sizes="100vw" />
      <iframe
        src={`https://player.vimeo.com/video/${VIMEO_ID}?h=${VIMEO_HASH}&background=1&autoplay=1&loop=1&muted=1&quality=auto`}
        title="Backroads Pictures reel (background)"
        allow="autoplay; fullscreen"
        tabIndex={-1}
        aria-hidden
        onLoad={() => setTimeout(() => setReady(true), 600)}
        className={`pointer-events-none absolute left-1/2 top-1/2 h-[56.25vw] min-h-full w-[177.78vh] min-w-full -translate-x-1/2 -translate-y-1/2 transition-opacity duration-1000 ${
          ready ? "opacity-100" : "opacity-0"
        }`}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/40" />

      <div className="relative mx-auto w-full max-w-[1600px] px-6 md:px-10 pb-10 md:pb-14">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-5 text-[12px] uppercase tracking-[0.14em] text-brand-cream/70"
        >
          Backroads Pictures — Los Angeles · New York · Lisbon
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: EASE }}
          className="flex gap-4 md:gap-6"
        >
          <span aria-hidden className="w-[2px] shrink-0 bg-brand-cream/60" />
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
            className="group inline-flex items-center gap-3 self-start md:self-auto text-[12px] uppercase tracking-[0.14em] font-medium text-brand-cream"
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
            <div className="relative aspect-video w-full max-w-6xl" onClick={(e) => e.stopPropagation()}>
              <iframe
                src={`https://player.vimeo.com/video/${VIMEO_ID}?h=${VIMEO_HASH}&autoplay=1&title=0&byline=0&portrait=0`}
                title="Backroads Pictures reel"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 h-full w-full"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
