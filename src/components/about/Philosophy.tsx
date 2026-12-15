"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";

const paragraphs = [
  "Every film begins with one question: how do we tell this story truthfully?",
  "We arrive with humility and curiosity, and we stay until strangers become friends. We look for culture, complexity and the quiet poetry between a place and its people, and we never lose sight of what we take, what we leave and how we give back.",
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
        <h2 className="text-[12px] uppercase tracking-[0.14em] text-brand-text-muted mb-14">
          Our Philosophy
        </h2>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 lg:items-center">
          <div ref={container} className="max-w-4xl lg:col-span-7">
            {paragraphGroups.map((group, pIdx) => (
              <p
                key={pIdx}
                className="text-xl sm:text-2xl md:text-3xl lg:text-[2.1rem] leading-[1.4] text-brand-green mb-8 md:mb-12 last:mb-0 flex flex-wrap"
              >
                {group.map(({ word, globalIndex }) => {
                  const start = globalIndex / totalWords;
                  const end = start + 1 / totalWords;
                  return (
                    <Word
                      key={globalIndex}
                      progress={scrollYProgress}
                      range={[start, end]}
                    >
                      {word}
                    </Word>
                  );
                })}
              </p>
            ))}
          </div>

          {/* On location in Kenya */}
          <motion.figure
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative aspect-[3/2] overflow-hidden bg-brand-card">
              <Image
                src="/images/bts-hd/bts-17.jpg"
                alt="A Backroads filmmaker shows camera footage to a group of schoolchildren in Kenya"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
