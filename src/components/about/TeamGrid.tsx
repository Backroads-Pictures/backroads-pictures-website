"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { TeamMember } from "@/types";

interface TeamGridProps {
  members: TeamMember[];
  variant: "founder" | "team" | "row";
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export default function TeamGrid({ members, variant }: TeamGridProps) {
  const gridCols =
    variant === "row"
      ? "grid-cols-2 sm:grid-cols-3 md:grid-cols-5"
      : variant === "founder"
        ? "grid-cols-1 sm:grid-cols-2 max-w-3xl"
        : "grid-cols-2 sm:grid-cols-3 md:grid-cols-4";

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      data-no-cursor-grow
      className={`grid gap-x-6 gap-y-10 ${gridCols}`}
    >
      {members.map((member) => {
        /* Lukas's photo has white borders baked in — scale up to crop into the portrait */
        const needsCrop = member.id === "lukas-olesinski";

        return (
          <motion.div key={member.id} variants={itemVariants} className="group">
            {/* Photo */}
            <div className="relative overflow-hidden rounded-sm bg-brand-card mb-3 aspect-[3/4]">
              <Image
                src={member.photoUrl}
                alt={member.name}
                fill
                className={`object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
                  needsCrop ? "scale-[1.5]" : ""
                }`}
                sizes={
                  variant === "row"
                    ? "(max-width: 640px) 50vw, (max-width: 768px) 33vw, 20vw"
                    : variant === "founder"
                      ? "(max-width: 640px) 100vw, 50vw"
                      : "(max-width: 640px) 50vw, (max-width: 768px) 33vw, 25vw"
                }
                unoptimized
              />
            </div>

            {/* Info */}
            <h3 className="text-sm font-semibold text-brand-green font-[family-name:var(--font-garamond)]">
              {member.name}
            </h3>
            <p className="text-xs text-brand-text-muted font-[family-name:var(--font-anzeigen)] mt-0.5 tracking-wide">
              {member.role}
            </p>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
