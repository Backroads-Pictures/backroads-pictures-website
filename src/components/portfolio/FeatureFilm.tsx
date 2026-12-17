"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import type { Project } from "@/types";
import type { FeatureFilm as Feature } from "@/data/features";
import VideoPlayer from "@/components/video/VideoPlayer";
import { Reveal } from "@/components/work-with-us/parts";

/* The long-form film story: trailer first, then the film's world.
   Used in the Work pop-up and on the film's own page. */

/* Laurel artwork is drawn in Mallard green; on black it reads in flour */
const FLOUR = { filter: "brightness(0) invert(92%) sepia(7%) saturate(320%) hue-rotate(345deg)" };
const label = "text-[12px] uppercase tracking-[0.14em] text-brand-cream/55";
const serif = "font-[family-name:var(--font-garamond)] text-[clamp(1.25rem,2vw,1.75rem)] leading-[1.45] text-brand-cream/85";

export default function FeatureFilm({
  project,
  feature,
  autoPlay = false,
  titleAs: Title = "h1",
  width = "max-w-[1400px]",
}: {
  project: Project;
  feature: Feature;
  autoPlay?: boolean;
  titleAs?: "h1" | "h2";
  /** Max width of the text and trailer column */
  width?: string;
}) {
  const wrap = `mx-auto ${width} px-6 md:px-10`;
  const roundTop = feature.topLaurel.width / feature.topLaurel.height <= 3;
  const inlineLaurels = roundTop && feature.laurels.length > 0 && feature.laurels.length <= 2;

  return (
    <>
      {/* Trailer, in our player */}
      <section className={wrap} aria-label={feature.trailerLabel}>
        <VideoPlayer
          provider="vimeo"
          videoId={project.videoId ?? ""}
          videoHash={project.videoHash}
          title={`${project.title}: ${feature.trailerLabel}`}
          poster={feature.trailerPoster}
          autoPlay={autoPlay}
          className="shadow-2xl"
        />
        <p className={`${label} mt-4`}>{feature.trailerLabel}</p>
      </section>

      {/* Title, with the Emmy nomination beside it */}
      <div className={`${wrap} mt-16 md:mt-24`}>
        <header className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0">
            <p className={label}>{feature.eyebrow}</p>
            <Title className="mt-5 text-[clamp(3.25rem,8vw,8.5rem)] uppercase leading-[0.86] text-brand-cream [word-spacing:-0.06em] font-[family-name:var(--font-anzeigen)]">
              {feature.titleLines.map((line, i) => (
                <span key={line} className="block">
                  {line}
                  {i < feature.titleLines.length - 1 && " "}
                </span>
              ))}
            </Title>
          </div>
          {feature.topLaurel.width / feature.topLaurel.height > 3 ? (
            /* A wide badge, like the Emmy */
            <Image
              src={feature.topLaurel.src}
              alt={feature.topLaurel.alt}
              width={feature.topLaurel.width}
              height={feature.topLaurel.height}
              className="h-auto w-full max-w-[400px] shrink-0 lg:w-[32%]"
              style={FLOUR}
            />
          ) : (
            /* Round laurels: one or two more sit beside it rather than on a row of their own */
            <div className="flex shrink-0 flex-wrap items-center gap-6 self-start md:gap-8">
              {[feature.topLaurel, ...(inlineLaurels ? feature.laurels : [])].map((l) => (
                <Image
                  key={l.src}
                  src={l.src}
                  alt={l.alt}
                  width={l.width}
                  height={l.height}
                  className="h-20 w-auto md:h-28 lg:h-32"
                  style={FLOUR}
                />
              ))}
            </div>
          )}
        </header>

        <p className={`mt-10 max-w-3xl ${serif}`}>{feature.logline}</p>
      </div>

      {/* Festival run */}
      {feature.laurels.length > 0 && !inlineLaurels && (
      <section className={`${wrap} mt-20 md:mt-24`} aria-label="Awards and festivals">
        {/* One row: on phones it slides sideways; from tablet up every laurel shrinks
            together to fit, each taking room in proportion to its width */}
        <ul className="-mx-6 flex items-center gap-x-6 overflow-x-auto px-6 [scrollbar-width:none] md:mx-0 md:gap-x-[2.5%] md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden">
          {feature.laurels.map((l) => (
            <li
              key={l.src}
              className="shrink-0 md:min-w-0 md:[flex:var(--ar)_1_0%]"
              style={{ "--ar": l.width / l.height } as CSSProperties}
            >
              <Image
                src={l.src}
                alt={l.alt}
                width={l.width}
                height={l.height}
                className="h-14 w-auto md:h-auto md:max-h-20 md:w-full md:object-contain"
                style={FLOUR}
              />
            </li>
          ))}
        </ul>
      </section>
      )}

      {/* The word or phrase at the heart of the film */}
      <section className={`${wrap} mt-28 md:mt-44`}>
        <Reveal>
          <p className={label}>{feature.meaning.label}</p>
          <p
            className="mt-4 uppercase leading-[0.78] text-brand-cream font-[family-name:var(--font-anzeigen)]"
            /* Short words run huge; longer phrases scale down to stay on one line */
            style={{ fontSize: `clamp(3.5rem, ${Math.min(22, 115 / feature.meaning.word.length)}vw, 22rem)` }}
          >
            {feature.meaning.word}
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <p className={`mt-10 max-w-2xl md:ml-auto md:mt-14 ${serif}`}>{feature.meaning.text}</p>
        </Reveal>
      </section>

      {/* Synopsis */}
      <section className={`${wrap} mt-20 grid gap-6 md:mt-28 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-16`}>
        <p className={label}>{feature.synopsisLabel}</p>
        <Reveal>
          <p className="whitespace-pre-line text-lg font-light leading-[1.7] text-brand-cream/80 md:text-[21px]">{feature.synopsis}</p>
        </Reveal>
      </section>

      {/* Photos: rows at matched heights (each image's share of the row is its aspect ratio) */}
      {feature.stills.length > 0 && (
        <section className="mx-auto mt-28 max-w-[1600px] px-6 md:mt-40 md:px-10" aria-label={feature.stillsLabel}>
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <p className={label}>{feature.stillsLabel}</p>
            {feature.stillsCredit && <p className="text-sm text-brand-cream/55">{feature.stillsCredit}</p>}
          </div>
          <div className="flex flex-col gap-3">
            {feature.stills.map((row) => (
              <div key={row[0].src} className="flex flex-col gap-3 md:flex-row">
                {row.map((s, i) => (
                  <Reveal
                    key={s.src}
                    delay={i * 0.08}
                    className="md:[flex:var(--ar)_1_0%]"
                    style={{ ["--ar" as string]: s.width / s.height }}
                  >
                    <Image
                      src={s.src}
                      alt={s.alt}
                      width={s.width}
                      height={s.height}
                      sizes={row.length === 1 ? "(max-width: 1600px) 100vw, 1600px" : "(max-width: 768px) 100vw, 50vw"}
                      className="h-auto w-full rounded-[2px]"
                    />
                  </Reveal>
                ))}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Credits */}
      <section className={`${wrap} mt-28 md:mt-40`}>
        <div className="border-t border-brand-cream/15 pt-10">
          <dl className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {feature.credits.map((c) => (
              <div key={c.role}>
                <dt className={label}>{c.role}</dt>
                <dd className="mt-2 whitespace-pre-line text-lg text-brand-cream">{c.name}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
