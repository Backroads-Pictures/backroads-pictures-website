"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "framer-motion";
import type { Feature } from "@/data/impact-v2";
import NumberTicker from "@/components/fancy/NumberTicker";
import LetterSwap from "@/components/fancy/LetterSwap";
import VideoPlayer from "@/components/video/VideoPlayer";
import { scrollToElement } from "./scroll";

/*
 * 04 — Stories in motion: you choose which story to open.
 *
 * At first, an index in the archive's form: a row per story (number, title,
 * place and its coordinates, year, issue) with its frames running to the
 * right; moving across a row picks out the nearest frame, the title takes the
 * story's colour, and a small tag follows the pointer. Choose one and its
 * first frame opens into the full picture (laid out after Valentin Mor's): the title large in the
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
        className={`object-cover transition-[filter] duration-700 ${on ? "grayscale-0" : "grayscale"}`}
        style={f.image.position ? { objectPosition: f.image.position } : undefined}
      />
    </motion.div>
  );
}

/* 0.3, 36.9 → 00°18′N 36°54′E */
function dms(lat: number, lng: number) {
  const part = (v: number, pos: string, neg: string) => {
    const a = Math.abs(v);
    const d = Math.floor(a);
    const m = Math.round((a - d) * 60);
    return `${String(d).padStart(2, "0")}°${String(m).padStart(2, "0")}′${v >= 0 ? pos : neg}`;
  };
  return `${part(lat, "N", "S")} ${part(lng, "E", "W")}`;
}

// The table's columns, from lg; narrower screens stack title over frames
const cols =
  "lg:grid-cols-[2.5rem_minmax(0,17rem)_minmax(0,10.5rem)_4.5rem_minmax(0,9rem)_minmax(0,1fr)] xl:grid-cols-[3rem_minmax(0,19rem)_minmax(0,12rem)_5rem_minmax(0,10rem)_minmax(0,1fr)]";

