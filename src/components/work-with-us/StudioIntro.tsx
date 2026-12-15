"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Client } from "@/types";
import { Reveal } from "./parts";

/*
 * Text flow borrowed from human.us/about: one giant centred
 * sentence with small films set into it (parting around a photo),
 * then a quiet two-column "What we do".
 */

export function Pill({ children, as: Tag = "p", tone = "cream" }: {
  children: React.ReactNode;
  as?: "p" | "h1" | "h2";
  tone?: "cream" | "green";
}) {
  return (
    <Tag
      className={`inline-flex items-center rounded-full border px-3.5 py-1.5 text-[11px] uppercase leading-none tracking-[0.16em] font-[family-name:var(--font-mono)] ${
        tone === "cream" ? "border-brand-cream/35 text-brand-cream" : "border-brand-green/30 text-brand-green"
      }`}
    >
      {children}
    </Tag>
  );
}

/* ── The statement ─────────────────────────────────────── */

export interface StatementLink {
  words: string;
  href: string;
  src: string;
}

type Piece = string | StatementLink;

interface Line {
  top: number;
  h: number;
  left: HTMLElement[];
  right: HTMLElement[];
  shiftL: number;
  shiftR: number;
  cur: number;
  last: number;
}

const smooth = (t: number) => t * t * (3 - 2 * t);

/*
 * Parting text: a Peru crew photo holds the middle of the screen
 * while the sentence scrolls up past it. Each line splits near the
 * centre and its two halves slide apart around the photo, then
 * close again once it has passed.
 */
