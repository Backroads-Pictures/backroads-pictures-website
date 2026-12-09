"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Eyebrow, Heading, Lede, Reveal } from "@/components/work-with-us/parts";

/*
 * People we've filmed — a looping "scale slider".
 *
 * Cards sit in one bottom-aligned row. Each step to the left is a fixed
 * fraction smaller, so the row shrinks evenly toward the left edge and the
 * biggest card is cropped by the right edge. The row drifts one card at a
 * time and holds; it can also be dragged, nudged with the arrows, or pushed
 * along by scrolling the page.
 *
 * Geometry, with s = slot (0 = biggest, growing to the left):
 *   width(s) = L · r^s
 *   right(s) = R0 − L(1 + GAP) · (1 − r^s) / (1 − r)
 * The formula is continuous in s, so cards slide and scale in one motion.
 */

const PEOPLE = [
  { src: "/images/about/people/person-01.jpg", alt: "An elder in a red headscarf and neckerchief" },
  { src: "/images/about/people/person-09.jpg", alt: "An elder fisherman in the shallows holding his catch and a coiled net" },
  { src: "/images/about/people/person-02.jpg", alt: "A woman framed by bright orange and blue weaving threads" },
  { src: "/images/about/people/person-12.jpg", alt: "A man in a straw hat against teal shutters and a yellow wall" },
  { src: "/images/about/people/person-03.jpg", alt: "A man and a boy riding a white donkey past date palms, in black and white" },
  { src: "/images/about/people/person-04.jpg", alt: "A man in the rainforest resting a machete on his shoulder" },
  { src: "/images/about/people/person-10.jpg", alt: "A woman cooking tortillas on a clay comal" },
  { src: "/images/about/people/person-05.jpg", alt: "A smiling man in a Bhutanese gho" },
  { src: "/images/about/people/person-13.jpg", alt: "A face beneath a knitted Andean hat, layered with clouds in a double exposure" },
  { src: "/images/about/people/person-06.jpg", alt: "A man in a fur-lined hood holding a rifle in deep snow" },
  { src: "/images/about/people/person-11.jpg", alt: "A sculptor beside shelves of his carved stone faces, in black and white" },
  { src: "/images/about/people/person-07.jpg", alt: "A smiling woman in a red shawl beside the water" },
  { src: "/images/about/people/person-08.jpg", alt: "A woman in a bowler hat with her alpaca, snowy peaks behind" },
];

const COUNT = PEOPLE.length;
const ASPECT = 1.25; // card height / width (4:5)
const GAP = 0.06; // gap after a card, as a share of its width
const CROP = 0.35; // share of the biggest card hidden past the right edge
const AUTOPLAY_MS = 3600;
const IDLE_AFTER_INPUT_MS = 2600;

type Geo = { L: number; r: number; R0: number; n: number; H: number };

function measure(W: number, vh: number): Geo {
  const base = W >= 1024 ? 5 : W >= 640 ? 4 : 3;
  const min = W >= 1024 ? 0.3 : W >= 640 ? 0.32 : 0.4;
  const maxH = vh * 0.66;
  let n = base;
  let r = 0;
  let L = 0;
  // Add (fractional) slots until the biggest card fits the height budget.
  for (;;) {
    r = Math.pow(min, 1 / (n - 1));
    const S = (1 - Math.pow(r, n - 1)) / (1 - r);
    L = W / ((1 + GAP) * S + Math.pow(r, n - 1) - CROP);
    if (L * ASPECT <= maxH || n >= 6) break;
    n += 0.25;
  }
  return { L, r, R0: W + CROP * L, n, H: L * ASPECT };
}

const mod = (a: number, m: number) => ((a % m) + m) % m;

