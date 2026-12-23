"use client";

import type { ReactNode } from "react";
import CaseStudyIndex, { type CaseStudyRow } from "@/components/case-studies/CaseStudyIndex";
import { CtaLink, Eyebrow, Heading, Lede, Reveal } from "./parts";

/* ── On location ───────────────────────────────────────── */

/* The words that go with the behind-the-scenes collage, just under it */
export function OnLocation() {
  return (
    <section className="bg-brand-bg px-6 md:px-10 sec-y">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-8 md:grid-cols-12 md:gap-10">
        <Reveal className="md:col-span-5">
          <Heading size="md">Built for the field.</Heading>
        </Reveal>
        <Reveal delay={0.1} className="md:col-span-7">
          <div className="max-w-3xl space-y-5 text-[17px] md:text-[19px] font-light leading-[1.6] text-brand-green">
            <p>We&rsquo;ve spent the better part of two decades learning how to make films in unpredictable places.</p>
            <p>
              From Arctic expeditions and underwater cinematography to recording studios, factory floors and the crowded
              streets of unfamiliar cities, our work is supported by an international network of filmmakers and local
              production partners.
            </p>
            <p>
              We travel when the story calls for it and work with talented people already on the ground whenever we can.
            </p>
          </div>
          <div className="mt-8">
            <CtaLink href="/about#team">Meet the team</CtaLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ── Case studies ──────────────────────────────────────── */

/* The case studies as an index (number, partner, place, focus, stills) */
export function CaseStudies({ rows, panels }: { rows: CaseStudyRow[]; panels?: ReactNode[] }) {
  return (
    <section className="bg-brand-bg px-6 md:px-10 sec-y">
      <div className="mx-auto max-w-[1600px]">
        <Reveal className="stack-b flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow>Selected case studies</Eyebrow>
            <Heading size="md">The work in action.</Heading>
            <Lede className="mt-6 max-w-2xl">
              From a global music series to a campaign protecting the ocean, here&rsquo;s a closer look at what
              we&rsquo;ve created with our partners and where the work has traveled.
            </Lede>
          </div>
          <div className="flex shrink-0 flex-wrap items-center gap-x-8 gap-y-2">
            <CtaLink href="/case-studies">View all case studies</CtaLink>
            <CtaLink href="/work">All work</CtaLink>
          </div>
        </Reveal>
        <CaseStudyIndex rows={rows} panels={panels} />
      </div>
    </section>
  );
}
