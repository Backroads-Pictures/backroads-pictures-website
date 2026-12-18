"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { useIntro } from "@/providers/IntroProvider";
import type { Img } from "@/data/impact-v2";

/*
 * 01 — The opening.
 *
 * A loader first (after Valentin Mor's): a fine vertical line and a small
 * small frame that fills as the page gets ready. The frame then opens into a
 * small screen of film (after Olivier Larose's SVG mask scroll, a rounded
 * screen in place of his star): the shots of the sequence play inside it,
 * layered shadow screens sit behind it, and scrolling grows the screen until
 * the film fills the window and swallows the headline. Then the second beat: "Our work
 * continues."
 *
 * With reduced motion: no loader, no growth, the film full-bleed and both
 * lines over it. The site's own first-visit intro replaces the loader.
 */

const HOLD = 7000; // ms each shot lingers
// The screen at rest: 16:10, as wide as fits under the headline
// (set as --screen-w on the section: 78vw on phones, min(46vw, 72svh, 760px) wider)
const MASK =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 160 100'%3E%3Crect width='160' height='100' rx='5'/%3E%3C/svg%3E\")";

const noop = () => () => {};

/* The shots, one dissolving into the next, each drifting while it's on */
function Sequence({ shots, still }: { shots: Img[]; still: boolean }) {
  const [i, setI] = useState(0);
  const [mounted, setMounted] = useState(1);
  const prev = (i - 1 + shots.length) % shots.length;
  useEffect(() => {
    if (still) return;
    let t = 0;
    const tick = () => {
      if (!document.hidden) {
        setI((n) => (n + 1) % shots.length);
        setMounted((m) => Math.min(shots.length, m + 1));
      }
      t = window.setTimeout(tick, HOLD);
    };
    t = window.setTimeout(tick, HOLD);
    const pre = window.setTimeout(() => setMounted((m) => Math.max(m, 2)), 1500);
    return () => {
      window.clearTimeout(t);
      window.clearTimeout(pre);
    };
  }, [still, shots.length]);

  return (
    <>
      {shots.slice(0, Math.max(mounted, i + 1)).map((s, k) => (
        <motion.div
          key={s.src}
          className="absolute inset-0"
          initial={false}
          animate={{ opacity: k === i ? 1 : 0 }}
          transition={{ duration: still ? 0 : 2.4, ease: "easeInOut" }}
        >
          <motion.div
            className="absolute inset-0"
            animate={still ? undefined : { scale: k === i || k === prev ? 1.07 : 1 }}
            transition={{ duration: k === i ? (HOLD + 2400) / 1000 : 0, ease: "linear" }}
          >
            <Image
              src={s.src}
              alt={k === i ? s.alt : ""}
              fill
              priority={k === 0}
              sizes="100vw"
              className="object-cover"
              style={s.position ? { objectPosition: s.position } : undefined}
            />
          </motion.div>
        </motion.div>
      ))}
    </>
  );
}