export function Statement({ films, series, impact }: { films: StatementLink; series: StatementLink; impact: StatementLink }) {
  const frameRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const frame = frameRef.current;
    const text = textRef.current;
    if (!frame || !text) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let lines: Line[] = [];
    let fh = 0;
    let raf = 0;
    let active = false;

    /* Group words into lines and work out how far each half must move */
    const measure = () => {
      const units = Array.from(text.querySelectorAll<HTMLElement>("[data-unit]"));
      units.forEach((u) => (u.style.transform = ""));
      const fr = frame.getBoundingClientRect();
      const tr = text.getBoundingClientRect();
      const vw = document.documentElement.clientWidth;
      const pad = Math.max(12, vw * 0.022);
      const fw = fr.width;
      fh = fr.height;
      const cx = fr.left + fw / 2 - tr.left;
      const gap = Math.max(12, fw * 0.12);

      const rows = new Map<number, HTMLElement[]>();
      units.forEach((u) => {
        const key = Math.round(u.offsetTop / 4);
        const row = rows.get(key) ?? [];
        row.push(u);
        rows.set(key, row);
      });

      lines = Array.from(rows.values()).map((row) => {
        row.sort((a, b) => a.offsetLeft - b.offsetLeft);
        const l = row.map((u) => u.offsetLeft);
        const r = row.map((u) => u.offsetLeft + u.offsetWidth);
        const n = row.length;
        /* Split where the gap between words sits closest to the photo's centre */
        let k = (l[0] + r[n - 1]) / 2 < cx ? n : 0;
        if (n > 1) {
          let best = Infinity;
          for (let i = 1; i < n; i++) {
            const d = Math.abs((r[i - 1] + l[i]) / 2 - cx);
            if (d < best) {
              best = d;
              k = i;
            }
          }
        }
        const needL = k > 0 ? Math.max(0, r[k - 1] - (cx - fw / 2 - gap)) : 0;
        const needR = k < n ? Math.max(0, cx + fw / 2 + gap - l[k]) : 0;
        /* Never push words off the screen; a line that can't clear simply passes over */
        const roomL = k > 0 ? Math.max(0, tr.left + l[0] - pad) : 0;
        const roomR = k < n ? Math.max(0, vw - pad - (tr.left + r[n - 1])) : 0;
        let shiftL = Math.min(needL, roomL);
        let shiftR = Math.min(needR, roomR);
        if (needL > 0 && shiftL < needL * 0.5) shiftL = 0;
        if (needR > 0 && shiftR < needR * 0.5) shiftR = 0;
        return {
          top: Math.min(...row.map((u) => u.offsetTop)),
          h: Math.max(...row.map((u) => u.offsetHeight)),
          left: row.slice(0, k),
          right: row.slice(k),
          shiftL,
          shiftR,
          cur: 0,
          last: -1,
        };
      });
    };

    /* Each line eases toward its target so the text flows like water */
    const update = () => {
      raf = 0;
      const fr = frame.getBoundingClientRect();
      const fcy = fr.top + fr.height / 2;
      const top = text.getBoundingClientRect().top;
      const reach = fh * 0.6;
      let moving = false;
      for (const line of lines) {
        const dy = Math.abs(top + line.top + line.h / 2 - fcy);
        const core = fh / 2 + line.h / 2;
        const target = dy <= core ? 1 : dy >= core + reach ? 0 : smooth(1 - (dy - core) / reach);
        line.cur += (target - line.cur) * 0.22;
        if (Math.abs(target - line.cur) < 0.002) line.cur = target;
        else moving = true;
        const q = Math.round(line.cur * 1000) / 1000;
        if (q === line.last) continue;
        line.last = q;
        const tl = q ? `translate3d(${(-line.shiftL * q).toFixed(1)}px,0,0)` : "";
        const tr = q ? `translate3d(${(line.shiftR * q).toFixed(1)}px,0,0)` : "";
        line.left.forEach((u) => (u.style.transform = tl));
        line.right.forEach((u) => (u.style.transform = tr));
      }
      if (moving && active) raf = requestAnimationFrame(update);
    };

    const schedule = () => {
      if (active && !raf) raf = requestAnimationFrame(update);
    };
    const remeasure = () => {
      measure();
      update();
    };

    const io = new IntersectionObserver(
      ([e]) => {
        active = e.isIntersecting;
        schedule();
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(text);
    const ro = new ResizeObserver(remeasure);
    ro.observe(text);
    ro.observe(frame);
    window.addEventListener("scroll", schedule, { passive: true });
    document.fonts?.ready.then(remeasure);
    remeasure();

    return () => {
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("scroll", schedule);
      cancelAnimationFrame(raf);
    };
  }, []);

  const pieces: Piece[] = [
    "Backroads Pictures is a documentary studio born in Alaska. Through our",
    films,
    series,
    "and",
    impact,
    "we find the people protecting what they love and carry their voices to the world.",
  ];

  const out: React.ReactNode[] = [];
  pieces.forEach((p, pi) => {
    if (typeof p === "string") {
      p.split(" ").forEach((w, wi) => {
        out.push(
          <span key={`${pi}-${wi}`} data-unit className="inline-block">
            {w}
          </span>,
          " ",
        );
      });
      return;
    }
    const underline =
      "underline decoration-brand-green/35 decoration-[0.05em] underline-offset-[0.1em] transition-[text-decoration-color] duration-300 group-hover/link:decoration-[#606c38]";
    const [first, ...rest] = p.words.split(" ");
    out.push(
      <Link
        key={pi}
        href={p.href}
        className="group/link rounded-sm outline-offset-8 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-green"
      >
        <span data-unit className="inline-block whitespace-nowrap">
          <span className="relative mr-[0.18em] inline-block h-[0.7em] w-[1.25em] overflow-hidden bg-brand-card align-baseline">
            <Image
              src={p.src}
              alt=""
              fill
              quality={90}
              sizes="(max-width: 768px) 80px, 160px"
              className="object-cover transition-transform duration-700 ease-out group-hover/link:scale-110"
            />
          </span>
          <span className={underline}>{first}</span>
        </span>
        {rest.map((w) => (
          <span key={w}>
            {" "}
            <span data-unit className={`inline-block ${underline}`}>
              {w}
            </span>
          </span>
        ))}
      </Link>,
      " ",
    );
  });

  return (
    <section className="relative overflow-x-clip bg-brand-bg">
      {/* The photo, held in the middle of the screen */}
      <div className="sticky top-0 flex h-[100svh] items-center justify-center motion-reduce:static motion-reduce:h-auto motion-reduce:pt-28">
        <figure ref={frameRef} className="w-[clamp(86px,12vw,200px)]">
          <div className="relative aspect-[4/5] overflow-hidden bg-brand-card">
            <Image
              src="/images/bts-hd/bts-7.jpg"
              alt="The Backroads crew with their cameras in front of a glacier in the Peruvian Andes"
              fill
              quality={90}
              sizes="(max-width: 768px) 30vw, 14vw"
              className="object-cover object-[50%_40%]"
            />
          </div>
          <figcaption className="mt-2.5 flex justify-center text-[11px] uppercase leading-none tracking-[0.16em] text-brand-text-muted font-[family-name:var(--font-mono)] md:justify-between">
            <span className="hidden md:inline">Who we are</span>
            <span>Peru</span>
          </figcaption>
        </figure>
      </div>

      {/* The sentence scrolls up past it */}
      <div className="relative z-10 -mt-[100svh] px-6 pb-[78svh] pt-[88svh] md:px-10 motion-reduce:mt-0 motion-reduce:py-16 motion-reduce:md:py-24">
        <p
          ref={textRef}
          className="relative mx-auto max-w-[64vw] text-center text-[clamp(1.6rem,4.3vw,4.75rem)] uppercase leading-[1] text-brand-green [word-spacing:-0.1em] font-[family-name:var(--font-anzeigen)] md:max-w-[min(62vw,1000px)]"
        >
          {out}
        </p>
      </div>
    </section>
  );
}

