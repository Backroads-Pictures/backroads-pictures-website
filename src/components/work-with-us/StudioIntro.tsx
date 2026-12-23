"use client";

import Image from "next/image";
import type { Client } from "@/types";
import { CtaLink, Eyebrow, Heading, Reveal } from "./parts";
import { labelClass } from "./styles";

/* ── How we work ────────────────────────────────────────
   The five stages of a project, then the partners. */

const stages = [
  {
    title: "The conversation",
    text: "We start by understanding your organization, your audience and what you’d like the project to accomplish. Bring us a detailed brief, a challenge you’re trying to solve or an idea you’ve been carrying around for a while.",
  },
  {
    title: "The creative",
    text: "We research the subject, identify compelling characters and develop a creative approach. Together, we establish the scope, budget, timeline and deliverables before production begins.",
  },
  {
    title: "The field",
    text: "We assemble the right director, crew and local collaborators for each assignment. Careful preparation gives us the freedom to respond to the unexpected and capture the moments that bring a film to life.",
  },
  {
    title: "The edit",
    text: "We shape the story through picture, music and sound, with clear opportunities for feedback and collaboration. Our team manages finishing and delivery across the formats your project requires.",
  },
  {
    title: "The release",
    text: "We help your film find its audience through a tailored combination of digital platforms, distribution partnerships, paid media, screenings and campaign opportunities.",
  },
];

export function HowWeWork({ clients }: { clients: Client[] }) {
  const row = [...clients, ...clients]; // doubled for a seamless loop
  return (
    <section className="overflow-hidden bg-brand-bg sec-b">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-10 border-t border-brand-green/15 sec-t md:grid-cols-12">
          <Reveal className="md:col-span-4">
            <Eyebrow>How we work</Eyebrow>
            <Heading size="md">Good company goes a long way.</Heading>
          </Reveal>
          <div className="md:col-span-8">
            <Reveal delay={0.1} className="space-y-5 text-[17px] md:text-[19px] font-light leading-[1.6] text-brand-green">
              <p>The best collaborations begin with a shared curiosity and the freedom to explore an idea together.</p>
              <p>
                You&rsquo;ll work directly with the creative and production team shaping your project, from our first
                conversation through the final delivery.
              </p>
              <p>
                We bring experience, flexibility and a healthy appreciation for everything that can happen between the
                first draft and the final cut.
              </p>
            </Reveal>
            <ol className="stack-t grid grid-cols-1 gap-x-12 gap-y-9 md:grid-cols-2">
              {stages.map((s, i) => (
                <li key={s.title}>
                  <Reveal delay={0.1 + (i % 2) * 0.08} className="border-t border-brand-green/15 pt-6">
                    <h3 className={labelClass}>
                      <span className="mr-3 text-[#606c38]">{String(i + 1).padStart(2, "0")}</span>
                      {s.title}
                    </h3>
                    <p className="mt-4 text-[17px] font-light leading-[1.6] text-brand-green/80">{s.text}</p>
                  </Reveal>
                </li>
              ))}
              {/* The way in takes the sixth place */}
              <li className="border-t border-brand-green/15 pt-6">
                <CtaLink href="#start">Tell us about your project</CtaLink>
              </li>
            </ol>
          </div>
        </div>
      </div>

      <p className={`${labelClass} sec-gap px-6 text-center`}>Selected partners</p>
      <div className="relative stack-t" aria-label="Selected partners">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-brand-bg to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-brand-bg to-transparent" />
        <ul className="flex w-max items-center gap-14 md:gap-20 animate-[logo-marquee_60s_linear_infinite] motion-reduce:animate-none">
          {row.map((cl, i) => (
            <li key={`${cl.id}-${i}`} className="relative h-10 w-28 flex-shrink-0 md:h-12 md:w-32" aria-hidden={i >= clients.length}>
              <Image
                src={cl.logoUrl}
                alt={i < clients.length ? cl.name : ""}
                fill
                quality={80}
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
