"use client";

import Image from "next/image";
import Link from "next/link";
import type { Client } from "@/types";
import { CtaLink, Eyebrow, Heading, Lede, Reveal } from "./parts";
import { ctaClass, labelClass } from "./styles";

/* ── Split: text on one side, picture on the other ─────── */

function Split({
  label,
  heading,
  lede,
  cta,
  media,
  reverse = false,
}: {
  label: string;
  heading: React.ReactNode;
  lede: React.ReactNode;
  cta: React.ReactNode;
  media: React.ReactNode;
  reverse?: boolean;
}) {
  return (
    <section className="bg-brand-bg px-6 md:px-10 py-20 md:py-28">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-12">
        <Reveal className={`md:col-span-5 ${reverse ? "md:col-start-8 md:row-start-1" : ""}`}>
          <Eyebrow>{label}</Eyebrow>
          <Heading>{heading}</Heading>
          <Lede className="mt-6">{lede}</Lede>
          <div className="mt-8">{cta}</div>
        </Reveal>
        <Reveal delay={0.1} className={`md:col-span-7 ${reverse ? "md:col-start-1 md:row-start-1" : "md:col-start-6"}`}>
          {media}
        </Reveal>
      </div>
    </section>
  );
}

function Picture({ src, alt, className = "aspect-[16/10]", sizes = "(max-width: 768px) 100vw, 58vw" }: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
}) {
  return (
    <div className={`relative overflow-hidden bg-brand-card ${className}`}>
      <Image src={src} alt={alt} fill className="object-cover" sizes={sizes} />
    </div>
  );
}

/* ── Who we are ────────────────────────────────────────── */

export function Statement() {
  return (
    <Split
      label="Who we are"
      heading="Films people lean into, not scroll past"
      lede="Documentary craft for brands, broadcasters and the causes that move them."
      cta={<CtaLink href="/about">About the studio</CtaLink>}
      media={<Picture src="/images/bts-hd/bts-hero.jpg" alt="Backroads crew on location" />}
    />
  );
}

/* ── What we make ──────────────────────────────────────── */

export interface CaseStudyCardData {
  slug: string;
  partner: string;
  title: string;
  summary: string;
  imageSrc: string;
  imageAlt: string;
  metrics: { value: string; label: string }[];
}

export function WhatWeMake({ caseStudies }: { caseStudies: CaseStudyCardData[] }) {
  const [a, b, c] = caseStudies;
  return (
    <Split
      label="What we make"
      heading="Documentaries, brand films, impact"
      lede="Real people and real places, told with the care of a feature documentary."
      cta={<CtaLink href="/work">See the work</CtaLink>}
      media={
        <div className="grid grid-cols-2 gap-2">
          {a && <Picture src={a.imageSrc} alt={a.imageAlt} className="col-span-2 aspect-[16/7]" />}
          {b && <Picture src={b.imageSrc} alt={b.imageAlt} className="aspect-video" sizes="(max-width: 768px) 50vw, 29vw" />}
          {c && <Picture src={c.imageSrc} alt={c.imageAlt} className="aspect-video" sizes="(max-width: 768px) 50vw, 29vw" />}
        </div>
      }
    />
  );
}

/* ── How we work ───────────────────────────────────────── */

export function HowWeWork() {
  return (
    <Split
      reverse
      label="How we work"
      heading="Cinematic craft at any scale"
      lede="From a one-day shoot to a feature filmed across continents, every project begins with time on the ground."
      cta={<CtaLink href="#start">Start a project</CtaLink>}
      media={<Picture src="/images/bts-hd/bts-4.jpg" alt="Backroads crew filming on a red dirt road" />}
    />
  );
}

/* ── Flexible engagement ───────────────────────────────── */

