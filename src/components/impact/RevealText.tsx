"use client";

import { Fragment, useRef, useSyncExternalStore } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import type { KeyLinePart } from "@/data/impact";

/*
 * Lines that light up letter by letter as you scroll, in reading order: one
 * scroll position drives them all, so the first line fills before the second
 * begins, and so on down. The filling edge stays between three quarters and
 * half way down the screen. Each letter sits on a faint copy of itself.
 * After Olivier Larose's "Text Gradient Scroll Opacity v2".
 */

type Range = [number, number];
type Line = { id: string; parts: KeyLinePart[] };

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

const noop = () => () => {};

const wordsOf = (parts: KeyLinePart[]) =>
  parts.flatMap((p) =>
    p.text
      .split(" ")
      .filter(Boolean)
      .map((w) => ({ w, em: p.em })),
  );

export default function RevealLines({
  lines,
  className,
  lineClassName,
  emClassName,
  progress,
}: {
  lines: Line[];
  className?: string;
  lineClassName?: string;
  emClassName?: string;
  /** Drive the fill from outside (e.g. a pinned section's scroll) */
  progress?: MotionValue<number>;
}) {
  const ref = useRef<HTMLDivElement>(null);
  // Reduced motion only once hydrated, so the page matches the server's
  const prefersStill = useReducedMotion();
  const hydrated = useSyncExternalStore(noop, () => true, () => false);
  const reduce = hydrated && prefersStill;
  const own = useScroll({ target: ref, offset: ["start 0.75", "end 0.5"] });
  const scrollYProgress = progress ?? own.scrollYProgress;

  const words = lines.map((l) => wordsOf(l.parts));
  const total = words.reduce((n, w) => n + w.length, 0);
  // Where each line's words start in the reading order
  const starts = words.map((_, i) => words.slice(0, i).reduce((n, w) => n + w.length, 0));

  return (
    <div ref={ref} className={className}>
      {lines.map((line, li) =>
        reduce ? (
          <p key={line.id} className={lineClassName}>
            {line.parts.map((p, i) =>
              p.em ? (
                <span key={i} className={emClassName}>
                  {p.text}
                </span>
              ) : (
                <Fragment key={i}>{p.text}</Fragment>
              ),
            )}
          </p>
        ) : (
          <p key={line.id} className={lineClassName}>
            <span className="sr-only">{line.parts.map((p) => p.text).join("")}</span>
            <span aria-hidden>
              {words[li].map(({ w, em }, wi) => {
                const k = starts[li] + wi;
                return (
                  <Fragment key={wi}>
                    <Word
                      word={w}
                      className={em ? emClassName : undefined}
                      progress={scrollYProgress}
                      range={[k / total, (k + 1) / total]}
                    />
                    {wi < words[li].length - 1 ? " " : null}
                  </Fragment>
                );
              })}
            </span>
          </p>
        ),
      )}
    </div>
  );
}
