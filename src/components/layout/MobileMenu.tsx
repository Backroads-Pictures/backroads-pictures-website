"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { NavLink } from "@/types";

interface MobileMenuProps {
  links: NavLink[];
  onClose: () => void;
  isOverDark?: boolean;
}

const containerVariants = {
  closed: {
    opacity: 0,
    transition: {
      staggerChildren: 0.03,
      staggerDirection: -1 as const,
      when: "afterChildren" as const,
    },
  },
  open: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.05,
    },
  },
};

const itemVariants = {
  closed: { opacity: 0, y: -8 },
  open: { opacity: 1, y: 0 },
};

export default function MobileMenu({ links, onClose, isOverDark = false }: MobileMenuProps) {
  // Cream text over dark backgrounds, green text over light backgrounds
  const linkColor = isOverDark
    ? "text-brand-cream hover:text-brand-cream/80"
    : "text-brand-green hover:text-brand-green-light";

  return (
    <motion.div
      initial="closed"
      animate="open"
      exit="closed"
      variants={containerVariants}
      className="fixed top-20 left-6 md:left-10 z-30"
    >
      <nav className="flex flex-col items-start gap-0.5">
        {links.map((link) => (
          <motion.div key={link.href} variants={itemVariants}>
            <Link
              href={link.href}
              onClick={onClose}
              className={`block text-sm uppercase tracking-[0.15em] font-medium py-1.5 transition-all duration-200 ease-out hover:translate-x-1 font-[family-name:var(--font-anzeigen)] ${linkColor}`}
            >
              {link.label}
            </Link>
          </motion.div>
        ))}
      </nav>
    </motion.div>
  );
}
