"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

const navItems = [
  { label: "Work", href: "/work" },
  { label: "Clients", href: "/clients" },
  { label: "Directors", href: "/directors" },
  { label: "About", href: "/about" },
  { label: "Work With Us", href: "/work-with-us" },
];

/* ── animation variants ────────────────────────────────── */

const menuVariants = {
  initial: { height: 0 },
  enter: {
    height: "100dvh",
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
  },
  exit: {
    height: 0,
    transition: {
      duration: 0.5,
      delay: 0.25,
      ease: [0.76, 0, 0.24, 1] as const,
    },
  },
};

const charVariants = {
  initial: { opacity: 0, y: 30 },
  enter: (delays: number[]) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: delays[0],
      ease: [0.16, 1, 0.3, 1] as const,
    },
  }),
  exit: (delays: number[]) => ({
    opacity: 0,
    y: 15,
    transition: { duration: 0.25, delay: delays[1] },
  }),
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
  initial: { opacity: 0, y: 10 },
  enter: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      delay: 0.5,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
  exit: { opacity: 0, transition: { duration: 0.15 } },
};

/* ── component ─────────────────────────────────────────── */

interface FullscreenNavProps {
  onClose: () => void;
}

export default function FullscreenNav({ onClose }: FullscreenNavProps) {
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
      variants={menuVariants}
      initial="initial"
      animate="enter"
      exit="exit"
      className="fixed inset-x-0 top-0 z-30 bg-brand-green-raw overflow-hidden"
    >
      {/* Scrolls only if a screen is ever too short for the list */}
      <div className="h-dvh flex flex-col overflow-y-auto overscroll-contain px-safe pt-28 pb-safe md:pb-10 short:pt-20 short:pb-4">
        {/* ── links ── */}
        <nav className="flex flex-col gap-1 md:gap-3 short:gap-0 flex-1">
          {navItems.map((item, index) => (
            <Link key={item.href} href={item.href} onClick={onClose}>
              <motion.p
                onMouseOver={() =>
                  setSelectedLink({ isActive: true, index })
                }
                onMouseLeave={() =>
                  setSelectedLink({ isActive: false, index })
                }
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
      </div>
    </motion.div>
  );
}
