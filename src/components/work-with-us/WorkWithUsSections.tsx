"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import CaseStudyIndex, { type CaseStudyRow } from "@/components/case-studies/CaseStudyIndex";
import { CtaLink, Eyebrow, Heading, Reveal } from "./parts";
import { ctaClass, labelClass } from "./styles";
import UnderlineCenter from "@/components/fancy/UnderlineCenter";

/* ── Case studies ──────────────────────────────────────── */

/* The case studies as an index (number, partner, place, years, focus, stills) */
export function CaseStudies({ rows, panels }: { rows: CaseStudyRow[]; panels?: ReactNode[] }) {
  return (
    <section className="bg-brand-bg px-6 md:px-10 py-20 md:py-28">
      <div className="mx-auto max-w-[1600px]">
        <Reveal className="mb-10 flex items-end justify-between gap-6 md:mb-14">
          <div>
            <Eyebrow>Selected work</Eyebrow>
            <Heading size="md">Case studies</Heading>
          </div>
          <div className="flex flex-wrap items-center justify-end gap-x-8 gap-y-2">
            <CtaLink href="/case-studies">All case studies</CtaLink>
            <CtaLink href="/work">All work</CtaLink>
          </div>
        </Reveal>
        <CaseStudyIndex rows={rows} panels={panels} />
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
                    <UnderlineCenter>Read the case study</UnderlineCenter> <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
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
