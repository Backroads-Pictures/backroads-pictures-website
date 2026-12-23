"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CtaLink, Eyebrow, Heading, Lede, Reveal } from "@/components/work-with-us/parts";

/* Everything we do end to end, as a numbered list. */
const capabilities = [
  {
    title: "Creative strategy & development",
    body: "Audience research, creative strategy, concept development, story research, character discovery, treatments, scripts and pitch materials.",
  },
  {
    title: "Direction & international production",
    body: "Documentary and commercial directors, global production crews, location management, cinematography, photography and specialist field production.",
    href: "/directors",
  },
  {
    title: "Post-production",
    body: "Editorial, motion graphics, animation, color grading, original music, sound design, finishing and delivery across formats and platforms.",
  },
  {
    title: "Digital & social campaigns",
    body: "Social-first creative, episodic content, vertical video, campaign cutdowns, platform-specific editing and content planning.",
  },
  {
    title: "Distribution & paid media",
    body: "Festival strategy, broadcast and streaming opportunities, digital distribution, paid social, connected television and audience targeting.",
  },
  {
    title: "Impact & audience insights",
    body: "Impact strategy, educational initiatives, community screenings, strategic partnerships, social listening and campaign performance analysis.",
  },
];

/* `deckHref` adds a link to the full capabilities deck under the list. */
export default function Capabilities({ deckHref }: { deckHref?: string } = {}) {
  return (
    <section className="bg-brand-bg px-6 md:px-10 sec-y">
      <div className="mx-auto max-w-[1600px]">
        <Reveal>
          <Eyebrow>Our capabilities</Eyebrow>
          <Heading size="md">Everything a story needs.</Heading>
          <Lede className="mt-6 max-w-2xl">
            We can join a project at any stage or guide it from the earliest conversation through creative development,
            production, distribution and audience engagement.
          </Lede>
        </Reveal>

        <ol className="stack-t border-t border-brand-green/15">
          {capabilities.map((c, i) => {
            const row = (
              <>
                <span className="text-[12px] tracking-[0.14em] text-[#606c38]">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[clamp(1.75rem,2.9vw,2.9rem)] leading-[0.95] [text-wrap:balance] [word-spacing:-0.06em] uppercase text-brand-green font-[family-name:var(--font-anzeigen)]">
                  {c.title}
                </span>
                <span className="col-start-2 text-[15px] md:text-[16px] leading-[1.55] text-brand-text-muted md:col-start-auto">{c.body}</span>
                <span aria-hidden className="hidden md:block text-right text-brand-green">
                  {c.href ? <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">&rarr;</span> : null}
                </span>
              </>
            );
            const cls =
              "group grid grid-cols-[3rem_1fr] md:grid-cols-[6rem_minmax(0,1.1fr)_minmax(0,1fr)_2rem] items-center gap-x-6 gap-y-2 py-5 md:py-6";
            return (
              <motion.li
                key={c.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="border-b border-brand-green/15"
              >
                {c.href ? (
                  <Link href={c.href} className={cls}>
                    {row}
                  </Link>
                ) : (
                  <div className={cls}>{row}</div>
                )}
              </motion.li>
            );
          })}
        </ol>

        {deckHref && (
          <Reveal className="stack-t flex flex-wrap gap-x-10 gap-y-3 md:justify-end">
            <CtaLink href={deckHref}>View our capabilities deck</CtaLink>
            <CtaLink href="#start">Discuss a project</CtaLink>
          </Reveal>
        )}
      </div>
    </section>
  );
}
