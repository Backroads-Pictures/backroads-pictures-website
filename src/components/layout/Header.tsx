"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useIntro } from "@/providers/IntroProvider";
import FullscreenNav from "./FullscreenNav";
import ThemeToggle from "./ThemeToggle";
import { useTheme } from "@/lib/theme";

export default function Header() {
  const [isOverLight, setIsOverLight] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  /* Set when the menu should vanish without its exit animation (see below) */
  const [exitInstantly, setExitInstantly] = useState(false);
  const { hasPlayed, introResolved } = useIntro();
  const pathname = usePathname();
  const isDeck = pathname === "/capabilities";
  /* Work section is black, so the header always uses its dark (cream) style there */
  const isCinematic = pathname === "/work" || pathname.startsWith("/work/");
  const dark = useTheme() === "dark";

  /* ── scroll-based theme detection ──
     Dark style while the home hero video, or any section marked
     data-header-dark, sits under the header; light style everywhere else. */
  useEffect(() => {
    if (isDeck) return;

    let raf = 0;
    let last: boolean | null = null;
    const check = () => {
      raf = 0;
      const probe = 40; // middle of the 80px header
      const hero = document.querySelector("[data-hero]");
      const overHero = hero ? hero.getBoundingClientRect().bottom > 80 : false;
      const overDark = Array.from(document.querySelectorAll("[data-header-dark]")).some((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= probe && r.bottom >= probe;
      });
      const next = !(overHero || overDark);
      if (next !== last) {
        last = next;
        setIsOverLight(next);
      }
    };
    const handleScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    check();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(raf);
    };
  }, [isDeck, pathname]);

  /* ── menu → another page ──
     Tapping a menu link starts the page transition, which covers the screen
     before the route changes. The menu stays still under it, and once the
     route has changed it is removed at once, so the menu's exit and the
     transition never animate at the same time. */
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    if (isMenuOpen) {
      setIsMenuOpen(false);
      setExitInstantly(true);
    }
  }

  const toggleMenu = () => {
    setExitInstantly(false);
    setIsMenuOpen((open) => !open);
  };

  /* ── lock body scroll when nav is open ── */
  useEffect(() => {
    if (isDeck) return;
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen, isDeck]);

  /* Hide on capabilities page — it has its own DeckNav */
  if (isDeck) return null;

  /* Dark view is dark everywhere, so the header keeps its light-on-dark style */
  const showDark = isOverLight && !isMenuOpen && !isCinematic && !dark;
  const textColor = showDark ? "text-brand-green" : "text-brand-cream";

  return (
    <>
      <motion.header
        initial={{ opacity: 0 }}
        animate={{ opacity: introResolved && hasPlayed ? 1 : 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-40 transition-[background-color,border-color,box-shadow] duration-500 ${
          isMenuOpen
            ? "bg-transparent"
            : showDark
              ? "bg-brand-bg/80 backdrop-blur-md shadow-sm"
              : /* over the hero video: dark frosted bar so the cream logo and menu stay readable */
                "bg-brand-dark-deep/25 backdrop-blur-md border-b border-brand-cream/10"
        }`}
      >
        <div className="relative mx-auto flex h-20 max-w-[1600px] items-center justify-center px-safe">
          {/* Logo — centered */}
          <Link
            href="/"
            className="relative z-50"
            onClick={() => {
              /* Home is another page: the menu goes under the transition */
              if (pathname === "/") setIsMenuOpen(false);
            }}
          >
            {/* Both colours are loaded up front and cross-faded, so passing the
                hero never waits on an image download mid-scroll */}
            <div data-header-logo className="relative">
              <Image
                src="/images/logo-cream.png"
                alt="Backroads Pictures"
                width={200}
                height={166}
                priority
                sizes="68px"
                className={`h-14 w-auto transition-opacity duration-300 ${showDark ? "opacity-0" : "opacity-100"}`}
              />
              <Image
                src="/images/logo-green.png"
                alt=""
                aria-hidden
                width={200}
                height={166}
                priority
                sizes="68px"
                className={`absolute inset-0 h-14 w-auto transition-opacity duration-300 ${showDark ? "opacity-100" : "opacity-0"}`}
              />
            </div>
          </Link>

          {/* Menu / Close button — top left */}
          <div className="absolute left-[max(1.5rem,env(safe-area-inset-left))] md:left-[max(2.5rem,env(safe-area-inset-left))] z-50">
            <button
              onClick={toggleMenu}
              className="tap-target flex items-center gap-2"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            >
              <div className="relative h-[18px] overflow-hidden">
                <motion.span
                  initial={false}
                  animate={{ transform: isMenuOpen ? "translateY(-18px)" : "translateY(0px)" }}
                  transition={{
                    duration: 0.4,
                    ease: [0.16, 1, 0.3, 1] as const,
                  }}
                  className={`block text-sm leading-[18px] uppercase tracking-[0.15em] font-medium font-[family-name:var(--font-anzeigen)] ${textColor} transition-colors duration-500`}
                >
                  Menu
                </motion.span>
                <motion.span
                  initial={false}
                  animate={{ transform: isMenuOpen ? "translateY(-18px)" : "translateY(0px)" }}
                  transition={{
                    duration: 0.4,
                    ease: [0.16, 1, 0.3, 1] as const,
                  }}
                  className={`block text-sm leading-[18px] uppercase tracking-[0.15em] font-medium font-[family-name:var(--font-anzeigen)] ${textColor} transition-colors duration-500`}
                >
                  Close
                </motion.span>
              </div>
            </button>
          </div>

          {/* Light / dark view — top right */}
          <div className="absolute right-[max(1.5rem,env(safe-area-inset-right))] md:right-[max(2.5rem,env(safe-area-inset-right))] z-50">
            <ThemeToggle tone={showDark ? "green" : "cream"} />
          </div>
        </div>
      </motion.header>

      {/* Fullscreen Nav Overlay */}
      <AnimatePresence mode="wait" custom={exitInstantly || undefined}>
        {isMenuOpen && <FullscreenNav onClose={() => setIsMenuOpen(false)} />}
      </AnimatePresence>
    </>
  );
}
