"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useIntro } from "@/providers/IntroProvider";
import MobileMenu from "./MobileMenu";
import type { NavLink } from "@/types";

const navLinks: NavLink[] = [
  { label: "Work", href: "/work" },
  { label: "Clients", href: "/clients" },
  { label: "Directors", href: "/directors" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [isOverLight, setIsOverLight] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const { hasPlayed } = useIntro();
  const menuRef = useRef<HTMLDivElement>(null);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const heroSection = document.querySelector("[data-hero]");
    if (!heroSection) {
      // No hero on this page — always light theme
      const frame = requestAnimationFrame(() => setIsOverLight(true));
      return () => cancelAnimationFrame(frame);
    }

    const handleScroll = () => {
      const currentY = window.scrollY;
      const heroBottom = heroSection.getBoundingClientRect().bottom;
      const pastHero = heroBottom <= 80;

      // Switch color theme when past hero
      setIsOverLight(pastHero);

      // Auto-hide: only when past the hero section
      if (pastHero) {
        // Scrolling down → hide, scrolling up → show
        setIsHidden(currentY > lastScrollY.current && currentY - lastScrollY.current > 5);
      } else {
        setIsHidden(false);
      }

      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menu when clicking outside
  useEffect(() => {
    if (!isMenuOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMenuOpen]);

  // When menu is open, always use cream (overlay darkens everything)
  const showDark = isOverLight && !isMenuOpen;
  const textColor = showDark ? "text-brand-green" : "text-brand-cream";
  const logoSrc = showDark ? "/images/logo-green.png" : "/images/logo-cream.png";

  return (
    <>
      <motion.header
        initial={{ opacity: 0 }}
        animate={{ opacity: hasPlayed ? 1 : 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          showDark
            ? "bg-brand-bg/80 backdrop-blur-md shadow-sm"
            : "bg-transparent"
        } ${isHidden && !isMenuOpen ? "-translate-y-full" : "translate-y-0"}`}
      >
        <div className="relative mx-auto flex h-20 max-w-[1600px] items-center justify-center px-6 md:px-10">
          {/* Logo — centered */}
          <Link href="/" className="relative z-50">
            <div data-header-logo>
              <Image
                src={logoSrc}
                alt="Backroads Pictures"
                width={200}
                height={166}
                priority
                className="h-14 w-auto transition-opacity duration-300"
              />
            </div>
          </Link>

          {/* Menu button — top left */}
          <div ref={menuRef} className="absolute left-6 md:left-10 z-50">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="flex items-center gap-2"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            >
              <span
                className={`text-sm uppercase tracking-[0.15em] font-medium transition-colors duration-500 font-[family-name:var(--font-anzeigen)] ${textColor}`}
              >
                {isMenuOpen ? "Close" : "Menu"}
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Darken overlay when menu is open */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/30 z-30"
            onClick={() => setIsMenuOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Dropdown Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <MobileMenu
            links={navLinks}
            onClose={() => setIsMenuOpen(false)}
            isOverDark={true}
          />
        )}
      </AnimatePresence>
    </>
  );
}