/* ── What we do ────────────────────────────────────────── */

export function WhatWeDo({ clients }: { clients: Client[] }) {
  const row = [...clients, ...clients]; // doubled for a seamless loop
  return (
    <section className="overflow-hidden bg-brand-bg pb-24 md:pb-36">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-10 border-t border-brand-green/15 pt-14 md:grid-cols-12 md:pt-24">
          <Reveal className="md:col-span-4">
            <Pill as="h2" tone="green">What we do</Pill>
          </Reveal>
          <Reveal
            delay={0.1}
            className="space-y-8 text-[clamp(1.2rem,1.7vw,1.6rem)] font-light leading-[1.4] text-brand-green/80 md:col-span-6 md:col-start-7"
          >
            <p>
              We make documentaries, brand films and campaigns for companies, networks and nonprofits that care about
              the planet and the people on it. From a one-day shoot to a feature filmed across continents, every
              project begins the same way: time on the ground, listening. At the heart of our work is a belief:
            </p>
            <p className="font-semibold text-brand-green">Storytelling has the power to change the world.</p>
            <p>
              Development, production and post live under one roof, so we can carry a single film or a year-long
              partnership. We work alongside the people in front of the camera, show them the footage and follow
              their lead. The result is Emmy-nominated, Webby-winning work that moves audiences from feeling to
              action.
            </p>
            <p>
              Born in <strong className="font-semibold text-brand-green">Alaska</strong>. Working wherever the road
              runs out.
            </p>
          </Reveal>
        </div>
      </div>

      <div className="relative mt-24 md:mt-32" aria-label="Some of the partners we've worked with">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-brand-bg to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-brand-bg to-transparent" />
        <ul className="flex w-max items-center gap-14 md:gap-20 animate-[logo-marquee_60s_linear_infinite] motion-reduce:animate-none">
          {row.map((cl, i) => (
            <li key={`${cl.id}-${i}`} className="relative h-10 w-28 flex-shrink-0 md:h-12 md:w-32" aria-hidden={i >= clients.length}>
              <Image
                src={cl.logoUrl}
                alt={i < clients.length ? cl.name : ""}
                fill
                quality={90}
                className="object-contain opacity-40 brightness-0 grayscale dark:invert-[0.92] dark:opacity-50"
                sizes="128px"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
