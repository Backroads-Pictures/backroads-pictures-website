"use client";

import { motion } from "framer-motion";
import { setTheme, useTheme } from "@/lib/theme";

/*
 * Light / dark switch for the header, after motion.dev's animate-layout
 * toggle: a pill whose handle springs from one end to the other.
 */

const SPRING = { type: "spring", visualDuration: 0.25, bounce: 0.25 } as const;

const Sun = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className="h-3 w-3" aria-hidden>
    <circle cx="12" cy="12" r="4.2" fill="currentColor" stroke="none" />
    <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" />
  </svg>
);
const Moon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-3 w-3" aria-hidden>
    <path d="M20.5 14.6A8.5 8.5 0 0 1 9.4 3.5a8.5 8.5 0 1 0 11.1 11.1z" />
  </svg>
);

export default function ThemeToggle({ tone }: { tone: "green" | "cream" }) {
  const dark = useTheme() === "dark";
  const green = tone === "green";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label="Dark view"
      title={dark ? "Switch to light view" : "Switch to dark view"}
      onClick={() => setTheme(dark ? "light" : "dark")}
      className={`tap-target flex h-7 w-[52px] items-center rounded-full p-[3px] transition-colors duration-500 ${green ? "bg-brand-green/12 hover:bg-brand-green/20" : "bg-brand-cream/20 hover:bg-brand-cream/30"}`}
    >
      {/* The handle slides by a fixed distance (52 − 2×3 padding − 22).
          A plain move rather than a layout animation, which would measure
          the header on every re-render (menu, scrolling past the hero). */}
      <motion.span
        initial={false}
        animate={{ x: dark ? 24 : 0 }}
        transition={SPRING}
        className={`flex h-[22px] w-[22px] items-center justify-center rounded-full transition-colors duration-500 ${
          green ? "bg-brand-green text-brand-bg" : "bg-brand-cream text-black"
        }`}
      >
        {dark ? <Moon /> : <Sun />}
      </motion.span>
    </button>
  );
}
