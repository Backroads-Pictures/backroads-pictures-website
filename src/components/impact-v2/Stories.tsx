"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import type { Feature } from "@/data/impact-v2";
import NumberTicker from "@/components/fancy/NumberTicker";
import LetterSwap from "@/components/fancy/LetterSwap";
import VideoPlayer from "@/components/video/VideoPlayer";
import Gallery from "./Gallery";
import { scrollToElement } from "./scroll";

/*
 * 04 — Stories in motion: you choose which story to open.
 *
 * Laid out after Valentin Mor's portfolio. At first, an index: the stories as
 * a column of grey strips (they sweep in along a curve, after his loader) and
 * a numbered list beside them; hover either and the story takes its colour.
 * Choose one and its strip opens into the full picture: the title large in the
 * story's colour, its number opposite, the facts and its map down one side,
 * the outcomes and links down the other, and the neighbouring stories peeking
 * in above and below. Choosing a neighbour slides the column along, each
 * picture morphing to its new place, and the new picture opens out of a
 * smaller frame while its words slide in (after Olivier Larose's smooth
 * scroll). The full story follows underneath. Arrow keys move between
 * stories; Escape goes back to the index.
 */

const ease = [0.22, 1, 0.36, 1] as const;
const disp = "font-[family-name:var(--font-anzeigen)]"; // the brand's display sans, for titles
const noop = () => () => {};

type Props = { features: Feature[]; maps: React.ReactNode[] };

function Accent({ f, children, className }: { f: Feature; children: React.ReactNode; className?: string }) {
  return (
    <span
      className={`text-[var(--accent)] dark:text-[var(--accent-dark)] ${className ?? ""}`}
      style={{ "--accent": f.accent.light, "--accent-dark": f.accent.dark } as React.CSSProperties}
    >
      {children}
    </span>
  );
}

/* A strip of the story's picture: grey until it's the one in focus */
function Strip({
  f,
  on,
  className,
  sizes,
}: {
  f: Feature;
  on: boolean;
  className?: string;
  sizes: string;
}) {
  return (
    <motion.div layoutId={`story-${f.id}`} className={`relative overflow-hidden bg-brand-card ${className ?? ""}`} transition={{ duration: 0.9, ease }}>
      <Image
        src={f.image.src}
        alt=""
        fill
        sizes={sizes}
        className={`object-cover transition-[filter] duration-200 ease-out ${on ? "grayscale-0" : "grayscale"}`}
        style={f.image.position ? { objectPosition: f.image.position } : undefined}
      />
    </motion.div>
  );
}

/* One strip in the index's column, brought in by the scroll: it rises from
   below along a curve (tilted and skewed, as in Valentin Mor's loader) and
   settles as the section arrives, each a little after the one before */
function IncomingStrip({
  f,
  k,
  n,
  progress,
  still,
  on,
  leaving,
  onOpen,
  onHover,
}: {
  f: Feature;
  k: number;
  n: number;
  progress: MotionValue<number>;
  still: boolean;
  on: boolean;
  leaving: number | null;
  onOpen: () => void;
  onHover: (on: boolean) => void;
}) {
  const start = k * 0.09;
  const local = useTransform(progress, [start, start + 0.62], [0, 1], { clamp: true });
  const y = useTransform(local, (v) => `${(1 - v) * 46}vh`);
  const rotate = useTransform(local, [0, 1], [-14, 0]);
  const skewX = useTransform(local, [0, 1], [12, 0]);
  const scaleX = useTransform(local, [0, 1], [0.72, 1]);
  const opacity = useTransform(local, [0, 0.35, 1], [0, 1, 1]);
  const gone = leaving !== null && leaving !== k;
  return (
    <motion.div className="relative w-[min(100%,720px)]" style={still ? undefined : { y, rotate, skewX, scaleX, opacity }}>
      <motion.button
        type="button"
        onClick={onOpen}
        onPointerEnter={() => onHover(true)}
        onPointerLeave={() => onHover(false)}
        aria-label={`Open ${f.title}`}
        className="relative block w-full outline-offset-4"
        animate={
          gone
            ? { opacity: 0, x: (k < (leaving ?? 0) ? -1 : 1) * 90, scaleX: 0.86 }
            : { opacity: 1, x: 0, scaleX: 1 }
        }
        transition={{ duration: 0.45, delay: gone ? Math.abs(k - (leaving ?? 0)) * 0.04 : 0, ease }}
        whileHover={still || leaving !== null ? undefined : { scaleX: 1.04, transition: { duration: 0.25, ease } }}
      >
        <Strip f={f} on={on} className="h-[clamp(5.5rem,14.5svh,10rem)] w-full" sizes="(max-width: 767px) 90vw, 720px" />
      </motion.button>
      <span className="sr-only">{`${k + 1} of ${n}`}</span>
    </motion.div>
  );
}

