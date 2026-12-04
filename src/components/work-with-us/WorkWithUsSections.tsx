"use client";

import Image from "next/image";
import Link from "next/link";
import type { Client } from "@/types";
import { CtaLink, Eyebrow, Heading, Reveal } from "./parts";

/* ── Statement ─────────────────────────────────────────── */

export function Statement() {
  return (
    <section className="bg-brand-bg px-6 md:px-10 py-20 md:py-28 border-t border-brand-green/10">
      <div className="mx-auto max-w-[1600px]">
        <Reveal className="max-w-4xl">
          <p className="text-3xl md:text-5xl lg:text-6xl leading-[1.1] tracking-tight text-brand-green font-[family-name:var(--font-garamond)]">
            We make films people lean into, not scroll past.
          </p>
          <p className="mt-6 max-w-xl text-base md:text-lg text-brand-text-muted leading-relaxed font-[family-name:var(--font-garamond)]">
            Documentary craft for brands, broadcasters and the causes that move them.
          </p>
          <div className="mt-10">
            <CtaLink href="/about">About the studio</CtaLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ── What we make ──────────────────────────────────────── */

const offerings = [
  {
    title: "Documentaries",
    body: "Character-driven films about people the world rarely hears from and the places they call home. From the Himalayas to the Amazon, we go where the story leads.",
  },
  {
    title: "Brand Films",
    body: "Branded documentaries for brands brave enough to tell real stories. Cinematic in craft, honest in voice, global in reach.",
  },
  {
    title: "Impact",
    body: "Campaigns that carry a film off the screen and into the world, built with the nonprofits, foundations and communities at its heart.",
  },
];

export interface CaseStudyCardData {
  slug: string;
  partner: string;
  title: string;
  summary: string;
  imageSrc: string;
  imageAlt: string;
  metrics: { value: string; label: string }[];
}

function CaseStudyCard({ cs }: { cs: CaseStudyCardData }) {
  // Headline metric first (views or award), then the film count
  const films = cs.metrics.find((m) => m.label === "Films");
  const headline = cs.metrics.find((m) => m.label !== "Films");
  const shown = [headline, films].filter((m): m is { value: string; label: string } => Boolean(m));
  return (
    <Link href={`/case-studies/${cs.slug}`} className="group flex h-full flex-col">
      <div className="relative aspect-video overflow-hidden rounded-sm bg-brand-card">
        <Image
          src={cs.imageSrc}
          alt={cs.imageAlt}
          fill
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
        />
      </div>
      <p className="mt-5 text-[11px] uppercase tracking-[0.2em] text-brand-text-muted font-[family-name:var(--font-anzeigen)]">
        {cs.partner}
      </p>
      <h3 className="mt-2 text-2xl leading-tight text-brand-green font-[family-name:var(--font-garamond)] font-bold">
        {cs.title}
      </h3>
      <p className="mt-3 text-base text-brand-text-muted leading-relaxed font-[family-name:var(--font-garamond)]">
        {cs.summary}
      </p>
      <div className="mt-auto pt-6">
        <dl className="grid grid-cols-2 gap-4 border-t border-brand-green/10 pt-5">
          {shown.map((m) => (
            <div key={m.label}>
              <dt className="sr-only">{m.label}</dt>
              <dd className="text-2xl md:text-3xl font-bold text-brand-green font-[family-name:var(--font-garamond)] leading-none">
                {m.value}
              </dd>
              <dd className="mt-1.5 text-[10px] uppercase tracking-[0.15em] text-brand-text-muted font-[family-name:var(--font-mono)]">
                {m.label}
              </dd>
            </div>
          ))}
        </dl>
        <span className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-brand-green border-b border-brand-green/30 pb-1 group-hover:border-brand-green transition-colors duration-300 font-[family-name:var(--font-anzeigen)]">
          Case study <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
        </span>
      </div>
    </Link>
  );
}

export function WhatWeMake({ caseStudies }: { caseStudies: CaseStudyCardData[] }) {
  return (
    <section className="bg-brand-bg px-6 md:px-10 py-20 md:py-28">
      <div className="mx-auto max-w-[1600px]">
        <Reveal className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 mb-14 md:mb-20">
          <div>
            <Eyebrow>What we make</Eyebrow>
            <Heading>Documentaries, brand films and impact campaigns.</Heading>
          </div>
          <p className="self-end text-lg md:text-xl text-brand-text leading-relaxed font-[family-name:var(--font-garamond)] max-w-xl">
            Real people and real places, told with the care of a feature documentary,
            for partners who want their story to mean something.
          </p>
        </Reveal>

        {/* Case studies — one row */}
        <p className="text-[11px] uppercase tracking-[0.3em] text-brand-text-muted mb-6 font-[family-name:var(--font-anzeigen)]">
          Case studies
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-x-6 gap-y-12 md:gap-x-7">
          {caseStudies.map((cs, i) => (
            <Reveal key={cs.slug} delay={i * 0.08} className="h-full">
              <CaseStudyCard cs={cs} />
            </Reveal>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16 mt-16 md:mt-24 border-t border-brand-green/10 pt-12">
          {offerings.map((o, i) => (
            <Reveal key={o.title} delay={i * 0.1}>
              <h3 className="text-2xl md:text-3xl font-bold text-brand-green mb-4 font-[family-name:var(--font-anzeigen)] uppercase tracking-wide">
                {o.title}
              </h3>
              <p className="text-base md:text-lg text-brand-text-muted leading-relaxed font-[family-name:var(--font-garamond)]">
                {o.body}
              </p>
            </Reveal>
          ))}
        </div>

        <div className="mt-14">
          <CtaLink href="/work">See the work</CtaLink>
        </div>
      </div>
    </section>
  );
}

/* ── Testimonials ──────────────────────────────────────── */

export interface TestimonialCardData {
  slug: string;
  excerpt: string;
  name?: string;
  role: string;
}

export function Testimonials({ items }: { items: TestimonialCardData[] }) {
  return (
    <section className="bg-brand-bg-alt px-6 md:px-10 py-20 md:py-28">
      <div className="mx-auto max-w-[1600px]">
        <Reveal>
          <Eyebrow>What partners say</Eyebrow>
        </Reveal>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 mt-4">
          {items.map((t, i) => (
            <Reveal key={t.slug} delay={i * 0.1}>
              <figure className="h-full flex flex-col">
                <span aria-hidden className="text-6xl leading-none text-brand-sand font-[family-name:var(--font-garamond)]">
                  &ldquo;
                </span>
                <blockquote className="mt-2 text-2xl md:text-3xl leading-snug text-brand-green font-[family-name:var(--font-garamond)]">
                  {t.excerpt}
                </blockquote>
                <figcaption className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-brand-green/15 pt-5">
                  <span className="text-xs uppercase tracking-[0.2em] text-brand-text-muted font-[family-name:var(--font-anzeigen)]">
                    {t.name ? `${t.name} · ` : ""}
                    {t.role}
                  </span>
                  <Link
                    href={`/case-studies/${t.slug}`}
                    className="text-xs uppercase tracking-[0.15em] text-brand-green border-b border-brand-green/30 pb-1 hover:border-brand-green transition-colors duration-300 font-[family-name:var(--font-anzeigen)]"
                  >
                    Read the case study &rarr;
                  </Link>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── How we work ───────────────────────────────────────── */

export function HowWeWork() {
  return (
    <section className="bg-brand-bg px-6 md:px-10 py-20 md:py-28 border-t border-brand-green/10">
      <div className="mx-auto max-w-[1600px] grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <Reveal>
          <Eyebrow>How we work</Eyebrow>
          <Heading>Cinematic craft, at any scale.</Heading>
          <div className="mt-8 space-y-5 max-w-xl text-lg md:text-xl text-brand-text leading-relaxed font-[family-name:var(--font-garamond)]">
            <p>
              From a one-day shoot to a feature filmed across continents, every project
              begins with time on the ground. We get to know the people and places we
              film, and we earn their trust before the camera ever rolls.
            </p>
            <p className="text-base md:text-lg text-brand-text-muted">
              For our partners, how we work is part of what we make. Clear communication
              and careful preparation keep the shoot steady and leave the edit room to
              create, not scramble. The result is work you&apos;re proud to put your name on.
            </p>
          </div>
          <div className="mt-10">
            <CtaLink href="#start">Start a project</CtaLink>
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
            <Image
              src="/images/bts/bts-4.jpg"
              alt="Backroads crew filming on a red dirt road"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ── Flexible engagement ───────────────────────────────── */

export function Engagement({ clients }: { clients: Client[] }) {
  const row = [...clients, ...clients]; // doubled for a seamless loop
  return (
    <section className="bg-brand-bg py-20 md:py-28 border-t border-brand-green/10 overflow-hidden">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 mb-14 md:mb-20">
        <Reveal>
          <Eyebrow>Flexible engagement</Eyebrow>
          <Heading>An extension of your team.</Heading>
        </Reveal>
        <Reveal delay={0.1} className="self-end">
          <p className="text-lg md:text-xl text-brand-text leading-relaxed font-[family-name:var(--font-garamond)] max-w-xl">
            Development, production and post under one roof, for a single film or a
            year-long partnership. Bring us a brief, a cause or just a feeling, and
            we&apos;ll help you find the story.
          </p>
        </Reveal>
      </div>

      <div className="relative" aria-label="Some of the partners we've worked with">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 z-10 bg-gradient-to-r from-brand-bg to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 z-10 bg-gradient-to-l from-brand-bg to-transparent" />
        <ul className="flex w-max items-center gap-14 md:gap-20 animate-[logo-marquee_60s_linear_infinite] motion-reduce:animate-none">
          {row.map((c, i) => (
            <li key={`${c.id}-${i}`} className="relative h-10 w-28 md:h-12 md:w-32 flex-shrink-0" aria-hidden={i >= clients.length}>
              <Image
                src={c.logoUrl}
                alt={i < clients.length ? c.name : ""}
                fill
                unoptimized
                className="object-contain grayscale brightness-0 opacity-40"
                sizes="128px"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ── Start a project ───────────────────────────────────── */

const socials = [
  { label: "Instagram", href: "https://instagram.com/backroadspictures" },
  { label: "Vimeo", href: "https://vimeo.com/backroadspictures" },
  { label: "YouTube", href: "https://youtube.com/@backroadspictures" },
  { label: "LinkedIn", href: "https://linkedin.com/company/backroads-pictures" },
];

export function StartProject() {
  return (
    <section id="start" className="scroll-mt-24 bg-brand-bg px-6 md:px-10 py-24 md:py-32 border-t border-brand-green/10">
      <div className="mx-auto max-w-[1600px]">
        <Reveal>
          <Eyebrow>Start a project</Eyebrow>
          <p className="text-[clamp(2.5rem,7vw,6rem)] leading-[1] tracking-tight text-brand-green font-[family-name:var(--font-garamond)] font-bold">
            Have a story to tell?
          </p>
          <a
            href="mailto:info@backroadspictures.com"
            className="mt-8 inline-block text-2xl md:text-4xl text-brand-green font-[family-name:var(--font-garamond)] underline underline-offset-8 decoration-brand-green/30 hover:decoration-brand-green transition-colors duration-300"
          >
            info@backroadspictures.com
          </a>
        </Reveal>
        <Reveal delay={0.1} className="mt-16 flex flex-col md:flex-row md:items-center md:justify-between gap-6 border-t border-brand-green/10 pt-8">
          <p className="text-xs uppercase tracking-[0.2em] text-brand-text-muted font-[family-name:var(--font-anzeigen)]">
            Los Angeles · New York · Lisbon
          </p>
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs uppercase tracking-[0.2em] text-brand-text-muted hover:text-brand-green transition-colors duration-300 font-[family-name:var(--font-anzeigen)]"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
