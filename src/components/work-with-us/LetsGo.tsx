"use client";

import { Eyebrow, Reveal } from "./parts";
import LetterSwap from "@/components/fancy/LetterSwap";
import { CONTACT_EMAIL } from "@/lib/contact";

/* Closing call, centred */
export function LetsGo() {
  return (
    <section id="start" className="scroll-mt-20 bg-brand-bg px-6 sec-y md:px-10">
      <Reveal className="mx-auto flex max-w-5xl flex-col items-center text-center">
        <Eyebrow className="mb-0">Get in touch</Eyebrow>
        <h2 className="mt-6 text-[clamp(2.75rem,6.4vw,6.5rem)] leading-[1.02] tracking-[-0.01em] text-brand-green [text-wrap:balance] font-[family-name:var(--font-garamond)]">
          Let&rsquo;s see where this takes us.
        </h2>
        <div className="mt-8 max-w-2xl space-y-5 text-[17px] md:text-[19px] font-light leading-[1.6] text-brand-green [text-wrap:pretty]">
          <p>
            Some of our favorite projects have started with a conversation, an introduction or a half-formed idea
            scribbled down somewhere along the way.
          </p>
          <p>
            Whether you&rsquo;re developing a global campaign, commissioning a documentary or exploring an idea for a new
            series, we&rsquo;d love to hear what you&rsquo;re working on.
          </p>
        </div>
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="group stack-t inline-flex items-center gap-3 rounded-full bg-brand-green px-8 py-4 text-[12px] uppercase tracking-[0.14em] font-medium text-brand-bg transition-colors duration-300 hover:bg-[#606c38]"
        >
          <LetterSwap label="Start a conversation" />
          <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
            &rarr;
          </span>
        </a>
        <p className="mt-8 text-[15px] text-brand-text-muted">
          Prefer email?{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="whitespace-nowrap text-brand-green underline decoration-brand-green/30 underline-offset-4 transition-colors duration-300 hover:decoration-brand-green"
          >
            {CONTACT_EMAIL}
          </a>
        </p>
        <p className="mt-4 flex flex-wrap justify-center gap-x-3 text-[12px] uppercase tracking-[0.14em] text-brand-text-muted">
          <span className="whitespace-nowrap">Los Angeles</span>
          <span aria-hidden>·</span>
          <span className="whitespace-nowrap">New York</span>
          <span aria-hidden>·</span>
          <span>Lisbon</span>
        </p>
      </Reveal>
    </section>
  );
}
