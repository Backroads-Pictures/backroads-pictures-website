"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import type { Project, Deck } from "@/types";
import VideoPlayer from "@/components/video/VideoPlayer";
import LetterSwap from "@/components/fancy/LetterSwap";

interface DeckPageProps {
  deck: Deck;
  project: Project;
}

const ease = [0.16, 1, 0.3, 1] as [number, number, number, number];

const sectionVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const staggerItem = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease },
  },
};

/* Laurel wreath SVG for festival selections */
function Laurel({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Left branch */}
      <g>
        <path
          d="M52 95c-2-8-6-15-12-20 8 2 14 9 16 17"
          fill="currentColor"
          opacity="0.9"
        />
        <path
          d="M48 82c-4-7-10-12-17-15 8 0 16 5 20 13"
          fill="currentColor"
          opacity="0.85"
        />
        <path
          d="M42 70c-5-5-12-9-19-10 8-1 17 2 22 9"
          fill="currentColor"
          opacity="0.8"
        />
        <path
          d="M38 58c-6-4-14-6-21-5 7-3 16-2 23 4"
          fill="currentColor"
          opacity="0.75"
        />
        <path
          d="M36 46c-7-3-15-3-22-1 6-4 15-5 23-1"
          fill="currentColor"
          opacity="0.7"
        />
        <path
          d="M36 34c-7-1-15 1-21 5 5-6 13-9 22-7"
          fill="currentColor"
          opacity="0.65"
        />
        <path
          d="M40 24c-6 1-12 5-16 11 3-7 10-12 18-13"
          fill="currentColor"
          opacity="0.6"
        />
      </g>
      {/* Right branch */}
      <g>
        <path
          d="M68 95c2-8 6-15 12-20-8 2-14 9-16 17"
          fill="currentColor"
          opacity="0.9"
        />
        <path
          d="M72 82c4-7 10-12 17-15-8 0-16 5-20 13"
          fill="currentColor"
          opacity="0.85"
        />
        <path
          d="M78 70c5-5 12-9 19-10-8-1-17 2-22 9"
          fill="currentColor"
          opacity="0.8"
        />
        <path
          d="M82 58c6-4 14-6 21-5-7-3-16-2-23 4"
          fill="currentColor"
          opacity="0.75"
        />
        <path
          d="M84 46c7-3 15-3 22-1-6-4-15-5-23-1"
          fill="currentColor"
          opacity="0.7"
        />
        <path
          d="M84 34c7-1 15 1 21 5-5-6-13-9-22-7"
          fill="currentColor"
          opacity="0.65"
        />
        <path
          d="M80 24c6 1 12 5 16 11-3-7-10-12-18-13"
          fill="currentColor"
          opacity="0.6"
        />
      </g>
    </svg>
  );
}

