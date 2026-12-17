"use client";

import Image from "next/image";
import type { Client } from "@/types";
import { Reveal } from "./parts";
import { labelClass } from "./styles";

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

/* ── How we work ────────────────────────────────────────
   The client side of the capabilities deck's philosophy: how a
   production runs in the field and in the edit, then the partners. */

const ways = [
  {
    label: "In the field",
    text: "We arrive prepared, so the day can stay open to what's real. We work alongside the people in front of the camera, show them the footage and follow their lead, from a one-day shoot to a feature filmed across continents.",
  },
  {
    label: "In the edit",
    text: "Development, production and post live under one roof, so the story we found on the ground carries all the way to the cut. Careful preparation keeps post creative rather than chaotic, and the work arrives ready for your organization to put its name on.",
  },
];

export function HowWeWork({ clients }: { clients: Client[] }) {
  const row = [...clients, ...clients]; // doubled for a seamless loop
  return (
    <section className="overflow-hidden bg-brand-bg pb-24 md:pb-36">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="grid grid-cols-1 gap-10 border-t border-brand-green/15 pt-14 md:grid-cols-12 md:pt-24">
          <Reveal className="md:col-span-4">
            <Pill as="h2" tone="green">How we work</Pill>
          </Reveal>
          <div className="md:col-span-8">
            <Reveal delay={0.1}>
              <p className="text-[clamp(1.35rem,2.2vw,2.1rem)] font-light leading-[1.3] text-brand-green">
                How we work is inseparable from what we make. We lead with calm, clear communication and meticulous
                preparation, and we earn your trust in the field and in the edit.
              </p>
            </Reveal>
            <div className="mt-12 grid grid-cols-1 gap-10 md:mt-16 md:grid-cols-2 md:gap-12">
              {ways.map((w, i) => (
                <Reveal key={w.label} delay={0.15 + i * 0.08} className="border-t border-brand-green/15 pt-6">
                  <h3 className={labelClass}>{w.label}</h3>
                  <p className="mt-4 text-[17px] md:text-[18px] font-light leading-[1.6] text-brand-green/80">{w.text}</p>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.3}>
              <p className="mt-12 text-[17px] md:text-[18px] font-light text-brand-green/80">
                Born in <strong className="font-semibold text-brand-green">Alaska</strong>. Working wherever the road
                runs out.
              </p>
            </Reveal>
          </div>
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
