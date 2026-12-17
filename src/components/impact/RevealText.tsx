"use client";

import { Fragment, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import type { KeyLinePart } from "@/data/impact";

/*
 * Text that lights up letter by letter as it scrolls up the screen: each
 * letter sits on a faint copy of itself and comes up to full as the line
 * travels from 90% to 25% of the viewport height.
 * After Olivier Larose's "Text Gradient Scroll Opacity v2".
 */

type Range = [number, number];

function Char({ ch, progress, range }: { ch: string; progress: MotionValue<number>; range: Range }) {
  const opacity = useTransform(progress, range, [0, 1]);
  return (
    <span className="relative">
      <span className="absolute opacity-[0.16]">{ch}</span>
      <motion.span style={{ opacity }}>{ch}</motion.span>
    </span>
  );
}

function Word({
  word,
  className,
  progress,
  range,
}: {
  word: string;
  className?: string;
  progress: MotionValue<number>;
  range: Range;
}) {
  const chars = [...word];
  const step = (range[1] - range[0]) / chars.length;
  return (
    <span className={`inline-block ${className ?? ""}`}>
      {chars.map((ch, i) => (
        <Char key={i} ch={ch} progress={progress} range={[range[0] + i * step, range[0] + (i + 1) * step]} />
      ))}
    </span>
  );
}

export default function RevealText({
  parts,
  className,
  emClassName,
}: {
  parts: KeyLinePart[];
  className?: string;
  emClassName?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "start 0.25"] });

  const words = parts.flatMap((p) =>
    p.text
      .split(" ")
      .filter(Boolean)
      .map((w) => ({ w, em: p.em })),
  );

  if (reduce) {
    return (
      <p ref={ref} className={className}>
        {parts.map((p, i) =>
          p.em ? (
            <span key={i} className={emClassName}>
              {p.text}
            </span>
          ) : (
            <Fragment key={i}>{p.text}</Fragment>
          ),
        )}
      </p>
    );
  }

  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{parts.map((p) => p.text).join("")}</span>
      <span aria-hidden>
        {words.map(({ w, em }, i) => (
          <Fragment key={i}>
            <Word
              word={w}
              className={em ? emClassName : undefined}
              progress={scrollYProgress}
              range={[i / words.length, (i + 1) / words.length]}
            />
            {i < words.length - 1 ? " " : null}
          </Fragment>
        ))}
      </span>
    </p>
  );
}
