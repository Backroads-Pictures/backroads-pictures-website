"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

const paragraphs = [
  "Every film begins with one question: how do we tell this story truthfully?",
  "We arrive with humility and curiosity, and we stay until strangers become friends. We look for culture, complexity and the quiet poetry between a place and its people, and we never lose sight of what we take, what we leave and how we give back.",
  "For our partners, how we work is part of what we make. Clear communication and careful preparation keep the shoot steady and leave the edit room to create, not scramble. The result is work you're proud to put your name on.",
  "Collaboration keeps us human. It feeds our craft and gives us purpose.",
];

function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0, 1]);
  return (
    <span className="relative inline-block mr-[0.25em]">
      <span className="opacity-[0.15]">{children}</span>
      <motion.span className="absolute inset-0" style={{ opacity }}>
        {children}
      </motion.span>
    </span>
  );
}

export default function Philosophy() {
  const container = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start 0.75", "end 0.75"],
  });

  /* Flatten all words across all paragraphs into one sequence */
  const allWords: { word: string; paragraphIndex: number }[] = [];
  for (let p = 0; p < paragraphs.length; p++) {
    const words = paragraphs[p].split(" ");
    for (const word of words) {
      allWords.push({ word, paragraphIndex: p });
    }
  }
  const totalWords = allWords.length;

  /* Group words back into paragraphs for rendering */
  const paragraphGroups: { word: string; globalIndex: number }[][] = [];
  let gi = 0;
  for (const text of paragraphs) {
    const words = text.split(" ");
    const group: { word: string; globalIndex: number }[] = [];
    for (const w of words) {
      group.push({ word: w, globalIndex: gi });
      gi++;
    }
    paragraphGroups.push(group);
  }

  return (
    <section className="bg-brand-bg px-6 md:px-10 py-24 lg:py-32">
      <div className="mx-auto max-w-[1600px]">
        <h2 className="text-[11px] uppercase tracking-[0.3em] text-brand-text-muted mb-14 font-[family-name:var(--font-anzeigen)]">
          Our Philosophy
        </h2>
        <div ref={container} className="max-w-4xl">
          {paragraphGroups.map((group, pIdx) => (
            <p
              key={pIdx}
              className="text-xl sm:text-2xl md:text-3xl lg:text-[2.1rem] leading-[1.4] text-brand-green font-[family-name:var(--font-garamond)] mb-8 md:mb-12 flex flex-wrap"
            >
              {group.map(({ word, globalIndex }) => {
                const start = globalIndex / totalWords;
                const end = start + 1 / totalWords;
                return (
                  <Word key={globalIndex} progress={scrollYProgress} range={[start, end]}>
                    {word}
                  </Word>
                );
              })}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