/* The index: one row per story, as in the archive, its frames running right */
function Index({ features, onOpen, still }: { features: Feature[]; onOpen: (k: number) => void; still: boolean }) {
  const [active, setActive] = useState<{ row: number; frame: number } | null>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const tagRef = useRef<HTMLSpanElement>(null);
  const strips = useRef<(HTMLSpanElement | null)[]>([]);

  // The frame nearest the pointer across a row, and the tag that follows it
  const move = (e: React.PointerEvent, row: number) => {
    if (e.pointerType !== "mouse") return;
    const frames = strips.current[row]?.children;
    let best = 0;
    let dist = Infinity;
    for (let k = 0; frames && k < frames.length; k++) {
      const r = frames[k].getBoundingClientRect();
      const d = Math.abs(r.left + r.width / 2 - e.clientX);
      if (d < dist) {
        dist = d;
        best = k;
      }
    }
    if (active?.row !== row || active.frame !== best) setActive({ row, frame: best });
    const list = listRef.current?.getBoundingClientRect();
    if (tagRef.current && list) {
      tagRef.current.style.transform = `translate(${e.clientX - list.left + 14}px, ${e.clientY - list.top + 16}px)`;
    }
  };

  return (
    <div className="px-6 pb-24 pt-24 md:px-10 md:pb-32 md:pt-28">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid gap-6 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:items-end md:gap-16">
          <div>
            <p className="text-[12px] uppercase tracking-[0.14em] text-brand-text-muted">Selected work</p>
            <h2
              id="stories-heading"
              className="mt-5 text-[clamp(2.4rem,5.4vw,5rem)] font-medium leading-[1.02] tracking-[-0.04em] text-brand-green"
            >
              Stories in motion.
            </h2>
          </div>
          <p className="max-w-md text-[18px] leading-relaxed text-brand-text md:pb-3">
            A collection of films and partnerships that have taken our work beyond the screen. Choose one to open it.
          </p>
        </div>

        {/* Column heads */}
        <div
          aria-hidden
          className={`mt-14 hidden border-b border-brand-green/15 pb-3 text-[10px] uppercase tracking-[0.14em] text-brand-text-muted md:mt-20 lg:grid lg:gap-x-6 ${cols}`}
        >
          <span>Nº</span>
          <span>Film</span>
          <span>Place</span>
          <span>Year</span>
          <span>Issue</span>
          <span className="text-right">Stills</span>
        </div>

        <ol ref={listRef} className="relative mt-10 border-t border-brand-green/15 lg:mt-0 lg:border-t-0" onPointerLeave={() => setActive(null)}>
          {features.map((f, k) => {
            const frames = [f.image.src, ...f.stills.filter((s) => s !== f.image.src)];
            const on = active?.row === k;
            return (
              <motion.li
                key={f.id}
                className="border-b border-brand-green/15"
                initial={still ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 0.9, delay: k * 0.08, ease }}
              >
                <button
                  type="button"
                  onClick={() => onOpen(k)}
                  onPointerMove={(e) => move(e, k)}
                  data-no-cursor-grow
                  className={`group grid w-full grid-cols-[minmax(0,1fr)] items-start gap-x-6 gap-y-4 py-6 text-left lg:items-center lg:py-7 ${cols}`}
                >
                  <span className="hidden text-[11px] uppercase tracking-[0.14em] text-brand-text-muted lg:block">
                    {String(k + 1).padStart(2, "0")}
                  </span>
                  <span className="flex items-baseline justify-between gap-4 lg:block">
                    <span className="text-[clamp(1.75rem,2.6vw,2.6rem)] font-medium leading-[1.02] tracking-[-0.035em]">
                      {on ? <Accent f={f}>{f.title}</Accent> : <span className="text-brand-green">{f.title}</span>}
                    </span>
                    <span className="shrink-0 text-[11px] uppercase tracking-[0.14em] text-brand-text-muted lg:hidden">{f.year}</span>
                  </span>
                  <span className="hidden lg:block">
                    <span className="block text-[11px] uppercase tracking-[0.12em] text-brand-green">{f.place}</span>
                    <span className="mt-1 block text-[10px] uppercase tracking-[0.12em] text-brand-text-muted">
                      {f.region.markers.length > 2
                        ? `${f.region.markers.length} places`
                        : dms(f.region.markers[0].lat, f.region.markers[0].lon)}
                    </span>
                  </span>
                  <span className="hidden text-[11px] uppercase tracking-[0.12em] text-brand-green lg:block">{f.year}</span>
                  <span className="hidden text-[11px] uppercase tracking-[0.12em] text-brand-text-muted lg:block">{f.issue}</span>

                  {/* The contact strip; its first frame opens into the story's picture */}
                  <span
                    ref={(el) => {
                      strips.current[k] = el;
                    }}
                    className="flex gap-1.5"
                  >
                    {frames.slice(0, 4).map((src, n) => {
                      const lit = on && active?.frame === n;
                      const box = `relative aspect-[3/2] min-w-0 flex-1 overflow-hidden bg-brand-card outline-offset-2 transition-[outline-color,transform] duration-200 ${
                        lit ? "z-[1] scale-[1.05] outline outline-1 outline-brand-green" : "outline outline-1 outline-transparent"
                      } ${n === 3 ? "hidden md:block lg:hidden 2xl:block" : ""}`;
                      return n === 0 ? (
                        <motion.span key={src} layoutId={`story-${f.id}`} className={box} transition={{ duration: 0.9, ease }}>
                          <Image
                            src={src}
                            alt=""
                            fill
                            sizes="(max-width: 1023px) 33vw, 220px"
                            className="object-cover"
                            style={f.image.position ? { objectPosition: f.image.position } : undefined}
                          />
                        </motion.span>
                      ) : (
                        <span key={src} className={box}>
                          <Image src={src} alt="" fill sizes="(max-width: 1023px) 33vw, 220px" className="object-cover" />
                        </span>
                      );
                    })}
                  </span>
                </button>
              </motion.li>
            );
          })}
          <span
            ref={tagRef}
            aria-hidden
            className={`pointer-events-none absolute left-0 top-0 z-10 hidden whitespace-nowrap bg-brand-green px-1.5 py-0.5 text-[10px] uppercase tracking-[0.12em] text-brand-bg transition-opacity duration-150 md:block ${
              active ? "opacity-100" : "opacity-0"
            }`}
          >
            Open the story
          </span>
        </ol>
      </div>
    </div>
  );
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

  return (
    <div className="px-6 pb-24 pt-24 md:px-10 md:pb-32 md:pt-28">
      <div className="mx-auto max-w-[1600px]">
        {/* Back, and where we are */}
        <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-brand-text-muted">
          <button type="button" onClick={onClose} className="tap-target group inline-flex items-center gap-2 hover:text-brand-green">
            <span aria-hidden className="transition-transform duration-300 group-hover:-translate-x-1">
              &larr;
            </span>
            All stories
          </button>
          <span>
            Story {k + 1} of {features.length}
          </span>
        </div>

        {/* Title and number, in the story's colour */}
        <div className="mt-8 flex items-start justify-between gap-6">
          <h3 id="story-title" className="min-w-0 overflow-hidden" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={f.id}
                className={`block text-[clamp(2.75rem,8vw,8.5rem)] uppercase leading-[0.88] ${disp}`}
                initial={{ y: `${105 * dir * slide}%` }}
                animate={{ y: 0, transition: { duration: still ? 0 : 0.75, ease } }}
                exit={{ y: `${-105 * dir * slide}%`, transition: { duration: still ? 0 : 0.35, ease: [0.55, 0, 1, 0.45] } }}
              >
                <Accent f={f}>{f.title}</Accent>
              </motion.span>
            </AnimatePresence>
          </h3>
          <p className={`shrink-0 overflow-hidden text-[clamp(1.75rem,5vw,5.5rem)] leading-[0.88] ${disp}`}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={f.id}
                className="block"
                initial={{ y: `${105 * dir * slide}%` }}
                animate={{ y: 0, transition: { duration: still ? 0 : 0.75, ease } }}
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
              <button
                key={features[prev].id}
                type="button"
                onClick={() => onOpen(prev)}
                aria-label={`Previous story: ${features[prev].title}`}
                className="group relative w-[72%]"
              >
                <Strip f={features[prev]} on={false} className="h-16 w-full md:h-20" sizes="440px" />
                <span className="absolute inset-0 flex items-center justify-center text-[10px] uppercase tracking-[0.14em] text-[#ebe4d9] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  &uarr; {features[prev].title}
                </span>
              </button>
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
              <button
                key={features[next].id}
                type="button"
                onClick={() => onOpen(next)}
                aria-label={`Next story: ${features[next].title}`}
                className="group relative w-[72%]"
              >
                <Strip f={features[next]} on={false} className="h-16 w-full md:h-20" sizes="440px" />
                <span className="absolute inset-0 flex items-center justify-center text-[10px] uppercase tracking-[0.14em] text-[#ebe4d9] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  &darr; {features[next].title}
                </span>
              </button>
            ) : (
              <span className="h-16 md:h-20" aria-hidden />
            )}
          </div>

          {/* Facts, the opening line, and the map */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={f.id}
              className="md:order-1"
              initial={still ? false : { opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={still ? undefined : { opacity: 0, x: 20 }}
              transition={{ duration: 0.7, ease }}
            >
              <dl className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-y-2.5 text-[14px] leading-snug">
                <dt className="text-[11px] uppercase tracking-[0.14em] text-brand-text-muted">Where</dt>
                <dd className="text-brand-green">{f.location}</dd>
                <dt className="text-[11px] uppercase tracking-[0.14em] text-brand-text-muted">Year</dt>
                <dd className="text-brand-green">{f.year}</dd>
                {f.partner && (
                  <>
                    <dt className="text-[11px] uppercase tracking-[0.14em] text-brand-text-muted">With</dt>
                    <dd className="text-brand-green">{f.partner}</dd>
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
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={f.id}
              className="md:order-3"
              initial={still ? false : { opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={still ? undefined : { opacity: 0, x: -20 }}
              transition={{ duration: 0.7, delay: still ? 0 : 0.08, ease }}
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
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={f.id}
            initial={still ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={still ? undefined : { opacity: 0 }}
            transition={{ duration: 0.8, delay: still ? 0 : 0.1, ease }}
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

        {/* The full story */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={f.id}
            initial={still ? false : { opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={still ? undefined : { opacity: 0 }}
            transition={{ duration: 0.8, delay: still ? 0 : 0.15, ease }}
            className="mt-16 grid gap-12 border-t border-brand-green/15 pt-12 md:mt-20 md:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] md:gap-10 md:pt-16"
          >
            <p className="text-[11px] uppercase tracking-[0.14em] text-brand-text-muted">The story</p>
            <div>
              <div className="max-w-[68ch] columns-1 gap-10 space-y-5 text-[17px] leading-[1.7] text-brand-text lg:columns-2 lg:space-y-0 [&>p]:mb-5 [&>p]:break-inside-avoid">
                {f.body.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
              <div className="mt-12 grid grid-cols-2 gap-2 md:gap-3">
                {f.secondary.map((s, i) => (
                  <div key={s.src} className={`relative aspect-[4/5] overflow-hidden ${i === 1 ? "mt-10 md:mt-20" : ""}`}>
                    <Image src={s.src} alt={s.alt} fill sizes="(max-width: 767px) 50vw, 36vw" className="object-cover" />
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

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
