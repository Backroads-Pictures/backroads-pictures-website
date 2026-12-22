"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

const navItems = [
  { label: "Work", href: "/work" },
  { label: "Clients", href: "/clients" },
  { label: "Directors", href: "/directors" },
  { label: "About", href: "/about" },
  { label: "Impact", href: "/impact" },
  { label: "Work With Us", href: "/work-with-us" },
];

/* ── animation variants ────────────────────────────────
   Everything here animates `transform`, `opacity` or `filter` as whole
   values, which the browser runs on the GPU. A busy phone (a page loading
   underneath, a video starting) can't make the menu stutter. */

const EASE_OUT = [0.16, 1, 0.3, 1] as const;
const EASE_IN_OUT = [0.76, 0, 0.24, 1] as const;

/* The panel drops down like a curtain: the panel slides in from above while
   its contents slide the other way by the same amount, so the words stay
   put and the edge sweeps over them (same look as growing its height, with
   no layout work on every frame). */
/* `instant` (from AnimatePresence in the header) is set when a link to
   another page was tapped: the page transition is covering the screen, so
   the menu just disappears under it instead of animating at the same time. */
const gone = { opacity: 0, transition: { duration: 0 } };
const curtain = (from: string) => ({
  initial: { transform: `translateY(${from})` },
  enter: {
    transform: "translateY(0%)",
    transition: { duration: 0.8, ease: EASE_OUT },
  },
  exit: (instant?: boolean) =>
    instant
      ? gone
      : {
          transform: `translateY(${from})`,
          transition: { duration: 0.5, delay: 0.25, ease: EASE_IN_OUT },
        },
});
const panelVariants = curtain("-100%");
const contentVariants = curtain("100%");

const charVariants = {
  initial: { opacity: 0, transform: "translateY(30px)" },
  enter: (delays: number[]) => ({
    opacity: 1,
    transform: "translateY(0px)",
    transition: {
      duration: 0.6,
      delay: delays[0],
      ease: EASE_OUT,
    },
  }),
  exit: (delays: number[] | boolean) =>
    Array.isArray(delays)
      ? { opacity: 0, transform: "translateY(15px)", transition: { duration: 0.25, delay: delays[1] } }
      : gone,
};

const blurVariants = {
  open: {
    filter: "blur(3px)",
    opacity: 0.25,
    transition: { duration: 0.3 },
  },
  closed: {
    filter: "blur(0px)",
    opacity: 1,
    transition: { duration: 0.3 },
  },
};

const footerVariants = {
  initial: { opacity: 0, transform: "translateY(10px)" },
  enter: {
    opacity: 1,
    transform: "translateY(0px)",
    transition: {
      duration: 0.5,
      delay: 0.5,
      ease: EASE_OUT,
    },
  },
  exit: { opacity: 0, transition: { duration: 0.15 } },
};

/* ── component ─────────────────────────────────────────── */

interface FullscreenNavProps {
  /** Close with the curtain animation (Close button, or a link to this page) */
  onClose: () => void;
}

export default function FullscreenNav({ onClose }: FullscreenNavProps) {
  const pathname = usePathname();
  const [selectedLink, setSelectedLink] = useState({
    isActive: false,
    index: 0,
  });

  const getChars = (word: string, linkIndex: number) =>
    word.split("").map((char, i) => (
      <motion.span
        key={`${char}-${i}`}
        custom={[linkIndex * 0.06 + i * 0.025, (word.length - i) * 0.01]}
        variants={charVariants}
        initial="initial"
        animate="enter"
        exit="exit"
        className="inline-block"
      >
        {char === " " ? "\u00A0" : char}
      </motion.span>
    ));

  return (
    <motion.div
      variants={panelVariants}
      initial="initial"
      animate="enter"
      exit="exit"
      className="fixed inset-x-0 top-0 z-30 h-dvh bg-brand-green-raw overflow-hidden"
    >
      {/* Scrolls only if a screen is ever too short for the list */}
      <motion.div
        variants={contentVariants}
        className="h-dvh flex flex-col overflow-y-auto overscroll-contain px-safe pt-28 pb-safe md:pb-10 short:pt-20 short:pb-4"
      >
        {/* ── links ── */}
        <nav className="flex flex-col gap-1 md:gap-3 short:gap-0 flex-1">
          {navItems.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              /* Another page: the page transition takes over and the menu is
                 removed under it. This page: just close. */
              onClick={() => {
                if (item.href === pathname) onClose();
              }}
            >
              <motion.p
                /* Dim the other links on mouse hover only: a tap on a phone
                   would otherwise blur them just as the page changes */
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") setSelectedLink({ isActive: true, index });
                }}
                onPointerLeave={(e) => {
                  if (e.pointerType === "mouse") setSelectedLink({ isActive: false, index });
                }}
                variants={blurVariants}
                animate={
                  selectedLink.isActive && selectedLink.index !== index
                    ? "open"
                    : "closed"
                }
                className="text-[clamp(2.5rem,6vw,5.5rem)] short:text-[min(2.5rem,9svh)] font-semibold leading-[1.05] tracking-[-0.035em] text-brand-cream cursor-pointer"
              >
                {getChars(item.label, index)}
              </motion.p>
            </Link>
          ))}
        </nav>

        {/* ── footer ── */}
        <motion.div
          variants={footerVariants}
          initial="initial"
          animate="enter"
          exit="exit"
          className="flex gap-8"
        >
          {[
            {
              label: "Instagram",
              href: "https://www.instagram.com/backroadspictures/",
            },
            {
              label: "Vimeo",
              href: "https://vimeo.com/backroadspictures",
            },
            {
              label: "YouTube",
              href: "https://www.youtube.com/@backroadspictures",
            },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="tap-target text-xs uppercase tracking-[0.15em] text-brand-cream/50 hover:text-brand-cream transition-colors duration-300 font-[family-name:var(--font-anzeigen)]"
            >
              {s.label}
            </a>
          ))}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
