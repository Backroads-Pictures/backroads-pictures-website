"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { TeamMember } from "@/types";
import { LinkedInIcon } from "@/components/ui/SocialIcons";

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

/* The portrait, linked to the bio page when there is one */
function PhotoLink({ href, label, children }: { href?: string; label: string; children: React.ReactNode }) {
  const cls = "relative mb-3 block aspect-[3/4] overflow-hidden bg-brand-card";
  return href ? (
    <Link href={href} aria-label={label} className={cls}>
      {children}
    </Link>
  ) : (
    <div className={cls}>{children}</div>
  );
}

export default function TeamGrid({ members, variant }: TeamGridProps) {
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
            {/* Photo: black and white, colour on hover; it opens the bio page, if there is one */}
            <PhotoLink href={hasBio ? `/${member.id}` : undefined} label={`${member.name}, biography`}>
              {member.photoUrl ? (
                <Image
                  src={member.photoUrl}
                  alt={member.name}
                  fill
                  className="object-cover grayscale transition-[transform,filter] duration-700 ease-out group-hover:scale-105 group-hover:grayscale-0"
                  sizes={
                    variant === "row"
                      ? "(max-width: 640px) 100vw, (max-width: 768px) 66vw, 40vw"
                      : variant === "founder"
                        ? "(max-width: 640px) 200vw, 50vw"
                        : "(max-width: 640px) 100vw, (max-width: 768px) 66vw, 50vw"
                  }
                  quality={80}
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
            </PhotoLink>

            {/* Info: the LinkedIn icon sits beside the name, so the role has the card's full width */}
            <div className="flex items-start justify-between gap-3">
              <h3 className="mt-1 min-w-0 text-[13px] uppercase tracking-[0.08em] font-medium text-brand-green">
                {member.name}
              </h3>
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
            <p className="mt-1 text-[11px] uppercase tracking-[0.08em] font-light text-brand-text-muted">
              {member.role}
            </p>
            {hasBio && (
              <Link
                href={`/${member.id}`}
                aria-label={`Read ${member.name}'s bio`}
                className="tap-target mt-2 inline-block text-[11px] uppercase tracking-[0.12em] text-brand-green/70 underline decoration-brand-green/30 underline-offset-4 transition-colors duration-300 hover:text-brand-green hover:decoration-brand-green"
              >
                Read bio
              </Link>
            )}
          </motion.div>
        );
      })}
    </motion.div>
    </>
  );
}
