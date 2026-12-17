"use client";

import { useRef, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { campaignId, type ImpactCampaign } from "@/data/impact";
import LetterSwap from "@/components/fancy/LetterSwap";
import UnderlineCenter from "@/components/fancy/UnderlineCenter";
import NumberTicker from "@/components/fancy/NumberTicker";

/*
 * The campaigns as a stack of cards: each one pins near the top of the screen
 * and the next slides up over it, while the ones beneath shrink back a little,
 * leaving their top edges showing. The photo in each card settles from a zoom
 * as the card arrives. After Olivier Larose's "Cards Parallax".
 */

/* Brand colours, each with type that reads on it */
const TONES = [
  { bg: "#283618", fg: "#ebe4d9", btnBg: "#ebe4d9", btnFg: "#283618" }, // Mallard Green
  { bg: "#606c38", fg: "#ebe4d9", btnBg: "#ebe4d9", btnFg: "#283618" }, // Olive Tree
  { bg: "#2f5d7e", fg: "#ebe4d9", btnBg: "#ebe4d9", btnFg: "#283618" }, // Wedgewood, deepened for the type
  { bg: "#dda15e", fg: "#283618", btnBg: "#283618", btnFg: "#ebe4d9" }, // Original Honey
];

/* Each card sits this much lower than the one before, so the stack shows */
const STEP = 12;

const anzeigen = "font-[family-name:var(--font-anzeigen)]";
const garamond = "font-[family-name:var(--font-garamond)]";

function Card({
  c,
  i,
  n,
  progress,
}: {
  c: ImpactCampaign;
  i: number;
  n: number;
  progress: MotionValue<number>;
}) {
  const ref = useRef<HTMLLIElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start start"] });
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.5, 1]);
  // Cards further down the stack shrink less; the last hardly at all
  const scale = useTransform(progress, [i / n, 1], [1, 1 - (n - i) * 0.025]);
  const tone = TONES[i % TONES.length];

  return (
    <li ref={ref} id={campaignId(c.film)} className="sticky top-0 flex h-svh items-start justify-center pt-[5.5rem] md:pt-24">
      <motion.article
        style={{
          scale: reduce ? 1 : scale,
          top: i * STEP,
          backgroundColor: tone.bg,
          color: tone.fg,
        }}
        className="relative flex h-[calc(100svh-5.5rem-var(--reserve)-1rem)] w-full max-w-[1500px] origin-top flex-col overflow-hidden rounded-[6px] md:h-[min(calc(100svh-6rem-var(--reserve)-1.5rem),780px)] md:flex-row"
      >
        <Link
          href={c.watch}
          className="relative h-[34%] shrink-0 overflow-hidden [@media(max-height:700px)]:h-[20%] md:order-last md:h-auto md:flex-1 md:[@media(max-height:700px)]:h-auto"
          aria-label={`${c.film}: ${c.watch.startsWith("/case-studies") ? "read the case study" : "watch the film"}`}
        >
          <motion.div style={{ scale: reduce ? 1 : imageScale }} className="absolute inset-0">
            <Image
              src={c.image}
              alt={c.imageAlt}
              fill
              sizes="(max-width: 767px) 100vw, 56vw"
              className="object-cover"
              style={c.imagePosition ? { objectPosition: c.imagePosition } : undefined}
            />
          </motion.div>
        </Link>

        <div className="flex min-h-0 flex-1 flex-col px-5 pb-5 pt-4 md:w-[44%] md:flex-none md:p-10">
          <p className="text-[11px] uppercase tracking-[0.14em] opacity-85 md:text-[12px]">
            {String(i + 1).padStart(2, "0")} · {c.issue}
          </p>
          <h3 className={`mt-2 text-[clamp(1.9rem,4vw,4rem)] leading-[0.9] uppercase md:mt-4 ${anzeigen}`}>{c.film}</h3>
          <p className="mt-1.5 text-[13px] opacity-85 md:mt-2 md:text-[14px]">
            {c.place}
            {c.partner && <> · with {c.partner}</>}
          </p>
          <p className="mt-3 text-[14px] leading-snug [@media(max-height:700px)]:mt-2 [@media(max-height:700px)]:text-[13px] md:mt-5 md:text-[16px] md:leading-relaxed md:[@media(max-height:700px)]:text-[15px]">
            {c.story}
          </p>
          {c.outcome && (
            <p
              className={`mt-2.5 text-[16px] leading-snug italic [@media(max-height:700px)]:text-[15px] md:mt-3 md:text-[19px] ${garamond}`}
            >
              {c.outcome}
            </p>
          )}
          {c.numbers && (
            <dl className="mt-5 hidden flex-wrap gap-x-8 gap-y-3 md:[@media(min-height:800px)]:flex">
              {c.numbers.map((num) => (
                <div key={num.label} className="flex max-w-[13rem] flex-col-reverse">
                  <dt className="mt-1 text-[12px] leading-snug opacity-85">{num.label}</dt>
                  <dd className={`text-[2rem] leading-none uppercase ${anzeigen}`}>
                    <NumberTicker value={num.value} />
                  </dd>
                </div>
              ))}
            </dl>
          )}

          <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-2.5 pt-4 md:pt-6">
            {c.act ? (
              <a
                href={c.act.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{ backgroundColor: tone.btnBg, color: tone.btnFg }}
                className="tap-target group inline-flex items-center gap-3 rounded-full px-4 py-2 text-[11px] uppercase tracking-[0.14em] font-medium transition-opacity duration-300 hover:opacity-85 md:px-5 md:py-2.5 md:text-[12px]"
              >
                <LetterSwap label={c.act.label} />
                <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                  &rarr;
                </span>
              </a>
            ) : (
              <span className="inline-flex items-center rounded-full border border-dashed border-current px-4 py-2 text-[11px] uppercase tracking-[0.14em] opacity-75 md:px-5 md:py-2.5 md:text-[12px]">
                Campaign partner to come
              </span>
            )}
            <Link
              href={c.watch}
              className="tap-target group inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.14em] font-medium md:text-[12px]"
            >
              <UnderlineCenter>{c.watch.startsWith("/case-studies") ? "Read the case study" : "Watch the film"}</UnderlineCenter>
              <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                &rarr;
              </span>
            </Link>
          </div>
        </div>
      </motion.article>
    </li>
  );
}

export default function CampaignStack({ campaigns }: { campaigns: ImpactCampaign[] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const n = campaigns.length;

  return (
    <ol ref={ref} className="relative" style={{ "--reserve": `${(n - 1) * STEP}px` } as CSSProperties}>
      {campaigns.map((c, i) => (
        <Card key={c.film} c={c} i={i} n={n} progress={scrollYProgress} />
      ))}
    </ol>
  );
}
