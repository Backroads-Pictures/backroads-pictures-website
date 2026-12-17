"use client";

import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Metric, PartnerLogo } from "@/data/caseStudies";
import { CtaLink, Eyebrow, Heading, Reveal } from "./parts";
import { ctaClass, labelClass } from "./styles";
import UnderlineCenter from "@/components/fancy/UnderlineCenter";

export interface CaseStudyCardData {
  slug: string;
  partner: string;
  title: string;
  summary: string;
  imageSrc: string;
  imageAlt: string;
  logos?: PartnerLogo[];
  metrics: Metric[];
}

/* ── Case studies ──────────────────────────────────────── */

/* The first featured number, then the film count */
function metricLine(metrics: CaseStudyCardData["metrics"]) {
  const shown = metrics.filter((m) => m.feature);
  const films = shown.find((m) => m.label === "Films");
  const headline = shown.find((m) => m.label !== "Films");
  return [headline && `${headline.value} ${headline.short ?? headline.label}`, films && `${films.value} films`]
    .filter(Boolean)
    .join(" · ");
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
          <div className="flex flex-wrap items-center justify-end gap-x-8 gap-y-2">
            <CtaLink href="/case-studies">All case studies</CtaLink>
            <CtaLink href="/work">All work</CtaLink>
          </div>
        </Reveal>

        {/* Three shared rows (picture, title, numbers) so captions line up */}
        <div className="grid grid-cols-1 gap-x-5 sm:grid-cols-2 lg:grid-cols-5">
          {caseStudies.map((cs, i) => (
            <Reveal key={cs.slug} delay={i * 0.06} className="row-span-3 grid grid-rows-subgrid">
              <Link href={`/case-studies/${cs.slug}`} className="group row-span-3 grid grid-rows-subgrid pb-10 lg:pb-0">
                {/* The partner's logo; the film itself comes up on hover */}
                <div className="relative aspect-video overflow-hidden bg-brand-card">
                  <Image
                    src={cs.imageSrc}
                    alt={cs.imageAlt}
                    fill
                    className={`object-cover transition-[opacity,transform] duration-700 ease-out group-hover:scale-[1.04] ${
                      cs.logos?.length ? "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100" : ""
                    }`}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                  />
                  {cs.logos && cs.logos.length > 0 && (
                    <div
                      aria-hidden
                      className="absolute inset-0 flex items-center justify-center gap-x-4 px-[12%] transition-opacity duration-500 ease-out group-hover:opacity-0 group-focus-visible:opacity-0"
                    >
                      {cs.logos.map((logo, j) => (
                        <span key={logo.src} className="flex min-w-0 items-center gap-x-4">
                          {j > 0 && <span className="text-lg font-light text-brand-green/40">×</span>}
                          <Image
                            src={logo.src}
                            alt=""
                            width={logo.width}
                            height={logo.height}
                            className="dark-art h-[calc(var(--logo-h)*0.62)] w-auto min-w-0 max-w-full object-contain"
                            style={{ "--logo-h": `${logo.displayHeight}px` } as CSSProperties}
                            sizes="240px"
                          />
                        </span>
                      ))}
                    </div>
                  )}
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
