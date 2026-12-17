"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Eyebrow, Heading, Reveal } from "@/components/work-with-us/parts";
import { labelClass } from "@/components/work-with-us/styles";
import UnderlineCenter from "@/components/fancy/UnderlineCenter";

/* Everything we do end to end, as a numbered list. */
const capabilities = [
  { title: "Development", body: "Story research, character scouting, treatments, pitch decks" },
  { title: "Directors", body: "Documentary and branded directors", href: "/directors" },
  { title: "Production", body: "Documentary, branded, TV & film — crews on seven continents" },
  { title: "Post", body: "Editing, color, sound, delivery" },
  { title: "Distribution & Impact", body: "Festivals, broadcast & streaming, impact campaigns" },
  { title: "Originals", body: "Our own slate, from first idea to premiere" },
];

/* `deckHref` adds a link to the full capabilities deck under the list. */
export default function Capabilities({ deckHref }: { deckHref?: string } = {}) {
  return (
    <section className="bg-brand-bg px-6 md:px-10 py-24 lg:py-32">
      <div className="mx-auto max-w-[1600px]">
        <Reveal>
          <Eyebrow>Capabilities</Eyebrow>
          <Heading size="md">Everything a story needs</Heading>
        </Reveal>

        <ol className="mt-12 md:mt-16 border-t border-brand-green/15">
          {capabilities.map((c, i) => {
            const row = (
              <>
                <span className="text-[12px] tracking-[0.14em] text-[#606c38]">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[clamp(2rem,3.8vw,3.75rem)] leading-[0.95] [word-spacing:-0.06em] uppercase text-brand-green font-[family-name:var(--font-anzeigen)]">
                  {c.title}
                </span>
                <span className={`${labelClass} col-start-2 md:col-start-auto`}>{c.body}</span>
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
          <Reveal className="mt-10 md:mt-12 flex justify-end">
            <Link
              href={deckHref}
              className="group inline-flex items-center gap-3 text-[12px] uppercase tracking-[0.14em] font-medium text-brand-green hover:text-[#606c38] transition-colors duration-300"
            >
              <UnderlineCenter>See the capabilities deck</UnderlineCenter>
              <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
            </Link>
          </Reveal>
        )}
      </div>
    </section>
  );
}
