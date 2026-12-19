"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Eyebrow, Heading, Lede, Reveal } from "@/components/work-with-us/parts";

/*
 * People we've filmed — a self-playing "scale slider".
 *
 * One row of portraits, bottom-aligned. The featured portrait sits whole and
 * at full size on the right; the rest trail to the left, each a fixed step
 * smaller. Every few seconds the featured portrait slides out to the right
 * and the next one grows into its place. The row loops forever and never
 * holds the page: visitors can scroll past it at any time.
 *
 * It pauses while hovered, while off screen and after any manual input.
 * Arrows, arrow keys, a click on a smaller portrait, or a swipe also move it.
 */

/* A living archive: add each portrait's caption (name, place, film) as we
   have it; a portrait without one simply shows none */
type Person = {
  src: string;
  alt: string;
  ratio: number;
  caption?: { name?: string; location?: string; film?: string };
};

const PEOPLE: Person[] = [
  { src: "/images/about/people/person-01.jpg", ratio: 0.667, alt: "An elder in a red headscarf and neckerchief" },
  { src: "/images/about/people/person-09.jpg", ratio: 0.7998, alt: "An elder fisherman in the shallows holding his catch and a coiled net" },
  { src: "/images/about/people/person-02.jpg", ratio: 0.7998, alt: "A woman framed by bright orange and blue weaving threads" },
  { src: "/images/about/people/person-12.jpg", ratio: 1.4961, alt: "A man in a straw hat against teal shutters and a yellow wall" },
  { src: "/images/about/people/person-03.jpg", ratio: 0.6533, alt: "A man and a boy riding a white donkey past date palms, in black and white" },
  { src: "/images/about/people/person-04.jpg", ratio: 0.7998, alt: "A man in the rainforest resting a machete on his shoulder" },
  { src: "/images/about/people/person-10.jpg", ratio: 1.5085, alt: "A woman cooking tortillas on a clay comal" },
  { src: "/images/about/people/person-05.jpg", ratio: 0.7998, alt: "A smiling man in a Bhutanese gho" },
  { src: "/images/about/people/person-13.jpg", ratio: 1.494, alt: "A face beneath a knitted Andean hat, layered with clouds in a double exposure" },
  { src: "/images/about/people/person-06.jpg", ratio: 0.7036, alt: "A man in a fur-lined hood holding a rifle in deep snow" },
  { src: "/images/about/people/person-11.jpg", ratio: 1.4715, alt: "A sculptor beside shelves of his carved stone faces, in black and white" },
  { src: "/images/about/people/person-07.jpg", ratio: 0.6665, alt: "A smiling woman in a red shawl beside the water" },
  { src: "/images/about/people/person-08.jpg", ratio: 0.6704, alt: "A woman in a bowler hat with her alpaca, snowy peaks behind" },
];

const COUNT = PEOPLE.length;
const GAP = 0.05; // gap after a card, as a share of its width
const AUTOPLAY_MS = 4200; // time between portraits
const IDLE_AFTER_INPUT_MS = 6000; // pause after someone clicks, swipes or uses the keys

type Geo = { r: number; R0: number; w: number[]; h: number[] };

const mod = (a: number, m: number) => ((a % m) + m) % m;
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