export default function PeopleSlider() {
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const geo = useRef<Geo | null>(null);
  const pos = useRef(0); // current position, in cards
  const target = useRef(0); // where pos is easing toward
  const lastInput = useRef(0);
  const inView = useRef(false);
  const reduced = useRef(false);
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
  const raf = useRef(0);
  const lastFrame = useRef(0);
  const dragged = useRef(false); // suppresses the click that ends a drag

  const [height, setHeight] = useState<number | null>(null);
  const [current, setCurrent] = useState(0);

  /* ---------- drawing ---------- */
  const draw = useCallback(() => {
    const g = geo.current;
    if (!g) return;
    const { L, r, R0, n } = g;
    const p = pos.current;
    for (let i = 0; i < COUNT; i++) {
      const el = cardRefs.current[i];
      if (!el) continue;
      // Slot in [-1, COUNT - 1): -1 is off the right edge, COUNT - 1 off the left.
      const s = mod(i - p + 1, COUNT) - 1;
      const rs = Math.pow(r, s);
      const w = L * rs;
      const right = R0 - L * (1 + GAP) * ((1 - rs) / (1 - r));
      const x = right - w;
      // Fade cards once they pass the smallest slot, so the loop never pops.
      const fade = Math.min(1, Math.max(0, n - s));
      el.style.transform = `translate3d(${x.toFixed(2)}px,0,0) scale(${rs.toFixed(5)})`;
      el.style.opacity = fade.toFixed(3);
      el.style.zIndex = String(100 - Math.round(s * 10));
    }
    const idx = mod(Math.round(p), COUNT);
    setCurrent((c) => (c === idx ? c : idx));
  }, []);

  /* ---------- animation loop ---------- */
  const wake = useCallback(() => {
    if (raf.current) return;
    lastFrame.current = 0;
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - (lastFrame.current || now)) / 1000);
      lastFrame.current = now;
      if (reduced.current) {
        pos.current = target.current;
      } else {
        const k = drag.current?.active ? 22 : 4.2;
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
      geo.current = measure(track.clientWidth, window.innerHeight);
      const { L, H } = geo.current;
      setHeight(H);
      for (const el of cardRefs.current) {
        if (!el) continue;
        el.style.width = `${L}px`;
        el.style.height = `${H}px`;
      }
      draw();
    };
    relayout();
    const ro = new ResizeObserver(relayout);
    ro.observe(track);
    return () => ro.disconnect();
  }, [draw]);

  /* ---------- autoplay, only while on screen ---------- */
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const io = new IntersectionObserver(
      ([e]) => {
        inView.current = e.isIntersecting;
        if (e.isIntersecting) wake();
      },
      { rootMargin: "100px 0px" },
    );
    io.observe(track);
    const id = window.setInterval(() => {
      if (reduced.current || !inView.current || drag.current || document.hidden) return;
      if (performance.now() - lastInput.current < IDLE_AFTER_INPUT_MS) return;
      target.current = Math.round(target.current) + 1;
      wake();
    }, AUTOPLAY_MS);
    return () => {
      io.disconnect();
      window.clearInterval(id);
      cancelAnimationFrame(raf.current);
      raf.current = 0;
    };
  }, [wake]);

  /* ---------- page scroll nudges the row ---------- */
  useEffect(() => {
    let lastY = window.scrollY;
    let snap = 0;
    const onScroll = () => {
      const y = window.scrollY;
      const dy = y - lastY;
      lastY = y;
      if (reduced.current || !inView.current || drag.current) return;
      target.current += dy / 900;
      lastInput.current = performance.now();
      window.clearTimeout(snap);
      snap = window.setTimeout(() => {
        target.current = Math.round(target.current);
        wake();
      }, 160);
      wake();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(snap);
    };
  }, [wake]);

  /* ---------- drag ---------- */
  const slotPx = () => {
    const g = geo.current;
    return g ? g.L * g.r * (1 + GAP) : 300;
  };

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const now = performance.now();
    dragged.current = false;
    drag.current = {
      id: e.pointerId,
      x0: e.clientX,
      y0: e.clientY,
      t0: target.current,
      active: false,
      lastX: e.clientX,
      lastT: now,
      v: 0,
    };
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x0;
    const dy = e.clientY - d.y0;
    if (!d.active) {
      if (Math.abs(dx) < 6 || Math.abs(dx) < Math.abs(dy)) {
        if (Math.abs(dy) > 10) drag.current = null; // vertical scroll wins
        return;
      }
      d.active = true;
      dragged.current = true;
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    }
    const now = performance.now();
    const dt = Math.max(1, now - d.lastT);
    d.v = 0.8 * ((e.clientX - d.lastX) / dt) + 0.2 * d.v; // px per ms
    d.lastX = e.clientX;
    d.lastT = now;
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
    target.current = Math.round(target.current + Math.max(-3, Math.min(3, fling)));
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
    <section className="bg-brand-bg pb-24 lg:pb-32 overflow-hidden" aria-labelledby="people-heading">
      <div className="px-6 md:px-10">
        <div className="mx-auto max-w-[1600px] grid gap-8 lg:grid-cols-12 lg:items-end mb-12 md:mb-16">
          <Reveal className="lg:col-span-7">
            <Eyebrow>The people</Eyebrow>
            <Heading size="md">
              <span id="people-heading">Faces from the backroads</span>
            </Heading>
          </Reveal>
          <Reveal className="lg:col-span-5" delay={0.1}>
            <Lede>
              Weavers, fishers, farmers and elders. The people who let us into their lives, and
              whose stories we were trusted to carry.
            </Lede>
          </Reveal>
        </div>
      </div>

      <div
        ref={trackRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Portraits from our travels"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className="relative w-full select-none touch-pan-y cursor-grab active:cursor-grabbing outline-none focus-visible:ring-2 focus-visible:ring-[#606c38]/60"
        style={height ? { height } : undefined}
      >
        {/* Height before the first measure, close to the measured value */}
        {height === null && <div aria-hidden className="h-[70vw] sm:h-[55vw] lg:h-[min(44.6vw,66vh)]" />}
        {PEOPLE.map((person, i) => (
          <div
            key={person.src}
            ref={(el) => {
              cardRefs.current[i] = el;
            }}
            className="absolute left-0 bottom-0 origin-bottom-left will-change-transform overflow-hidden bg-brand-card"
            style={{ opacity: 0 }}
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
              sizes="(min-width: 1024px) 36vw, (min-width: 640px) 45vw, 60vw"
              className="object-cover pointer-events-none"
              priority={i < 2}
            />
          </div>
        ))}
      </div>

      <div className="px-6 md:px-10 mt-6 md:mt-8">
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
              onClick={() => go(-1)}
              aria-label="Previous portrait"
              className="h-11 w-11 grid place-items-center border border-brand-green/25 text-brand-green transition-colors hover:bg-brand-green hover:text-brand-cream"
            >
              <span aria-hidden>←</span>
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next portrait"
              className="h-11 w-11 grid place-items-center border border-brand-green/25 text-brand-green transition-colors hover:bg-brand-green hover:text-brand-cream"
            >
              <span aria-hidden>→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