export default function DeckPage({ deck, project }: DeckPageProps) {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  const heroImage = deck.images[0] || project.thumbnailUrl;

  return (
    <div className="min-h-svh bg-brand-deck-bg text-brand-cream font-[family-name:var(--font-garamond)]">
      {/* Back link */}
      <div className="fixed top-0 left-0 right-0 z-50 px-safe py-5 bg-gradient-to-b from-brand-deck-bg via-brand-deck-bg/80 to-transparent md:bg-none">
        <Link
          href="/work"
          className="tap-target inline-flex items-center gap-2 text-sm uppercase tracking-[0.15em] text-brand-cream/60 hover:text-brand-sand transition-colors duration-300 font-[family-name:var(--font-anzeigen)]"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="h-4 w-4"
          >
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          Back to Work
        </Link>
      </div>

      {/* Hero Section */}
      <section ref={heroRef} data-track-section="title" data-track-label="Title" className="relative h-svh flex items-center justify-center overflow-hidden">
        {/* Background image with parallax */}
        <motion.div
          style={{ scale: heroScale }}
          className="absolute inset-0"
        >
          <Image
            src={heroImage}
            alt={project.title}
            fill
            className="object-cover"
            sizes="(max-width: 767px) 300vw, 100vw"
            quality={80}
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-deck-bg/60 via-brand-deck-bg/30 to-brand-deck-bg" />
        </motion.div>

        {/* Hero content */}
        <motion.div
          style={{ opacity: heroOpacity }}
          className="relative z-10 text-center px-6 max-w-4xl"
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-sm uppercase tracking-[0.25em] text-brand-sand mb-4 font-[family-name:var(--font-anzeigen)]"
          >
            {deck.headline}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 font-[family-name:var(--font-anzeigen)]"
          >
            {project.title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-lg md:text-xl text-brand-cream/60 tracking-wide"
          >
            {deck.subtitle}
          </motion.p>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-6 h-10 rounded-full border-2 border-brand-cream/30 flex items-start justify-center pt-2"
          >
            <div className="w-1 h-2 rounded-full bg-brand-cream/50" />
          </motion.div>
        </motion.div>
      </section>

      {/* Video Embed */}
      <motion.section
        data-track-section="film"
        data-track-label="Film"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="px-6 md:px-10 py-16 md:py-24"
      >
        <div className="mx-auto max-w-5xl">
          <VideoPlayer
            provider={project.videoProvider === "youtube" ? "youtube" : "vimeo"}
            videoId={project.videoId ?? ""}
            videoHash={project.videoHash}
            title={project.title}
            poster={project.thumbnailUrl}
            className="shadow-2xl ring-1 ring-brand-cream/10"
          />
        </div>
      </motion.section>

      {/* The Story */}
      <motion.section
        data-track-section="story"
        data-track-label="The Story"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="px-6 md:px-10 py-16 md:py-24"
      >
        <div className="mx-auto max-w-3xl">
          <h2 className="text-sm uppercase tracking-[0.25em] text-brand-sand mb-10 font-[family-name:var(--font-anzeigen)]">
            The Story
          </h2>
          <div className="space-y-6">
            {deck.synopsis.split("\n\n").map((paragraph, idx) => (
              <p
                key={idx}
                className="text-lg md:text-xl leading-relaxed text-brand-cream/80"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Frame Grabs Gallery */}
      {deck.frameGrabs && deck.frameGrabs.length > 0 && (
        <motion.section
          data-track-section="frames"
          data-track-label="Frame Grabs"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="py-16 md:py-24"
        >
          <h2 className="text-sm uppercase tracking-[0.25em] text-brand-sand mb-10 px-6 md:px-10 font-[family-name:var(--font-anzeigen)]">
            Frame Grabs
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-0">
            {deck.frameGrabs.map((src, idx) => (
              <div key={idx} className="relative aspect-[2/1] overflow-hidden">
                <Image
                  src={src}
                  alt={`${project.title} frame grab ${idx + 1}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, 25vw"
                  quality={80}
                />
              </div>
            ))}
          </div>
        </motion.section>
      )}

      {/* Why This Story Matters */}
      {deck.whyItMatters && (
        <motion.section
          data-track-section="why"
          data-track-label="Why This Story Matters"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="px-6 md:px-10 py-16 md:py-24"
        >
          <div className="mx-auto max-w-5xl">
            <div className="relative rounded-2xl bg-brand-cream/[0.04] border border-brand-cream/[0.08] p-8 md:p-14">
              <h2 className="text-sm uppercase tracking-[0.25em] text-brand-sand mb-10 font-[family-name:var(--font-anzeigen)]">
                Why This Story Matters
              </h2>
              <div className="space-y-6">
                {deck.whyItMatters.split("\n\n").map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-lg md:text-xl leading-relaxed text-brand-cream/80"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </motion.section>
      )}

      {/* The Team */}
      {deck.team.length > 0 && (
        <motion.section
          data-track-section="team"
          data-track-label="The Team"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="px-6 md:px-10 py-16 md:py-24"
        >
          <div className="mx-auto max-w-5xl">
            <motion.h2
              variants={staggerItem}
              className="text-sm uppercase tracking-[0.25em] text-brand-sand mb-12 font-[family-name:var(--font-anzeigen)]"
            >
              The Team
            </motion.h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {deck.team.map((member) => (
                <motion.div
                  key={member.name}
                  variants={staggerItem}
                  className="group"
                >
                  {member.photo ? (
                    <div className="relative h-20 w-20 overflow-hidden rounded-full mb-5 ring-2 ring-brand-sand/20">
                      <Image
                        src={member.photo}
                        alt={member.name}
                        fill
                        className="object-cover"
                        sizes="160px"
                        quality={80}
                      />
                    </div>
                  ) : (
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-brand-sand/10 border border-brand-sand/20 mb-5">
                      <span className="text-lg font-bold text-brand-sand font-[family-name:var(--font-anzeigen)]">
                        {member.initials}
                      </span>
                    </div>
                  )}
                  <h3 className="text-xl font-semibold text-brand-cream mb-1">
                    {member.name}
                  </h3>
                  <p className="text-sm uppercase tracking-[0.15em] text-brand-sand/70 mb-4 font-[family-name:var(--font-anzeigen)]">
                    {member.role}
                  </p>
                  <p className="text-sm leading-relaxed text-brand-cream/60">
                    {member.bio}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.section>
      )}

      {/* Festival Selections — Laurels */}
      {deck.festivals.length > 0 && (
        <motion.section
          data-track-section="festivals"
          data-track-label="Festival Selections"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="px-6 md:px-10 py-16 md:py-24"
        >
          <div className="mx-auto max-w-5xl">
            <h2 className="text-sm uppercase tracking-[0.25em] text-brand-sand mb-12 font-[family-name:var(--font-anzeigen)]">
              Festival Selections
            </h2>
            <div className="flex flex-wrap justify-center gap-10 md:gap-16">
              {deck.festivals.map((festival) => (
                <div
                  key={festival}
                  className="flex flex-col items-center text-center"
                >
                  <Laurel className="h-28 w-28 md:h-36 md:w-36 text-brand-sand/80" />
                  <p className="mt-2 text-sm md:text-base font-semibold uppercase tracking-[0.15em] text-brand-cream/90 font-[family-name:var(--font-anzeigen)] max-w-[180px] leading-snug">
                    {festival}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.section>
      )}

      {/* CTA */}
      <motion.section
        data-track-section="contact"
        data-track-label="Call to Action"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="px-6 md:px-10 py-16 md:py-24"
      >
        <div className="mx-auto max-w-5xl">
          <div className="relative rounded-2xl bg-brand-sand/[0.06] border border-brand-sand/10 p-8 md:p-14 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 font-[family-name:var(--font-anzeigen)] text-brand-cream">
              {deck.ctaText}
            </h2>
            <div className="space-y-4 max-w-2xl mx-auto mb-8">
              {deck.ctaDescription.split("\n\n").map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-base md:text-lg leading-relaxed text-brand-cream/70"
                >
                  {paragraph}
                </p>
              ))}
            </div>
            <Link
              href="/work-with-us#start"
              className="inline-flex items-center gap-2 rounded-full bg-brand-sand px-8 py-3 text-sm font-semibold uppercase tracking-[0.15em] text-brand-green transition-all duration-300 hover:bg-brand-cream hover:scale-105 font-[family-name:var(--font-anzeigen)]"
            >
              <LetterSwap label="Start a Project" />
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-4 w-4"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </motion.section>

      {/* Footer */}
      <footer className="border-t border-brand-cream/[0.08] px-6 md:px-10 py-12">
        <div className="mx-auto max-w-5xl flex flex-col md:flex-row items-center justify-between gap-6">
          <Link
            href="/work"
            className="tap-target text-sm uppercase tracking-[0.15em] text-brand-cream/40 hover:text-brand-sand transition-colors duration-300 font-[family-name:var(--font-anzeigen)]"
          >
            &larr; Back to Work
          </Link>
          <p className="text-sm text-brand-cream/30">
            &copy; {new Date().getFullYear()} Backroads Pictures
          </p>
        </div>
      </footer>
    </div>
  );
}