export default function PeopleSlider() {
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const geo = useRef<Geo | null>(null);
  const pos = useRef(0); // current position, in portraits (unbounded, loops via mod)
  const target = useRef(0);
  const raf = useRef(0);
  const lastFrame = useRef(0);
  const lastInput = useRef(0);
  const inView = useRef(false);
  const hovered = useRef(false);
  const reduced = useRef(false);
  const dragged = useRef(false);
  const drag = useRef<{
    id: number;
    x0: number;
    y0: number;
    t0: number;
    active: boolean;
    lastX: number;
    lastT: number;
    v: number;
  } | null>(null);
  const [current, setCurrent] = useState(0);

  /* ---------- drawing ---------- */
  const draw = useCallback(() => {
    const g = geo.current;
    if (!g) return;
    const p = pos.current;
    // Slot in [-1, COUNT - 1): 0 is featured, -1 has left the row to the right.
    const order = PEOPLE.map((_, i) => ({ i, s: mod(i - p + 1, COUNT) - 1 })).sort((a, b) => a.s - b.s);
    let right = g.R0;
    for (const { i, s } of order) {
      const el = cardRefs.current[i];
      if (!el) continue;
      const w0 = g.w[i];
      let x: number;
      let k: number;
      let opacity: number;
      if (s < 0) {
        // Leaving: full size, sliding out to the right and fading.
        k = 1;
        x = g.R0 - w0 + w0 * (1 + GAP) * -s;
        opacity = 1 + s;
        right = x - GAP * w0;
      } else {
        k = Math.pow(g.r, s);
        const w = w0 * k;
        x = right - w;
        // Let the far tail of tiny cards dissolve instead of piling up.
        opacity = clamp((k - 0.06) / 0.1, 0, 1);
        right = x - GAP * w;
      }
      // Resize rather than scale, so every card is drawn at its real size and stays sharp.
      el.style.width = `${(w0 * k).toFixed(2)}px`;
      el.style.height = `${(g.h[i] * k).toFixed(2)}px`;
      el.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
      el.style.opacity = opacity.toFixed(3);
      el.style.zIndex = String(200 - Math.round(s * 10));
    }
    const idx = mod(Math.round(p), COUNT);
    setCurrent((c) => (c === idx ? c : idx));
  }, []);

  /* ---------- animation loop: ease toward the target ---------- */
  const wake = useCallback(() => {
    if (raf.current) return;
    lastFrame.current = 0;
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - (lastFrame.current || now)) / 1000);
      lastFrame.current = now;
      if (reduced.current) {
        pos.current = target.current;
      } else {
        const k = drag.current?.active ? 22 : 4.5;
        pos.current += (target.current - pos.current) * (1 - Math.exp(-k * dt));
      }
      const settling = Math.abs(target.current - pos.current) > 0.0005;
      if (!settling) pos.current = target.current;
      draw();
      raf.current = settling || drag.current?.active ? requestAnimationFrame(tick) : 0;
    };
    raf.current = requestAnimationFrame(tick);
  }, [draw]);

  const go = useCallback(
    (delta: number) => {
      target.current = Math.round(target.current) + delta;
      lastInput.current = performance.now();
      wake();
    },
    [wake],
  );

  /* ---------- layout ---------- */
  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const track = trackRef.current;
    if (!track) return;
    const relayout = () => {
      const W = track.clientWidth;
      const H = track.clientHeight;
      const pad = W >= 768 ? 40 : 24;
      const R0 = W - pad;
      const capW = W >= 1024 ? W * 0.6 : W >= 640 ? W * 0.7 : W - pad * 2;
      const h = PEOPLE.map((p) => Math.min(H, capW / p.ratio));
      const w = PEOPLE.map((p, i) => h[i] * p.ratio);
      const avg = w.reduce((a, b) => a + b, 0) / COUNT;
      // Pick the size step so the trailing row reaches the left edge.
      const r = clamp(1 - (avg * (1 + GAP)) / R0, 0.4, 0.72);
      geo.current = { r, R0, w, h };
      draw();
    };
    relayout();
    const ro = new ResizeObserver(relayout);
    ro.observe(track);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf.current);
      raf.current = 0;
    };
  }, [draw]);

  /* ---------- autoplay, only while on screen ---------- */
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const io = new IntersectionObserver(
      ([e]) => {
        inView.current = e.isIntersecting;
      },
      { threshold: 0.25 },
    );
    io.observe(track);
    const id = window.setInterval(() => {
      if (reduced.current || !inView.current || hovered.current || drag.current || document.hidden) return;
      if (performance.now() - lastInput.current < IDLE_AFTER_INPUT_MS) return;
      target.current = Math.round(target.current) + 1;
      wake();
    }, AUTOPLAY_MS);
    return () => {
      io.disconnect();
      window.clearInterval(id);
    };
  }, [wake]);

  /* ---------- swipe / drag ---------- */
  const slotPx = () => {
    const g = geo.current;
    if (!g) return 300;
    return (g.w.reduce((a, b) => a + b, 0) / COUNT) * (1 + GAP);
  };

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const now = performance.now();
    dragged.current = false;
    drag.current = { id: e.pointerId, x0: e.clientX, y0: e.clientY, t0: target.current, active: false, lastX: e.clientX, lastT: now, v: 0 };
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x0;
    const dy = e.clientY - d.y0;
    if (!d.active) {
      if (Math.abs(dx) < 6 || Math.abs(dx) < Math.abs(dy)) {
        if (Math.abs(dy) > 10) drag.current = null; // a vertical swipe is a page scroll
        return;
      }
      d.active = true;
      dragged.current = true;
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    }
    const now = performance.now();
    const dt = Math.max(1, now - d.lastT);
    d.v = 0.8 * ((e.clientX - d.lastX) / dt) + 0.2 * d.v;
    d.lastX = e.clientX;
    d.lastT = now;
    // Dragging right pulls the next portrait in, matching the direction cards travel.
    target.current = d.t0 + dx / slotPx();
    lastInput.current = now;
    wake();
  };

  const endDrag = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    if (!d.active) return;
    const fling = reduced.current ? 0 : (d.v * 260) / slotPx();
    target.current = Math.round(target.current + clamp(fling, -3, 3));
    lastInput.current = performance.now();
    wake();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(-1);
    }
  };

  return (
    <section aria-labelledby="people-heading" className="bg-brand-bg py-24 lg:py-32 overflow-hidden">
      <div className="px-6 md:px-10 mb-10 md:mb-14">
        <Reveal className="mx-auto max-w-[1600px]">
          <Eyebrow>The people</Eyebrow>
          <div className="grid gap-5 lg:grid-cols-12 lg:gap-8 lg:items-center">
            <div className="lg:col-span-7">
              <Heading size="md">
                <span id="people-heading">Faces from the Backroads.</span>
              </Heading>
            </div>
            <Lede className="lg:col-span-5">
              We&rsquo;ve traveled a long way to discover that the best part of going anywhere is getting to know
              the people who live there.
            </Lede>
          </div>
        </Reveal>
      </div>

      <div
        ref={trackRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Portraits from our travels"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") hovered.current = true;
        }}
        onPointerLeave={() => {
          hovered.current = false;
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        /* isolate: the portraits stack with z-index up to 200 among themselves;
           without their own stacking context they'd also stack above the
           fixed header and the menu while the row is on screen */
        className="relative isolate w-full h-[min(60svh,150vw)] md:h-[min(66svh,760px)] select-none touch-pan-y outline-none focus-visible:ring-2 focus-visible:ring-[#606c38]/60"
      >
        {PEOPLE.map((person, i) => (
          <div
            key={person.src}
            ref={(el) => {
              cardRefs.current[i] = el;
            }}
            className="group absolute left-0 bottom-0 overflow-hidden bg-brand-card cursor-pointer opacity-0"
            onClick={() => {
              if (dragged.current) return;
              const s = mod(i - Math.round(target.current) + 1, COUNT) - 1;
              if (s !== 0) go(s);
            }}
          >
            <Image
              src={person.src}
              alt={person.alt}
              fill
              draggable={false}
              quality={80}
              // Sized for the card at its largest (featured): portraits are narrower than landscapes
              sizes={
                person.ratio < 1
                  ? "(min-width: 1024px) 40vw, (min-width: 640px) 55vw, 92vw"
                  : "(min-width: 1024px) 60vw, (min-width: 640px) 70vw, 92vw"
              }
              className="object-cover pointer-events-none"
              // Near the bottom of About: the first two load early but behind the hero
              {...(i < 2 ? { loading: "eager" as const, fetchPriority: "low" as const } : {})}
            />
            {person.caption && (
              <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent px-4 pb-3.5 pt-10 text-[#ebe4d9] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                {person.caption.name && (
                  <span className="block text-[12px] font-medium uppercase tracking-[0.12em]">{person.caption.name}</span>
                )}
                {person.caption.location && <span className="block text-[13px]">{person.caption.location}</span>}
                {person.caption.film && <span className="block text-[13px] italic opacity-85">{person.caption.film}</span>}
              </span>
            )}
          </div>
        ))}
      </div>

      <div className="px-6 md:px-10 mt-6 md:mt-8">
        <div className="mx-auto max-w-[1600px] flex items-center justify-between">
          <div className="flex min-w-0 items-baseline gap-5" aria-live="polite">
            <p className="text-[12px] uppercase tracking-[0.14em] text-brand-text-muted tabular-nums">
              <span className="sr-only">Portrait </span>
              {String(current + 1).padStart(2, "0")}
              <span aria-hidden> / </span>
              <span className="sr-only"> of </span>
              {String(COUNT).padStart(2, "0")}
            </p>
            {PEOPLE[current]?.caption && (
              <p className="min-w-0 truncate text-[13px] text-brand-text">
                {[PEOPLE[current].caption?.name, PEOPLE[current].caption?.location, PEOPLE[current].caption?.film]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous portrait"
              className="h-11 w-11 grid place-items-center border border-brand-green/25 text-brand-green transition-colors hover:bg-brand-green hover:text-brand-bg"
            >
              <span aria-hidden>←</span>
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next portrait"
              className="h-11 w-11 grid place-items-center border border-brand-green/25 text-brand-green transition-colors hover:bg-brand-green hover:text-brand-bg"
            >
              <span aria-hidden>→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
