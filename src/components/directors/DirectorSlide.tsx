"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import type { Director } from "@/types";
import { useIsTouch } from "@/lib/device";

const slideVariants = {
  initial: { width: 0 },
  open: {
    width: "auto",
    transition: { duration: 0.4, ease: [0.23, 1, 0.32, 1] as const },
  },
  closed: {
    width: 0,
    transition: { duration: 0.35, ease: [0.23, 1, 0.32, 1] as const },
  },
};

interface DirectorSlideProps {
  director: Director;
  isExpanded: boolean;
  onToggle: (row: HTMLElement) => void;
}

export default function DirectorSlide({ director, isExpanded, onToggle }: DirectorSlideProps) {
  const [isHovered, setIsHovered] = useState(false);
  /* Phones can't hover to reveal the headshot, so it opens with the bio */
  const touch = useIsTouch();

  const nameParts = director.name.split(" ");
  const firstName = nameParts[0];
  const lastName = nameParts.slice(1).join(" ");
  const hasBio = director.bio.length > 0;

  return (
    <div className="border-b border-brand-green/10">
      {/* ── name row ── */}
      <div
        data-director-row={director.id}
        className={`flex items-center justify-center gap-3 md:gap-5 py-3 md:py-5 ${
          hasBio ? "cursor-pointer" : ""
        }`}
        onMouseEnter={() => !touch && setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={hasBio ? (e) => onToggle(e.currentTarget) : undefined}
      >
        <span className="text-[clamp(2rem,5.5vw,5rem)] font-semibold leading-none tracking-[-0.035em] text-brand-green">
          {firstName}
        </span>

        <motion.div
          variants={slideVariants}
          animate={isHovered ? "open" : "closed"}
          initial="initial"
          className="overflow-hidden flex items-center justify-center"
        >
          <div className="relative w-[120px] h-[80px] md:w-[180px] md:h-[120px] rounded-sm overflow-hidden flex-shrink-0">
            <Image
              src={director.headshotUrl}
              alt={director.name}
              fill
              className="object-cover"
              style={{ objectPosition: director.objectPosition || "50% 0%" }}
              sizes="180px"
              quality={90}
            />
          </div>
        </motion.div>

        <span className="text-[clamp(2rem,5.5vw,5rem)] font-semibold leading-none tracking-[-0.035em] text-brand-green">
          {lastName}
        </span>
      </div>

      {/* ── expandable bio ── */}
      <AnimatePresence>
        {isExpanded && hasBio && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{
              height: "auto",
              opacity: 1,
              transition: {
                height: {
                  duration: 0.5,
                  ease: [0.16, 1, 0.3, 1] as const,
                },
                opacity: { duration: 0.4, delay: 0.1 },
              },
            }}
            exit={{
              height: 0,
              opacity: 0,
              transition: {
                height: {
                  duration: 0.4,
                  ease: [0.16, 1, 0.3, 1] as const,
                },
                opacity: { duration: 0.2 },
              },
            }}
            className="overflow-hidden"
          >
            <div className="max-w-2xl mx-auto pb-8 pt-2 px-4 text-center">
              {touch && (
                <div className="relative mx-auto mb-5 aspect-[4/5] w-40 overflow-hidden rounded-sm">
                  <Image
                    src={director.headshotUrl}
                    alt={director.name}
                    fill
                    className="object-cover"
                    style={{ objectPosition: director.objectPosition || "50% 0%" }}
                    sizes="160px"
                    quality={90}
                  />
                </div>
              )}
              <p className="text-xs uppercase tracking-[0.2em] text-brand-text-muted font-[family-name:var(--font-anzeigen)] mb-4">
                {director.title}
              </p>
              {director.bio.split("\n\n").map((paragraph, i) => (
                <p
                  key={i}
                  className="text-base text-brand-text-muted leading-relaxed mb-3 last:mb-0"
                >
                  {paragraph}
                </p>
              ))}
              {director.socialLinks?.website && (
                <a
                  href={director.socialLinks.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="group mt-6 inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.14em] font-medium text-brand-green hover:text-[#606c38] transition-colors duration-300"
                >
                  {director.socialLinks.website.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
                  <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    &#8599;
                  </span>
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
