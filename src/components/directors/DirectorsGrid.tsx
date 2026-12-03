"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import type { Director } from "@/types";

interface DirectorsGridProps {
  directors: Director[];
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export default function DirectorsGrid({ directors }: DirectorsGridProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleBio = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10 lg:gap-x-8 lg:gap-y-14"
    >
      {directors.map((director) => {
        const hasBio = director.bio.length > 0;
        const isExpanded = expandedId === director.id;

        return (
          <motion.div key={director.id} variants={itemVariants}>
            {/* Card */}
            <div
              className={`group relative overflow-hidden rounded-sm bg-brand-card ${
                hasBio ? "cursor-pointer" : ""
              }`}
              onClick={hasBio ? () => toggleBio(director.id) : undefined}
            >
              {/* Portrait */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={director.headshotUrl}
                  alt={director.name}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  style={{ objectPosition: director.objectPosition || "50% 0%" }}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  unoptimized
                />

                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* "Read Bio" indicator for directors with bios */}
                {hasBio && (
                  <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-white/80 font-[family-name:var(--font-anzeigen)]">
                      {isExpanded ? "Close" : "Read Bio"}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Info below card */}
            <div className="mt-4">
              <h3 className="text-base lg:text-lg font-semibold text-brand-green font-[family-name:var(--font-garamond)]">
                {director.name}
              </h3>
              <p className="text-xs text-brand-text-muted font-[family-name:var(--font-anzeigen)] mt-1 tracking-wide uppercase">
                {director.title}
              </p>
            </div>

            {/* Expandable bio */}
            <AnimatePresence>
              {isExpanded && hasBio && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{
                    height: "auto",
                    opacity: 1,
                    transition: {
                      height: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
                      opacity: { duration: 0.4, delay: 0.1 },
                    },
                  }}
                  exit={{
                    height: 0,
                    opacity: 0,
                    transition: {
                      height: { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const },
                      opacity: { duration: 0.2 },
                    },
                  }}
                  className="overflow-hidden"
                >
                  <div className="pt-4 pb-2">
                    {director.bio.split("\n\n").map((paragraph, i) => (
                      <p
                        key={i}
                        className="text-base text-brand-text-muted leading-relaxed font-[family-name:var(--font-garamond)] mb-3 last:mb-0"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
