"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ctaClass, labelClass } from "./styles";
import UnderlineCenter from "@/components/fancy/UnderlineCenter";

/*
 * Shared type for Work With Us and About.
 *   Label   — small uppercase sans, quiet
 *   Heading — tall condensed uppercase (Anzeigen) with an olive rule on the left
 *   Lede    — one light line of body copy
 *   CtaLink — small uppercase link with an arrow
 */

export function Reveal({
  children,
  className,
  delay = 0,
  style,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  style?: React.CSSProperties;
}) {
  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}


export function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <p className={`${labelClass} mb-5 ${className}`}>{children}</p>;
}

const headingSizes = {
  xl: "text-[clamp(3.5rem,8.5vw,9rem)]",
  lg: "text-[clamp(2.75rem,5.4vw,6rem)]",
  md: "text-[clamp(2.5rem,4.2vw,4.25rem)]",
};

export function Heading({
  children,
  as: Tag = "h2",
  size = "lg",
  className = "",
  tone = "green",
}: {
  children: React.ReactNode;
  as?: "h1" | "h2" | "h3" | "p";
  size?: keyof typeof headingSizes;
  className?: string;
  tone?: "green" | "cream";
}) {
  return (
    <div className={`flex gap-4 md:gap-6 ${className}`}>
      <span aria-hidden className={`w-[2px] shrink-0 ${tone === "cream" ? "bg-brand-cream/60" : "bg-[#606c38]"}`} />
      <Tag
        className={`${headingSizes[size]} leading-[0.86] uppercase font-[family-name:var(--font-anzeigen)] ${
          tone === "cream" ? "text-brand-cream" : "text-brand-green"
        } [text-wrap:pretty] [word-spacing:-0.06em]`}
      >
        {children}
      </Tag>
    </div>
  );
}

export function Lede({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`text-lg md:text-[20px] leading-[1.6] font-light text-brand-text max-w-xl ${className}`}>
      {children}
    </p>
  );
}

export function CtaLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className={ctaClass}>
      <UnderlineCenter>{children}</UnderlineCenter>
      <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
        &rarr;
      </span>
    </Link>
  );
}
