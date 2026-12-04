"use client";

import Link from "next/link";
import { motion } from "framer-motion";

/* Everything we do end to end, as numbered cards (modelled on a studio capabilities list). */
const capabilities = [
  { title: "Development", body: "Story research, character scouting, treatments and pitch decks." },
  { title: "Directors", body: "A collective of documentary and branded directors.", href: "/directors" },
  { title: "Production", body: "Documentary, branded, TV and film, with crews on seven continents." },
  { title: "Post", body: "Editing, color, sound and delivery." },
  { title: "Distribution & Impact", body: "Festival strategy, broadcast and streaming, and impact campaigns." },
  { title: "Originals", body: "Our own slate of films, from first idea to premiere." },
];

export default function Capabilities() {
  return (
    <section className="bg-brand-bg px-6 md:px-10 py-24 lg:py-32">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-16 mb-14 md:mb-20">
          <div>
            <h2 className="text-[11px] uppercase tracking-[0.3em] text-brand-text-muted mb-6 font-[family-name:var(--font-anzeigen)]">
              Capabilities
            </h2>
            <p className="text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-tight text-brand-green font-[family-name:var(--font-garamond)] font-bold">
              Everything a story needs.
            </p>
          </div>
          <p className="self-end max-w-xl text-lg md:text-xl text-brand-text-muted leading-relaxed font-[family-name:var(--font-garamond)]">
            From the first conversation to the premiere, under one roof.
          </p>
        </div>

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-brand-green/15 border-y border-brand-green/15">
          {capabilities.map((c, i) => {
            const inner = (
              <>
                <span className="block text-xs text-brand-text-muted font-[family-name:var(--font-mono)] mb-6">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="block text-2xl md:text-3xl font-bold text-brand-green font-[family-name:var(--font-anzeigen)] uppercase tracking-wide">
                  {c.title}
                  {c.href && <span aria-hidden className="ml-2 text-lg align-middle">&rarr;</span>}
                </span>
                <span className="mt-3 block text-base md:text-lg text-brand-text-muted leading-relaxed font-[family-name:var(--font-garamond)]">
                  {c.body}
                </span>
              </>
            );
            return (
              <motion.li
                key={c.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, delay: (i % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="bg-brand-bg"
              >
                {c.href ? (
                  <Link href={c.href} className="block p-8 md:p-10 h-full hover:bg-brand-bg-alt transition-colors duration-300">
                    {inner}
                  </Link>
                ) : (
                  <div className="p-8 md:p-10 h-full">{inner}</div>
                )}
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
