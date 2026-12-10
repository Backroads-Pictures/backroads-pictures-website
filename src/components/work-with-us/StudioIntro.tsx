"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Client } from "@/types";
import { Reveal } from "./parts";

/*
 * Text flow borrowed from human.us/about: one giant centred
 * sentence with small films set into it, then a quiet
 * two-column "What we do".
 */

const EASE = "cubic-bezier(0.16,1,0.3,1)";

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

/* One word (or a linked phrase) rising out of its own line */
function Rise({ i, ready, children }: { i: number; ready: boolean; children: React.ReactNode }) {
  return (
    <span className="inline-block [clip-path:inset(-0.3em_-0.4em_-0.25em_-0.4em)]">
      <span
        className="inline-block will-change-transform"
        style={{
          transform: ready ? "none" : "translateY(140%)",
          transition: `transform 1.1s ${EASE} ${i * 40}ms`,
        }}
      >
        {children}
      </span>
    </span>
  );
}

export function Statement({ films, series, impact }: { films: StatementLink; series: StatementLink; impact: StatementLink }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [ready, setReady] = useState(false);

  /* Words rise in once the sentence comes into view */
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReady(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setReady(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const pieces: Piece[] = [
    "Backroads Pictures is a documentary studio born in Alaska. Through our",
    films,
    series,
    "and",
    impact,
    "we find the people protecting what they love and carry their voices to the world.",
  ];

  let n = 0;
  const out: React.ReactNode[] = [];
  pieces.forEach((p, pi) => {
    if (typeof p === "string") {
      p.split(" ").forEach((w, wi) => {
        out.push(
          <Rise key={`${pi}-${wi}`} i={n++} ready={ready}>
            {w}
          </Rise>,
          " ",
        );
      });
      return;
    }
    out.push(
      <Link key={pi} href={p.href} className="group/link whitespace-nowrap rounded-sm outline-offset-8 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-green">
        <Rise i={n++} ready={ready}>
          <span className="relative mr-[0.18em] inline-block h-[0.7em] w-[1.25em] overflow-hidden bg-brand-card align-baseline">
            <Image
              src={p.src}
              alt=""
              fill
              quality={90}
              sizes="(max-width: 768px) 120px, 220px"
              className="object-cover transition-transform duration-700 ease-out group-hover/link:scale-110"
            />
          </span>
        </Rise>
        <Rise i={n++} ready={ready}>
          <span className="underline decoration-brand-green/35 decoration-[0.05em] underline-offset-[0.1em] transition-[text-decoration-color] duration-300 group-hover/link:decoration-[#606c38]">
            {p.words}
          </span>
        </Rise>
      </Link>,
      " ",
    );
  });

  return (
    <section className="bg-brand-bg px-6 py-28 md:px-10 md:py-40">
      <div className="flex justify-center">
        <Pill tone="green">Who we are</Pill>
      </div>
      <p
        ref={ref}
        className="mx-auto mt-12 max-w-[1500px] text-center text-[clamp(2.5rem,6.2vw,7rem)] uppercase leading-[0.98] text-brand-green [word-spacing:-0.1em] font-[family-name:var(--font-anzeigen)] md:mt-16"
      >
        {out}
      </p>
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
                className="object-contain opacity-40 brightness-0 grayscale"
                sizes="128px"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
