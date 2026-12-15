"use client";

import { useCallback, useRef, useState } from "react";
import { motion } from "framer-motion";
import type { Director } from "@/types";
import DirectorSlide from "./DirectorSlide";

interface DirectorsGalleryProps {
  directors: Director[];
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
  },
};

/* Same curve the bios open and close on, so the slide moves with them */
function cubicBezier(x1: number, y1: number, x2: number, y2: number) {
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
  const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  return (x: number) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let t = x;
    for (let i = 0; i < 8; i++) {
      const err = ((ax * t + bx) * t + cx) * t - x;
      const d = (3 * ax * t + 2 * bx) * t + cx;
      if (Math.abs(err) < 1e-5 || Math.abs(d) < 1e-6) break;
      t = Math.min(1, Math.max(0, t - err / d));
    }
    return ((ay * t + by) * t + cy) * t;
  };
}
const ease = cubicBezier(0.16, 1, 0.3, 1);
const SLIDE_MS = 500;

/* Follow the clicked row toward where it should sit, frame by frame */
function steer(row: HTMLElement, ms: number, desired: (p: number) => number) {
  const t0 = performance.now();
  const step = () => {
    const p = Math.min(1, (performance.now() - t0) / ms);
    const drift = row.getBoundingClientRect().top - desired(p);
    if (Math.abs(drift) > 0.5) window.scrollBy({ top: drift, behavior: "instant" as ScrollBehavior });
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

export default function DirectorsGallery({
  directors,
}: DirectorsGalleryProps) {
  /* One bio open at a time */
  const [openId, setOpenId] = useState<string | null>(null);
  const openRef = useRef<string | null>(null);

  const toggle = useCallback(
    (id: string, row: HTMLElement) => {
      const prevId = openRef.current;
      const next = prevId === id ? null : id;
      openRef.current = next;
      setOpenId(next);

      const start = row.getBoundingClientRect().top;
      const order = (x: string) => directors.findIndex((d) => d.id === x);
      const prevRow =
        prevId && next && order(prevId) < order(id)
          ? document.querySelector<HTMLElement>(`[data-director-row="${prevId}"]`)
          : null;

      if (!prevRow) {
        /* A bio closing below, or none open: keep the name where it was clicked */
        steer(row, 650, () => start);
        return;
      }

      /* A bio closing above: let the clicked name slide up into the space it
         leaves, then nudge the page only as much as the new bio needs to fit */
      const prevBio = (prevRow.nextElementSibling as HTMLElement | null)?.offsetHeight ?? 0;
      const rowH = row.offsetHeight;
      const headerBottom = document.querySelector("header")?.getBoundingClientRect().bottom ?? 0;
      const minTop = Math.max(16, headerBottom + 16);
      let end: number | null = null;

      steer(row, SLIDE_MS + 150, (p) => {
        if (end === null) {
          const bio = row.nextElementSibling as HTMLElement | null;
          if (!bio) return start - prevBio * ease(p); // new bio not mounted yet
          const fit = window.innerHeight - 24 - rowH - bio.scrollHeight;
          end = Math.max(minTop, Math.min(start - prevBio, fit));
        }
        return start + (end - start) * ease(Math.min(1, p * (SLIDE_MS + 150) / SLIDE_MS));
      });
    },
    [directors],
  );

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      className="border-t border-brand-green/10"
    >
      {directors.map((director) => (
        <motion.div key={director.id} variants={itemVariants}>
          <DirectorSlide
            director={director}
            isExpanded={openId === director.id}
            onToggle={(row) => toggle(director.id, row)}
          />
        </motion.div>
      ))}
    </motion.div>
  );
}
