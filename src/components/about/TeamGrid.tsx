"use client";

import { useCallback, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import type { TeamMember } from "@/types";
import { LinkedInIcon } from "@/components/ui/SocialIcons";
import TeamBio from "./TeamBio";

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

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

export default function TeamGrid({ members, variant }: TeamGridProps) {
  const [open, setOpen] = useState<TeamMember | null>(null);
  const close = useCallback(() => setOpen(null), []);
  // The row is centred: fixed-width cards (a fifth of the row on desktop) that wrap
  const layout =
    variant === "row"
      ? "flex flex-wrap justify-center gap-x-6 gap-y-10"
      : variant === "founder"
        ? "grid gap-x-6 gap-y-10 grid-cols-1 sm:grid-cols-2 max-w-3xl"
        : "grid gap-x-6 gap-y-10 grid-cols-2 sm:grid-cols-3 md:grid-cols-4";
  const itemWidth =
    variant === "row"
      ? "w-[calc(50%-12px)] sm:w-[calc((100%-48px)/3)] md:w-[calc((100%-96px)/5)]"
      : "";

  return (
    <>
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      data-no-cursor-grow
      className={layout}
    >
      {members.map((member) => {
        const hasBio = !!member.bio;
        return (
          <motion.div
            key={member.id}
            variants={itemVariants}
            className={`group ${itemWidth}`}
          >
            {/* Photo (opens the bio, if there is one) */}
            <div
              className={`relative overflow-hidden bg-brand-card mb-3 aspect-[3/4] ${hasBio ? "cursor-pointer" : ""}`}
              onClick={hasBio ? () => setOpen(member) : undefined}
            >
              {member.photoUrl ? (
                <Image
                  src={member.photoUrl}
                  alt={member.name}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  sizes={
                    variant === "row"
                      ? "(max-width: 640px) 100vw, (max-width: 768px) 66vw, 40vw"
                      : variant === "founder"
                        ? "(max-width: 640px) 200vw, 50vw"
                        : "(max-width: 640px) 100vw, (max-width: 768px) 66vw, 50vw"
                  }
                  quality={90}
                />
              ) : (
                /* Placeholder until a photo is in */
                <div
                  role="img"
                  aria-label={member.name}
                  className="absolute inset-0 flex items-center justify-center bg-[#c4b494]/35"
                >
                  <span className="text-[clamp(2.5rem,4vw,3.5rem)] uppercase text-brand-green/40 font-[family-name:var(--font-anzeigen)]">
                    {initials(member.name)}
                  </span>
                </div>
              )}
            </div>

            {/* Info */}
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h3 className="mt-1 text-[13px] uppercase tracking-[0.08em] font-medium text-brand-green">
                  {member.name}
                </h3>
                <p className="mt-1 text-[11px] uppercase tracking-[0.08em] font-light text-brand-text-muted">
                  {member.role}
                </p>
                {hasBio && (
                  <button
                    type="button"
                    onClick={() => setOpen(member)}
                    aria-haspopup="dialog"
                    className="tap-target mt-2 text-[11px] uppercase tracking-[0.12em] text-brand-green/70 underline decoration-brand-green/30 underline-offset-4 transition-colors duration-300 hover:text-brand-green hover:decoration-brand-green"
                  >
                    Read bio
                  </button>
                )}
              </div>
              {member.linkedin && (
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${member.name} on LinkedIn`}
                  className="tap-target mt-0.5 shrink-0 text-brand-green/55 transition-colors duration-300 hover:text-brand-green"
                >
                  <LinkedInIcon className="h-[18px] w-[18px]" />
                </a>
              )}
            </div>
          </motion.div>
        );
      })}
    </motion.div>
    <TeamBio member={open} onClose={close} />
    </>
  );
}