function Index({
  features,
  onOpen,
  still,
}: {
  features: Feature[];
  onOpen: (k: number) => void;
  still: boolean;
}) {
  const [hover, setHover] = useState<number | null>(null);
  const [leaving, setLeaving] = useState<number | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  // 0 as the section's top comes up from the bottom of the window, 1 once it
  // has risen most of the way: the strips and the list come in across that
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.15"] });
  const line = useTransform(scrollYProgress, [0, 0.55], [0, 1], { clamp: true });
  const lineFade = useTransform(scrollYProgress, [0.75, 1], [1, 0], { clamp: true });

  // Choosing a story: the others slide away and the list fades, then the
  // chosen strip opens into the story
  const choose = (k: number) => {
    if (leaving !== null) return;
    if (still) return onOpen(k);
    setLeaving(k);
    setHover(k);
    window.setTimeout(() => onOpen(k), 430);
  };
  const fadeOut = leaving !== null ? { opacity: 0, y: -12 } : { opacity: 1, y: 0 };

  return (
    <div ref={ref} className="grid min-h-svh gap-10 px-6 py-24 md:grid-cols-[minmax(0,4fr)_minmax(0,6fr)_minmax(0,2.5fr)] md:gap-10 md:px-10 md:py-28">
      {/* The list */}
      <motion.div className="flex flex-col" animate={fadeOut} transition={{ duration: 0.35, ease }}>
        <p className="text-[12px] uppercase tracking-[0.14em] text-brand-text-muted">Selected work</p>
        <h2
          id="stories-heading"
          className="mt-5 text-[clamp(2.4rem,5vw,4.75rem)] font-medium leading-[1] tracking-[-0.04em] text-brand-green"
        >
          Stories in motion.
        </h2>
        <p className="mt-6 max-w-sm text-[17px] leading-relaxed text-brand-text">
          A collection of films and partnerships that have taken our work beyond the screen. Choose one to see where it
          went.
        </p>
        <p className="mt-12 text-[11px] uppercase tracking-[0.14em] text-brand-text-muted md:mt-auto">
          Stories ({features.length})
        </p>
        <ol className="mt-4 border-t border-brand-green/15">
          {features.map((f, k) => (
            <ListItem key={f.id} f={f} k={k} progress={scrollYProgress} still={still}>
              <button
                type="button"
                onClick={() => choose(k)}
                onPointerEnter={() => setHover(k)}
                onPointerLeave={() => leaving === null && setHover(null)}
                onFocus={() => setHover(k)}
                onBlur={() => leaving === null && setHover(null)}
                className="group flex w-full items-baseline gap-4 py-3.5 text-left"
              >
                <span className="w-7 text-[11px] uppercase tracking-[0.14em] text-brand-text-muted">
                  {String(k + 1).padStart(2, "0")}
                </span>
                <span className="flex-1 text-[19px] font-medium tracking-[-0.02em] md:text-[21px]">
                  {hover === k ? <Accent f={f}>{f.title}</Accent> : <span className="text-brand-green">{f.title}</span>}
                </span>
                <span className="hidden text-[11px] uppercase tracking-[0.14em] text-brand-text-muted sm:inline">{f.place}</span>
              </button>
            </ListItem>
          ))}
        </ol>
      </motion.div>

      {/* The column of strips, with the loader's line drawn down behind it */}
      <div className="relative flex min-h-[60svh] flex-col items-center justify-center gap-2.5 md:gap-3">
        <motion.span
          aria-hidden
          className="absolute left-1/2 top-0 h-full w-px origin-top bg-brand-green/25"
          style={still ? { opacity: 0 } : { scaleY: line, opacity: lineFade }}
        />
        {features.map((f, k) => (
          <IncomingStrip
            key={f.id}
            f={f}
            k={k}
            n={features.length}
            progress={scrollYProgress}
            still={still}
            on={hover === k}
            leaving={leaving}
            onOpen={() => choose(k)}
            onHover={(v) => leaving === null && setHover(v ? k : null)}
          />
        ))}
      </div>

      {/* The hint */}
      <motion.div className="hidden flex-col justify-end md:flex" animate={fadeOut} transition={{ duration: 0.35, ease }}>
        <p className="text-[13px] leading-relaxed text-brand-text-muted">
          {hover !== null ? (
            <>
              <Accent f={features[hover]} className="block text-[11px] uppercase tracking-[0.14em]">
                {features[hover].location}
              </Accent>
              <span className="mt-2 block text-[15px] text-brand-text">{features[hover].kicker}</span>
            </>
          ) : (
            "Choose a story to open it."
          )}
        </p>
      </motion.div>
    </div>
  );
}

