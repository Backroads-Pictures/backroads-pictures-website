"use client";

import { Reveal } from "./parts";
import { Pill } from "./StudioIntro";
import LetterSwap from "@/components/fancy/LetterSwap";

const EMAIL = "info@backroadspictures.com";

/* Closing call, centred */
export function LetsGo() {
  return (
    <section id="start" className="scroll-mt-20 bg-brand-bg px-6 pt-14 pb-28 md:px-10 md:pt-20 md:pb-40">
      <Reveal className="mx-auto flex max-w-5xl flex-col items-center text-center">
        <Pill tone="green">Let&rsquo;s go</Pill>
        <h2 className="mt-10 text-[clamp(2.75rem,6.4vw,6.5rem)] leading-[1.02] tracking-[-0.01em] text-brand-green [text-wrap:balance] font-[family-name:var(--font-garamond)]">
          Every place has a story. Let&rsquo;s go find yours.
        </h2>
        <a
          href={`mailto:${EMAIL}`}
          className="group mt-12 inline-flex items-center gap-3 rounded-full bg-brand-green px-8 py-4 text-[12px] uppercase tracking-[0.14em] font-medium text-brand-bg transition-colors duration-300 hover:bg-[#606c38]"
        >
          <LetterSwap label="Start a project" />
          <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
            &rarr;
          </span>
        </a>
        <p className="mt-8 text-[12px] uppercase tracking-[0.14em] text-brand-text-muted">
          <a href={`mailto:${EMAIL}`} className="normal-case tracking-normal text-[15px] hover:text-brand-green transition-colors duration-300">
            {EMAIL}
          </a>
          <span className="mx-3" aria-hidden>
            ·
          </span>
          Los Angeles · New York · Lisbon
        </p>
      </Reveal>
    </section>
  );
}
