"use client";

import { useState } from "react";
import { AnimatePresence, MotionConfig, motion, type Variants } from "framer-motion";
import type { Project, WorkSection } from "@/types";
import WorkNav from "./WorkNav";
import ProjectCard from "./ProjectCard";

interface WorkPageProps {
  projectsBySection: Record<WorkSection, Project[]>;
  deckSlugs?: string[];
}

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];
const EASE_IN: [number, number, number, number] = [0.4, 0, 1, 1];

/* The grid only orchestrates timing: cards come in one after another,
   and dissolve out quickly (last card first) before the next category appears. */
const gridVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } },
  exit: { transition: { staggerChildren: 0.015, staggerDirection: -1, when: "afterChildren" } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.98, filter: "blur(10px)" },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: EASE_OUT },
    transitionEnd: { filter: "none" },
  },
  exit: {
    opacity: 0,
    scale: 0.97,
    filter: "blur(12px)",
    transition: { duration: 0.3, ease: EASE_IN },
  },
};

const SECTION_NAMES: Record<WorkSection, string> = {
  featured: "Featured work",
  branded: "Branded films",
  "tv-film": "TV and film",
  originals: "Originals",
};

const fadeVariants: Variants = {
  hidden: { opacity: 0, filter: "blur(8px)" },
  show: { opacity: 1, filter: "blur(0px)", transition: { duration: 0.6, ease: EASE_OUT } },
  exit: { opacity: 0, filter: "blur(8px)", transition: { duration: 0.3, ease: EASE_IN } },
};

export default function WorkPage({ projectsBySection, deckSlugs = [] }: WorkPageProps) {
  const [activeSection, setActiveSection] = useState<WorkSection>("featured");

  const projects = projectsBySection[activeSection];

  return (
    <MotionConfig reducedMotion="user">
      <WorkNav activeSection={activeSection} onSectionChange={setActiveSection} />
      <h2 className="sr-only" aria-live="polite">{SECTION_NAMES[activeSection]}</h2>

      {/* initial={false}: the first category renders instantly (no flash on page load);
          switching categories dissolves the old cards, then fades the new ones in. */}
      <AnimatePresence mode="wait" initial={false}>
        {projects.length > 0 ? (
          <motion.div
            key={activeSection}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            variants={gridVariants}
            initial="hidden"
            animate="show"
            exit="exit"
          >
            {projects.map((project, i) => (
              <motion.div key={project.id} variants={cardVariants}>
                <ProjectCard
                  project={project}
                  hasDeck={deckSlugs.includes(project.slug)}
                  // The top row is on screen as the page opens, so it shouldn't wait to be lazy-loaded
                  load={i === 0 ? "priority" : i < 3 ? "eager" : undefined}
                />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.p
            key={`${activeSection}-empty`}
            className="text-brand-cream/50 text-lg font-[family-name:var(--font-anzeigen)]"
            variants={fadeVariants}
            initial="hidden"
            animate="show"
            exit="exit"
          >
            Coming soon.
          </motion.p>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