/* A line of the list, sliding in from the left with the scroll */
function ListItem({
  f,
  k,
  progress,
  still,
  children,
}: {
  f: Feature;
  k: number;
  progress: MotionValue<number>;
  still: boolean;
  children: React.ReactNode;
}) {
  const start = 0.2 + k * 0.08;
  const x = useTransform(progress, [start, start + 0.45], [-40, 0], { clamp: true });
  const opacity = useTransform(progress, [start, start + 0.45], [0, 1], { clamp: true });
  return (
    <motion.li data-story={f.id} className="border-b border-brand-green/15" style={still ? undefined : { x, opacity }}>
      {children}
    </motion.li>
  );
}

/* The gallery: the story's own set if it has one, otherwise its extra
   pictures and stills (never the header picture) */
function galleryFor(f: Feature) {
  if (f.gallery?.length) return f.gallery;
  const seen = new Set([f.image.src]);
  const out: { src: string; alt: string; position?: string }[] = [];
  for (const g of [...f.secondary, ...f.stills.map((src) => ({ src, alt: "" }))]) {
    if (seen.has(g.src)) continue;
    seen.add(g.src);
    out.push(g);
  }
  return out;
}

function Detail({
  features,
  maps,
  k,
  dir,
  onOpen,
  onClose,
  still,
}: {
  features: Feature[];
  maps: React.ReactNode[];
  k: number;
  dir: number;
  onOpen: (k: number) => void;
  onClose: () => void;
  still: boolean;
}) {
  const f = features[k];
  const prev = k > 0 ? k - 1 : null;
  const next = k < features.length - 1 ? k + 1 : null;
  const slide = still ? 0 : 1;
  // Just opened from the index: the picture opens out of its strip first,
  // then the rest comes in around it, a beat apart
  const [fresh, setFresh] = useState(true);
  useEffect(() => {
    const t = window.setTimeout(() => setFresh(false), 1800);
    return () => window.clearTimeout(t);
  }, []);
  const at = (n: number) => (fresh && !still ? n : 0);

  return (
    <div className="px-6 pb-24 pt-24 md:px-10 md:pb-32 md:pt-28">
      <div className="mx-auto max-w-[1600px]">
        {/* Back, and where we are */}
        <motion.div initial={still ? false : { opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: at(0.2), ease }} className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-brand-text-muted">
          <button type="button" onClick={onClose} className="tap-target group inline-flex items-center gap-2 hover:text-brand-green">
            <span aria-hidden className="transition-transform duration-300 group-hover:-translate-x-1">
              &larr;
            </span>
            All stories
          </button>
          <span>
            Story {k + 1} of {features.length}
          </span>
        </motion.div>

        {/* Title and number, in the story's colour */}
        <div className="mt-8 flex items-start justify-between gap-6">
          <h3 id="story-title" className="min-w-0 overflow-hidden" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.span
                key={f.id}
                className={`block text-[clamp(2.75rem,8vw,8.5rem)] uppercase leading-[0.88] ${disp}`}
                initial={{ y: `${105 * dir * slide}%` }}
                animate={{ y: 0, transition: { duration: still ? 0 : 0.75, delay: at(0.3), ease } }}
                exit={{ y: `${-105 * dir * slide}%`, transition: { duration: still ? 0 : 0.35, ease: [0.55, 0, 1, 0.45] } }}
              >
                <Accent f={f}>{f.title}</Accent>
              </motion.span>
            </AnimatePresence>
          </h3>
          <p className={`shrink-0 overflow-hidden text-[clamp(1.75rem,5vw,5.5rem)] leading-[0.88] ${disp}`}>
            <AnimatePresence mode="wait">
              <motion.span
                key={f.id}
                className="block"
                initial={{ y: `${105 * dir * slide}%` }}
                animate={{ y: 0, transition: { duration: still ? 0 : 0.75, delay: at(0.3), ease } }}
                exit={{ y: `${-105 * dir * slide}%`, transition: { duration: still ? 0 : 0.35, ease: [0.55, 0, 1, 0.45] } }}
              >
                <Accent f={f}>{String(k + 1).padStart(2, "0")}</Accent>
              </motion.span>
            </AnimatePresence>
          </p>
        </div>

        {/* The stage: facts and map | the picture, with its neighbours | outcomes and links */}
        <div className="mt-10 grid gap-10 md:mt-12 md:grid-cols-[minmax(0,3fr)_minmax(0,6fr)_minmax(0,3fr)] md:gap-10">
          {/* The column of pictures */}
          <div className="flex flex-col items-center gap-3 md:order-2">
            {prev !== null ? (
              <motion.button
                key={features[prev].id}
                type="button"
                initial={still ? false : { opacity: 0, y: -16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: at(0.55), ease }}
                onClick={() => onOpen(prev)}
                aria-label={`Previous story: ${features[prev].title}`}
                className="group relative w-[72%]"
              >
                <Strip f={features[prev]} on={false} className="h-16 w-full md:h-20" sizes="440px" />
                <span className="absolute inset-0 flex items-center justify-center text-[10px] uppercase tracking-[0.14em] text-[#ebe4d9] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  &uarr; {features[prev].title}
                </span>
              </motion.button>
            ) : (
              <span className="h-16 md:h-20" aria-hidden />
            )}

            <motion.div key={f.id} layoutId={`story-${f.id}`} className="relative aspect-[16/10] w-full overflow-hidden bg-brand-card" transition={{ duration: 0.9, ease }}>
              <AnimatePresence initial={false}>
                <motion.div
                  key={f.id}
                  className="absolute inset-0"
                  initial={still ? false : { clipPath: "inset(14% 14% 14% 14%)" }}
                  animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
                  transition={{ duration: 1.1, ease }}
                >
                  <motion.div
                    className="absolute inset-0"
                    initial={still ? false : { scale: 1.25 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 1.4, ease }}
                  >
                    <Image
                      src={f.image.src}
                      alt={f.image.alt}
                      fill
                      sizes="(max-width: 767px) 100vw, 50vw"
                      className="object-cover"
                      style={f.image.position ? { objectPosition: f.image.position } : undefined}
                    />
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </motion.div>
            {f.image.credit && (
              <p className="mt-2 text-right text-[10px] uppercase tracking-[0.12em] text-brand-text-muted">Photo: {f.image.credit}</p>
            )}

            {next !== null ? (
              <motion.button
                key={features[next].id}
                type="button"
                initial={still ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: at(0.55), ease }}
                onClick={() => onOpen(next)}
                aria-label={`Next story: ${features[next].title}`}
                className="group relative w-[72%]"
              >
                <Strip f={features[next]} on={false} className="h-16 w-full md:h-20" sizes="440px" />
                <span className="absolute inset-0 flex items-center justify-center text-[10px] uppercase tracking-[0.14em] text-[#ebe4d9] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  &darr; {features[next].title}
                </span>
              </motion.button>
            ) : (
              <span className="h-16 md:h-20" aria-hidden />
            )}
          </div>

          {/* Facts, the opening line, and the map */}
          <AnimatePresence mode="wait">
            <motion.div
              key={f.id}
              className="md:order-1"
              initial={still ? false : { opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={still ? undefined : { opacity: 0, x: 20 }}
              transition={{ duration: 0.7, delay: at(0.45), ease }}
            >
              <dl className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-y-2.5 text-[14px] leading-snug">
                <dt className="text-[11px] uppercase tracking-[0.14em] text-brand-text-muted">Where</dt>
                <dd className="text-brand-green">{f.location}</dd>
                <dt className="text-[11px] uppercase tracking-[0.14em] text-brand-text-muted">Year</dt>
                <dd className="text-brand-green">{f.year}</dd>
                {f.partner && (
                  <>
                    <dt className="self-center text-[11px] uppercase tracking-[0.14em] text-brand-text-muted">With</dt>
                    <dd className="text-brand-green">
                      {f.partnerLogo ? (
                        <>
                          <span className="sr-only">{f.partner}</span>
                          <Image
                            src={f.partnerLogo.src}
                            alt=""
                            aria-hidden
                            width={f.partnerLogo.w}
                            height={f.partnerLogo.h}
                            className={`w-auto brightness-0 dark:invert ${f.partnerLogo.size}`}
                          />
                        </>
                      ) : (
                        f.partner
                      )}
                    </dd>
                  </>
                )}
                <dt className="text-[11px] uppercase tracking-[0.14em] text-brand-text-muted">Focus</dt>
                <dd className="text-brand-green">{f.focus.join(", ")}</dd>
              </dl>
              <p className="mt-6 text-[19px] font-medium leading-snug tracking-[-0.02em] text-brand-green">{f.kicker}</p>
              <div className="mt-8">{maps[k]}</div>
              {f.note && (
                <p className="mt-5 inline-block bg-[#dda15e]/30 px-2 py-1 text-[11px] uppercase tracking-[0.12em] text-brand-green">
                  Unpublished · clear with Common Pictures first
                </p>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Outcomes and where to go next */}
          <AnimatePresence mode="wait">
            <motion.div
              key={f.id}
              className="md:order-3"
              initial={still ? false : { opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={still ? undefined : { opacity: 0, x: -20 }}
              transition={{ duration: 0.7, delay: still ? 0 : 0.08 + at(0.5), ease }}
            >
              <p className="text-[11px] uppercase tracking-[0.14em] text-brand-text-muted">{f.highlightsLabel}</p>
              {f.figures && (
                <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-5 md:grid-cols-1 lg:grid-cols-2">
                  {f.figures.map((fig) => (
                    <div key={fig.label} className="flex flex-col-reverse">
                      <dt className="mt-1 text-[13px] leading-snug text-brand-text-muted">{fig.label}</dt>
                      <dd className="text-[clamp(1.75rem,2.4vw,2.25rem)] font-semibold leading-none tracking-[-0.03em]">
                        <Accent f={f}>
                          <NumberTicker value={fig.value} />
                        </Accent>
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
              {f.highlights && (
                <ul className="mt-3 border-t border-brand-green/15">
                  {f.highlights.map((h) => (
                    <li key={h} className="border-b border-brand-green/15 py-2.5 text-[15px] leading-snug text-brand-green">
                      {h}
                    </li>
                  ))}
                </ul>
              )}
              {f.attribution && <p className="mt-4 text-[12px] leading-relaxed text-brand-text-muted">{f.attribution}</p>}
              {f.links.length > 0 && (
                <div className="mt-7 flex flex-col items-start gap-2.5">
                  {f.links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tap-target group inline-flex items-center gap-3 rounded-full bg-brand-green px-5 py-2.5 text-[12px] uppercase tracking-[0.14em] font-medium text-brand-bg transition-colors duration-300 hover:bg-[#606c38]"
                    >
                      <LetterSwap label={l.label} />
                      <span aria-hidden>&#8599;</span>
                    </a>
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* The films */}
        <AnimatePresence mode="wait">
          <motion.div
            key={f.id}
            initial={still ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={still ? undefined : { opacity: 0 }}
            transition={{ duration: 0.8, delay: still ? 0 : 0.1 + at(0.6), ease }}
            className="mt-20 grid gap-8 border-t border-brand-green/15 pt-12 md:mt-28 md:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] md:gap-10 md:pt-16"
          >
            <p className="text-[11px] uppercase tracking-[0.14em] text-brand-text-muted">
              {f.films.length > 1 ? "The films" : "The film"}
            </p>
            {f.films.length > 0 ? (
              <div className={`grid gap-6 ${f.films.length > 1 ? "lg:grid-cols-2" : ""}`}>
                {f.films.map((film) => (
                  <div key={film.videoId}>
                    <div className="overflow-hidden bg-black">
                      <VideoPlayer
                        videoId={film.videoId}
                        videoHash={film.videoHash}
                        title={film.title}
                        poster={film.poster ?? f.image.src}
                      />
                    </div>
                    {f.films.length > 1 && <p className="mt-3 text-[15px] font-medium tracking-[-0.02em] text-brand-green">{film.title}</p>}
                  </div>
                ))}
              </div>
            ) : (
              <p className="max-w-md text-[17px] leading-relaxed text-brand-text">
                The film is still to come. It will be shown here once it&rsquo;s released.
              </p>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Where the films were shown */}
        {f.screened && (
          <AnimatePresence mode="wait">
            <motion.div
              key={f.id}
              initial={still ? false : { opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={still ? undefined : { opacity: 0 }}
              transition={{ duration: 0.8, delay: still ? 0 : 0.12 + at(0.6), ease }}
              className="mt-16 grid gap-8 border-t border-brand-green/15 pt-12 md:mt-20 md:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] md:gap-10 md:pt-16"
            >
              <p className="text-[11px] uppercase tracking-[0.14em] text-brand-text-muted">On the big screen</p>
              <div>
                <p className="text-[clamp(1.35rem,2.1vw,1.75rem)] font-medium leading-[1.3] tracking-[-0.02em] text-brand-green">
                  {f.screened.label}
                </p>
                <div className="mt-6 grid gap-2 sm:grid-cols-2 md:gap-3">
                  {f.screened.images.map((s) => (
                    <div key={s.src} className="relative aspect-[3/2] overflow-hidden bg-brand-card">
                      <Image
                        src={s.src}
                        alt={s.alt}
                        fill
                        sizes="(max-width: 639px) 100vw, 36vw"
                        className="object-cover"
                        style={s.position ? { objectPosition: s.position } : undefined}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        )}

        {/* The full story */}
        <AnimatePresence mode="wait">
          <motion.div
            key={f.id}
            initial={still ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={still ? undefined : { opacity: 0 }}
            transition={{ duration: 0.8, delay: still ? 0 : 0.15 + at(0.6), ease }}
            className="mt-16 grid gap-12 border-t border-brand-green/15 pt-12 md:mt-20 md:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] md:gap-10 md:pt-16"
          >
            <p className="text-[11px] uppercase tracking-[0.14em] text-brand-text-muted">The story</p>
            <div>
              <div className="max-w-[68ch] columns-1 gap-10 space-y-5 text-[17px] leading-[1.7] text-brand-text lg:columns-2 lg:space-y-0 [&>p]:mb-5 [&>p]:break-inside-avoid">
                {f.body.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

      </div>

      {/* More pictures, drifting past, edge to edge */}
      <AnimatePresence mode="wait">
        <motion.div
          key={f.id}
          className="-mx-6 mt-16 md:-mx-10 md:mt-20"
          initial={still ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={still ? undefined : { opacity: 0 }}
          transition={{ duration: 0.8, ease }}
        >
          <Gallery images={galleryFor(f)} label={`More from ${f.title}`} />
        </motion.div>
      </AnimatePresence>

      <div className="mx-auto max-w-[1600px]">
        {/* On to the next */}
        <div className="mt-16 flex flex-wrap items-end justify-between gap-6 border-t border-brand-green/15 pt-8">
          <button type="button" onClick={onClose} className="tap-target text-[12px] uppercase tracking-[0.14em] text-brand-text-muted hover:text-brand-green">
            &larr; All stories
          </button>
          {next !== null ? (
            <button type="button" onClick={() => onOpen(next)} className="group text-right">
              <span className="block text-[11px] uppercase tracking-[0.14em] text-brand-text-muted">Next story</span>
              <span className={`mt-2 block text-[clamp(2rem,4.2vw,4rem)] uppercase leading-none transition-transform duration-500 group-hover:-translate-x-2 ${disp}`}>
                <Accent f={features[next]}>{features[next].title} &rarr;</Accent>
              </span>
            </button>
          ) : (
            <button type="button" onClick={() => onOpen(0)} className="group text-right">
              <span className="block text-[11px] uppercase tracking-[0.14em] text-brand-text-muted">Back to the first</span>
              <span className={`mt-2 block text-[clamp(2rem,4.2vw,4rem)] uppercase leading-none ${disp}`}>
                <Accent f={features[0]}>{features[0].title} &rarr;</Accent>
              </span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Stories({ features, maps }: Props) {
  const prefersStill = useReducedMotion();
  const hydrated = useSyncExternalStore(noop, () => true, () => false);
  const still = hydrated && !!prefersStill;
  const [active, setActive] = useState<number | null>(null);
  const [dir, setDir] = useState(1);
  const ref = useRef<HTMLElement>(null);

  const open = useCallback(
    (k: number) => {
      setDir(active === null || k > active ? 1 : -1);
      setActive(k);
      // Bring the top of the section into view once the change has begun
      window.setTimeout(() => ref.current && scrollToElement(ref.current), 60);
    },
    [active]
  );
  const close = useCallback(() => {
    setActive(null);
    window.setTimeout(() => ref.current && scrollToElement(ref.current), 60);
  }, []);

  // Arrow keys move between stories while the section is in view; Escape goes back
  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      const target = e.target as HTMLElement;
      if (target.closest("input, textarea, select")) return;
      if (e.key === "ArrowRight" && active < features.length - 1) open(active + 1);
      else if (e.key === "ArrowLeft" && active > 0) open(active - 1);
      else if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, features.length, open, close]);

  // Opened from elsewhere on the page (the globe): "#story-<id>"
  useEffect(() => {
    const onOpen = (e: Event) => {
      const id = (e as CustomEvent<string>).detail?.replace(/^#story-/, "");
      const k = features.findIndex((f) => f.id === id);
      if (k >= 0) open(k);
    };
    window.addEventListener("impact:open", onOpen);
    return () => window.removeEventListener("impact:open", onOpen);
  }, [features, open]);

  return (
    <section ref={ref} id="stories" className="relative scroll-mt-20 bg-brand-bg" aria-labelledby={active === null ? "stories-heading" : "story-title"}>
      {/* Where the globe's places land before a story opens */}
      {features.map((f) => (
        <span key={f.id} id={`story-${f.id}`} className="absolute left-0 top-0" aria-hidden />
      ))}
      <LayoutGroup>
        {active === null ? (
          <Index features={features} onOpen={open} still={still} />
        ) : (
          <Detail features={features} maps={maps} k={active} dir={dir} onOpen={open} onClose={close} still={still} />
        )}
      </LayoutGroup>
    </section>
  );
}