export function Engagement({ clients }: { clients: Client[] }) {
  const row = [...clients, ...clients]; // doubled for a seamless loop
  return (
    <section className="overflow-hidden bg-brand-bg py-20 md:py-28">
      <Reveal className="mx-auto max-w-[1600px] px-6 md:px-10">
        <Eyebrow>Flexible engagement</Eyebrow>
        <Heading className="max-w-5xl">An extension of your team</Heading>
        <Lede className="mt-6">
          Development, production and post under one roof, for a single film or a year-long partnership.
        </Lede>
      </Reveal>

      <div className="relative mt-14 md:mt-20" aria-label="Some of the partners we've worked with">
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

/* ── Case studies ──────────────────────────────────────── */

function metricLine(metrics: CaseStudyCardData["metrics"]) {
  const films = metrics.find((m) => m.label === "Films");
  const headline = metrics.find((m) => m.label !== "Films");
  return [headline && `${headline.value} ${headline.label}`, films && `${films.value} films`].filter(Boolean).join(" · ");
}

export function CaseStudies({ caseStudies }: { caseStudies: CaseStudyCardData[] }) {
  return (
    <section className="bg-brand-bg px-6 md:px-10 py-20 md:py-28">
      <div className="mx-auto max-w-[1600px]">
        <Reveal className="mb-10 flex items-end justify-between gap-6 md:mb-14">
          <div>
            <Eyebrow>Selected work</Eyebrow>
            <Heading size="md">Case studies</Heading>
          </div>
          <CtaLink href="/work">All work</CtaLink>
        </Reveal>

        {/* Three shared rows (picture, title, numbers) so captions line up */}
        <div className="grid grid-cols-1 gap-x-5 sm:grid-cols-2 lg:grid-cols-5">
          {caseStudies.map((cs, i) => (
            <Reveal key={cs.slug} delay={i * 0.06} className="row-span-3 grid grid-rows-subgrid">
              <Link href={`/case-studies/${cs.slug}`} className="group row-span-3 grid grid-rows-subgrid pb-10 lg:pb-0">
                <div className="relative aspect-video overflow-hidden bg-brand-card">
                  <Image
                    src={cs.imageSrc}
                    alt={cs.imageAlt}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                  />
                </div>
                <p className="mt-4 text-[13px] uppercase leading-snug tracking-[0.08em]">
                  <span className="font-medium text-brand-green">{cs.partner}</span>
                  <span className="font-light text-brand-text-muted"> — {cs.title}</span>
                </p>
                <p className="mt-1.5 text-[12px] uppercase tracking-[0.08em] font-light text-brand-text-muted">
                  {metricLine(cs.metrics)}
                </p>
              </Link>
            </Reveal>
          ))}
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
    <section className="bg-brand-bg px-6 md:px-10 py-20 md:py-28">
      <div className="mx-auto max-w-[1600px]">
        <Reveal>
          <Eyebrow>What partners say</Eyebrow>
        </Reveal>
        <div className="mt-6 grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-20">
          {items.map((t, i) => (
            <Reveal key={t.slug} delay={i * 0.1}>
              <figure className="flex h-full flex-col border-t border-brand-green/15 pt-8">
                <blockquote className="text-[24px] md:text-[30px] leading-snug italic text-brand-green font-[family-name:var(--font-garamond)]">
                  &ldquo;{t.excerpt}&rdquo;
                </blockquote>
                <figcaption className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-8">
                  <span className={labelClass}>
                    {t.name ? `${t.name} — ` : ""}
                    {t.role}
                  </span>
                  <Link href={`/case-studies/${t.slug}`} className={ctaClass}>
                    Read the case study <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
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

/* ── Start a project ───────────────────────────────────── */

const pages = [
  { label: "Work", href: "/work" },
  { label: "Directors", href: "/directors" },
  { label: "About", href: "/about" },
  { label: "Clients", href: "/clients" },
];

const socials = [
  { label: "Instagram", href: "https://instagram.com/backroadspictures" },
  { label: "Vimeo", href: "https://vimeo.com/backroadspictures" },
  { label: "YouTube", href: "https://youtube.com/@backroadspictures" },
  { label: "LinkedIn", href: "https://linkedin.com/company/backroads-pictures" },
];

export function StartProject() {
  return (
    <section id="start" className="scroll-mt-24 bg-brand-bg px-6 md:px-10 pt-20 pb-24 md:pt-28 md:pb-32">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-12 border-t border-brand-green/15 pt-14 md:grid-cols-12 md:pt-20">
        <Reveal className="md:col-span-7">
          <Heading size="lg">Have a story to tell?</Heading>
          <a
            href="mailto:info@backroadspictures.com"
            className="mt-8 inline-block text-lg md:text-[20px] font-light text-brand-green underline decoration-brand-green/30 decoration-1 underline-offset-[6px] transition-colors duration-300 hover:decoration-brand-green"
          >
            info@backroadspictures.com
          </a>
        </Reveal>
        <Reveal delay={0.1} className="grid grid-cols-2 gap-8 md:col-span-4 md:col-start-9">
          <ul className="space-y-3">
            {pages.map((p) => (
              <li key={p.href}>
                <Link href={p.href} className={`${labelClass} hover:text-brand-green transition-colors duration-300`}>
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="space-y-3">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${labelClass} hover:text-brand-green transition-colors duration-300`}
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <p className={`${labelClass} col-span-2 mt-4`}>Los Angeles · New York · Lisbon</p>
        </Reveal>
      </div>
    </section>
  );
}