/* The loader: a line and a ring that fills, then opens out */
function Loader({ onDone }: { onDone: () => void }) {
  const [pct, setPct] = useState(0);
  const [leaving, setLeaving] = useState(false);
  useEffect(() => {
    const start = performance.now();
    let loaded = document.readyState === "complete";
    const onLoad = () => (loaded = true);
    window.addEventListener("load", onLoad);
    let raf = 0;
    const step = (now: number) => {
      const t = now - start;
      // Runs to 90% on its own, the last 10% once the page has loaded (or 3s)
      const target = Math.min(90, (t / 1300) * 90) + (loaded || t > 3000 ? 10 : 0);
      setPct((p) => Math.min(100, p + (target - p) * 0.12));
      if (target >= 100 && t > 1300) {
        setPct(100);
        setLeaving(true);
        window.setTimeout(onDone, 900);
        return;
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("load", onLoad);
    };
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-brand-bg"
      initial={{ opacity: 1 }}
      animate={{ opacity: leaving ? 0 : 1 }}
      transition={{ duration: 0.7, delay: leaving ? 0.25 : 0, ease: "easeInOut" }}
      aria-hidden
    >
      {/* The line, drawn top to bottom, then drawn away */}
      <motion.span
        className="absolute left-1/2 top-[18%] h-[64%] w-px origin-top bg-brand-green/35"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: leaving ? 0 : 1, originY: leaving ? 1 : 0 }}
        transition={{ duration: leaving ? 0.5 : 1.1, ease: [0.65, 0, 0.35, 1] }}
      />
      {/* A small screen whose edge fills, then opens into the screen of film */}
      <motion.svg
        width={64}
        height={40}
        viewBox="0 0 64 40"
        className="relative bg-brand-bg text-brand-green"
        animate={leaving ? { scale: 9, opacity: 0 } : { scale: 1, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
      >
        <rect x={0.75} y={0.75} width={62.5} height={38.5} rx={2.5} className="fill-none stroke-current opacity-20" strokeWidth={1} />
        <rect
          x={0.75}
          y={0.75}
          width={62.5}
          height={38.5}
          rx={2.5}
          pathLength={100}
          className="fill-none stroke-current"
          strokeWidth={1.25}
          strokeDasharray={100}
          strokeDashoffset={100 - pct}
        />
      </motion.svg>
      <span className="absolute left-1/2 top-[calc(50%+2.25rem)] -translate-x-1/2 text-[11px] uppercase tracking-[0.14em] tabular-nums text-brand-text-muted">
        {String(Math.round(pct)).padStart(3, "0")}
      </span>
    </motion.div>
  );
}

export default function Opening({ shots }: { shots: Img[] }) {
  const prefersStill = useReducedMotion();
  const hydrated = useSyncExternalStore(noop, () => true, () => false);
  const still = hydrated && !!prefersStill;
  const { introResolved, isAnimating, hasPlayed } = useIntro();
  const [loading, setLoading] = useState(true);
  // The site's first-visit intro stands in for the loader
  const showLoader = hydrated && !still && introResolved && hasPlayed && !isAnimating && loading;
  const skipLoader = hydrated && (still || (introResolved && !hasPlayed));
  useEffect(() => {
    if (skipLoader) {
      const t = window.setTimeout(() => setLoading(false), 0);
      return () => window.clearTimeout(t);
    }
  }, [skipLoader]);

  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress, scrollY } = useScroll({ target: ref, offset: ["start start", "end end"] });
  // The screen grows from its resting size until it covers the whole window
  const grow = useTransform(scrollYProgress, [0.04, 0.72], [0, 1], { clamp: true });
  // Width only; the height follows the screen's shape (mask-size: <w> auto)
  const size = useTransform(grow, (g) => `calc(var(--screen-w) + ${g} * 260vmax) auto`);
  const maskSize = useMotionTemplate`${size}`;
  const headline = useTransform(scrollYProgress, [0.25, 0.5], [1, 0]);
  const second = useTransform(scrollYProgress, [0.7, 0.84], [0, 1]);
  const veil = useTransform(scrollYProgress, [0.6, 0.85], [0, 0.35]);
  // The layered shadow behind the screen, pushed by how fast the page moves
  const v = useSpring(useVelocity(scrollY), { stiffness: 120, damping: 30 });
  const shift = useTransform(v, [-3000, 0, 3000], [-14, 0, 14], { clamp: true });
  const y1 = useTransform(shift, (s) => s);
  const y2 = useTransform(shift, (s) => s * 2);
  const y3 = useTransform(shift, (s) => s * 3);
  const shadow = [
    { n: 1, y: y1 },
    { n: 2, y: y2 },
    { n: 3, y: y3 },
  ];

  if (still) {
    return (
      <section className="relative -mt-20 h-svh min-h-[560px]" aria-labelledby="impact-v2-heading">
        <div className="absolute inset-0 overflow-hidden bg-[#171915]">
          <Sequence shots={shots} still />
          <div className="absolute inset-0 bg-black/35" aria-hidden />
        </div>
        <div className="absolute inset-x-6 bottom-16 md:inset-x-10 md:bottom-20">
          <p className="text-[12px] uppercase tracking-[0.14em] text-[#ebe4d9]/90">Impact</p>
          <h1
            id="impact-v2-heading"
            className="mt-5 text-[clamp(2.5rem,6.4vw,6.5rem)] font-medium leading-[0.98] tracking-[-0.035em] text-[#ebe4d9]"
          >
            Beyond the final frame.
            <br />
            Our work continues.
          </h1>
        </div>
      </section>
    );
  }

  return (
    <>
      <AnimatePresence>{showLoader && <Loader key="loader" onDone={() => setLoading(false)} />}</AnimatePresence>

      <section
        ref={ref}
        className="relative -mt-20 h-[280svh] [--screen-w:78vw] md:[--screen-w:min(46vw,72svh,760px)]"
        aria-labelledby="impact-v2-heading"
      >
        <div className="sticky top-0 h-svh overflow-hidden supports-[height:100lvh]:h-lvh">
          {/* Under the screen: the page, the label and the first line */}
          <motion.div style={{ opacity: headline }} className="absolute inset-x-6 top-28 md:inset-x-10 md:top-32">
            <div className="mx-auto max-w-[1600px]">
              <p className="text-[12px] uppercase tracking-[0.14em] text-brand-text-muted">Impact</p>
              <h1
                id="impact-v2-heading"
                className="mt-4 text-[clamp(2.5rem,6.6vw,7rem)] font-medium leading-[0.98] tracking-[-0.04em] text-brand-green"
              >
                <motion.span
                  className="block"
                  initial={{ opacity: 0, y: 24 }}
                  animate={loading ? { opacity: 0, y: 24 } : { opacity: 1, y: 0 }}
                  transition={{ duration: 1.2, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  Beyond the final frame.
                </motion.span>
                <span className="sr-only"> Our work continues.</span>
              </h1>
            </div>
          </motion.div>

          {/* The shadow: three screens stacked behind, offset as the page moves */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center pt-[18svh]" aria-hidden>
            {shadow.map(({ n, y }) => (
              <motion.span
                key={n}
                style={{ y, zIndex: 4 - n }}
                className={`absolute aspect-[16/10] w-[var(--screen-w)] rounded-[calc(var(--screen-w)*0.031)] ${
                  n === 1 ? "bg-[#dda15e]" : n === 2 ? "bg-[#bc6c25]" : "bg-[#606c38]"
                }`}
              />
            ))}
          </div>

          {/* The screen of film */}
          <motion.div
            className="absolute inset-0 z-[5]"
            style={{
              WebkitMaskImage: MASK,
              maskImage: MASK,
              WebkitMaskRepeat: "no-repeat",
              maskRepeat: "no-repeat",
              WebkitMaskPosition: "center calc(50% + 9svh)",
              maskPosition: "center calc(50% + 9svh)",
              WebkitMaskSize: maskSize,
              maskSize,
            }}
            initial={{ scale: 0.6, opacity: 0 }}
            animate={loading ? { scale: 0.6, opacity: 0 } : { scale: 1, opacity: 1 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="absolute inset-0 bg-[#171915]">
              <Sequence shots={shots} still={false} />
              <motion.div style={{ opacity: veil }} className="absolute inset-0 bg-black" aria-hidden />
            </div>
          </motion.div>

          {/* The second beat, once the film fills the screen */}
          <motion.div
            style={{ opacity: second }}
            className="pointer-events-none absolute inset-x-6 bottom-14 z-[6] md:inset-x-10 md:bottom-20"
            aria-hidden
          >
            <div className="mx-auto flex max-w-[1600px] items-end justify-between gap-6">
              <p className="text-[clamp(2.5rem,6.6vw,7rem)] font-medium leading-[0.98] tracking-[-0.04em] text-[#ebe4d9]">
                Our work continues.
              </p>
              <a
                href="#philosophy"
                className="tap-target pointer-events-auto mb-3 hidden shrink-0 text-[12px] uppercase tracking-[0.14em] text-[#ebe4d9] md:inline-block"
              >
                Explore our impact &darr;
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
