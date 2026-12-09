"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Eyebrow, Heading, Lede, Reveal } from "@/components/work-with-us/parts";

/*
 * People we've filmed — a scroll-driven "scale slider".
 *
 * The section pins while you scroll through it. Each portrait in turn becomes
 * the featured card: shown whole, at full size, at the right of the row.
 * Upcoming portraits trail to the left, each one a fixed step smaller. The
 * featured portrait holds still for part of every scroll step so it can be
 * looked at, then slides out to the right as the next one grows into place.
 */

type Person = { src: string; alt: string; ratio: number };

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
const STEP_VH = 50; // page scroll per portrait
const HOLD = 0.4; // share of each step the featured portrait rests in place

type Geo = { r: number; R0: number; w: number[]; h: number[] };

const mod = (a: number, m: number) => ((a % m) + m) % m;
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const smooth = (t: number) => t * t * (3 - 2 * t);

export default function PeopleSlider() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const geo = useRef<Geo | null>(null);
  const pos = useRef(0);
  const target = useRef(0);
  const raf = useRef(0);
  const lastFrame = useRef(0);
  const reduced = useRef(false);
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
    const idx = clamp(Math.round(p), 0, COUNT - 1);
    setCurrent((c) => (c === idx ? c : idx));
  }, []);

  /* ---------- animation loop: ease toward the scroll target ---------- */
  const wake = useCallback(() => {
    if (raf.current) return;
    lastFrame.current = 0;
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - (lastFrame.current || now)) / 1000);
      lastFrame.current = now;
      if (reduced.current) pos.current = target.current;
      else pos.current += (target.current - pos.current) * (1 - Math.exp(-9 * dt));
      const settling = Math.abs(target.current - pos.current) > 0.0005;
      if (!settling) pos.current = target.current;
      draw();
      raf.current = settling ? requestAnimationFrame(tick) : 0;
    };
    raf.current = requestAnimationFrame(tick);
  }, [draw]);

  /* ---------- scroll → position ---------- */
  const readScroll = useCallback(() => {
    const sec = sectionRef.current;
    if (!sec) return;
    const total = sec.offsetHeight - window.innerHeight;
    const prog = clamp(-sec.getBoundingClientRect().top / Math.max(1, total), 0, 1) * (COUNT - 1);
    const i = Math.floor(prog);
    const f = prog - i;
    target.current = Math.min(COUNT - 1, i + smooth(clamp((f - HOLD / 2) / (1 - HOLD), 0, 1)));
    wake();
  }, [wake]);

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
      readScroll();
      pos.current = target.current;
      draw();
    };
    relayout();
    const ro = new ResizeObserver(relayout);
    ro.observe(track);
    window.addEventListener("scroll", readScroll, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", readScroll);
      cancelAnimationFrame(raf.current);
      raf.current = 0;
    };
  }, [draw, readScroll]);

  /* ---------- jump to a portrait by scrolling the page ---------- */
  const goTo = useCallback((idx: number) => {
    const sec = sectionRef.current;
    if (!sec) return;
    const i = clamp(idx, 0, COUNT - 1);
    const total = sec.offsetHeight - window.innerHeight;
    const top = sec.getBoundingClientRect().top + window.scrollY + (i / (COUNT - 1)) * total;
    window.scrollTo({ top, behavior: reduced.current ? "auto" : "smooth" });
  }, []);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goTo(current + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goTo(current - 1);
    }
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="people-heading"
      className="relative bg-brand-bg"
      style={{ height: `calc(100svh + ${(COUNT - 1) * STEP_VH}svh)` }}
    >
      <div className="sticky top-0 h-[100svh] flex flex-col overflow-hidden">
        <div className="px-6 md:px-10 pt-24 md:pt-28">
          <Reveal className="mx-auto max-w-[1600px]">
            <Eyebrow>The people</Eyebrow>
            <div className="grid gap-5 lg:grid-cols-12 lg:gap-8 lg:items-center">
              <div className="lg:col-span-7">
                <Heading size="md">
                  <span id="people-heading">Faces from the backroads</span>
                </Heading>
              </div>
              <Lede className="lg:col-span-5">
                Weavers, fishers, farmers and elders. The people who let us into their lives, and
                whose stories we were trusted to carry.
              </Lede>
            </div>
          </Reveal>
        </div>

        <div
          ref={trackRef}
          role="region"
          aria-roledescription="carousel"
          aria-label="Portraits from our travels. Scroll to move through them."
          tabIndex={0}
          onKeyDown={onKeyDown}
          className="relative flex-1 min-h-0 mt-8 md:mt-10 outline-none focus-visible:ring-2 focus-visible:ring-[#606c38]/60"
        >
          {PEOPLE.map((person, i) => (
            <div
              key={person.src}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              className="absolute left-0 bottom-0 overflow-hidden bg-brand-card cursor-pointer opacity-0"
              onClick={() => i !== current && goTo(i)}
            >
              <Image
                src={person.src}
                alt={person.alt}
                fill
                draggable={false}
                quality={90}
                sizes="(min-width: 1024px) 60vw, (min-width: 640px) 70vw, 92vw"
                className="object-cover pointer-events-none"
                priority={i < 2}
              />
            </div>
          ))}
        </div>

        <div className="px-6 md:px-10 py-5 md:py-6">
          <div className="mx-auto max-w-[1600px] flex items-center justify-between">
            <p className="text-[12px] uppercase tracking-[0.14em] text-brand-text-muted tabular-nums" aria-live="polite">
              <span className="sr-only">Portrait </span>
              {String(current + 1).padStart(2, "0")}
              <span aria-hidden> / </span>
              <span className="sr-only"> of </span>
              {String(COUNT).padStart(2, "0")}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => goTo(current - 1)}
                disabled={current === 0}
                aria-label="Previous portrait"
                className="h-11 w-11 grid place-items-center border border-brand-green/25 text-brand-green transition-colors hover:bg-brand-green hover:text-brand-cream disabled:opacity-30 disabled:pointer-events-none"
              >
                <span aria-hidden>←</span>
              </button>
              <button
                type="button"
                onClick={() => goTo(current + 1)}
                disabled={current === COUNT - 1}
                aria-label="Next portrait"
                className="h-11 w-11 grid place-items-center border border-brand-green/25 text-brand-green transition-colors hover:bg-brand-green hover:text-brand-cream disabled:opacity-30 disabled:pointer-events-none"
              >
                <span aria-hidden>→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
