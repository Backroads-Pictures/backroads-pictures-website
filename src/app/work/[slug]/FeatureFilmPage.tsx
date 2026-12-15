"use client";

import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/types";
import type { FeatureFilm } from "@/data/features";
import VideoPlayer from "@/components/video/VideoPlayer";
import { Reveal } from "@/components/work-with-us/parts";

/* Laurel artwork is drawn in Mallard green; on this black page it reads in flour */
const FLOUR = { filter: "brightness(0) invert(92%) sepia(7%) saturate(320%) hue-rotate(345deg)" };
const label = "text-[12px] uppercase tracking-[0.14em] text-brand-cream/55";
const serif = "font-[family-name:var(--font-garamond)] text-[clamp(1.25rem,2vw,1.75rem)] leading-[1.45] text-brand-cream/85";
const wrap = "mx-auto max-w-[1400px] px-6 md:px-10";

export default function FeatureFilmPage({ project, feature }: { project: Project; feature: FeatureFilm }) {
  return (
    <main className="pb-24 md:pb-32">
      <div className={`${wrap} pt-12`}>
        <Link
          href="/work"
          className="tap-target inline-flex items-center gap-2 text-sm uppercase tracking-[0.15em] text-brand-cream/50 transition-colors duration-300 hover:text-brand-cream"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4" aria-hidden>
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          Back to Work
        </Link>

        {/* Title, with the Emmy nomination beside it */}
        <header className="mt-12 grid gap-10 md:mt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,400px)] lg:items-end">
          <div>
            <p className={label}>{feature.eyebrow}</p>
            <h1 className="mt-5 text-[clamp(3.25rem,9vw,9.5rem)] uppercase leading-[0.86] text-brand-cream [word-spacing:-0.06em] font-[family-name:var(--font-anzeigen)]">
              {feature.titleLines.map((line, i) => (
                <span key={line} className="block">
                  {line}
                  {i < feature.titleLines.length - 1 && " "}
                </span>
              ))}
            </h1>
          </div>
          <Image
            src={feature.topLaurel.src}
            alt={feature.topLaurel.alt}
            width={feature.topLaurel.width}
            height={feature.topLaurel.height}
            priority
            className="h-auto w-full max-w-[420px] lg:mb-3"
            style={FLOUR}
          />
        </header>

        <p className={`mt-10 max-w-3xl ${serif}`}>{feature.logline}</p>
      </div>

      {/* Trailer, in our player */}
      <section className={`${wrap} mt-14 md:mt-20`} aria-label={feature.trailerLabel}>
        <VideoPlayer
          provider="vimeo"
          videoId={project.videoId ?? ""}
          videoHash={project.videoHash}
          title={`${project.title}: ${feature.trailerLabel}`}
          poster={feature.trailerPoster}
        />
        <p className={`${label} mt-4`}>{feature.trailerLabel}</p>
      </section>

      {/* Festival run */}
      <section className={`${wrap} mt-20 md:mt-24`} aria-label="Awards and festivals">
        <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-8 md:justify-between">
          {feature.laurels.map((l) => (
            <li key={l.src}>
              <Image src={l.src} alt={l.alt} width={l.width} height={l.height} className="h-16 w-auto md:h-20" style={FLOUR} />
            </li>
          ))}
        </ul>
      </section>

      {/* The word the film is named for */}
      <section className={`${wrap} mt-28 md:mt-44`}>
        <Reveal>
          <p className={label}>
            {feature.meaning.language} · {feature.meaning.translation}
          </p>
          <p className="mt-4 text-[clamp(5.5rem,24vw,24rem)] uppercase leading-[0.78] text-brand-cream font-[family-name:var(--font-anzeigen)]">
            {feature.meaning.word}
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <p className={`mt-10 max-w-2xl md:ml-auto md:mt-14 ${serif}`}>{feature.meaning.text}</p>
        </Reveal>
      </section>

      {/* Key art */}
      <section className="mx-auto mt-28 max-w-[1600px] px-6 md:mt-44 md:px-10">
        <Reveal>
          <Image
            src={feature.keyArt.src}
            alt={feature.keyArt.alt}
            width={feature.keyArt.width}
            height={feature.keyArt.height}
            sizes="(max-width: 1600px) 100vw, 1600px"
            quality={90}
            className={`h-auto w-full rounded-[2px] ${feature.keyArtTall ? "hidden md:block" : ""}`}
          />
          {feature.keyArtTall && (
            <Image
              src={feature.keyArtTall.src}
              alt={feature.keyArtTall.alt}
              width={feature.keyArtTall.width}
              height={feature.keyArtTall.height}
              sizes="100vw"
              quality={90}
              className="h-auto w-full rounded-[2px] md:hidden"
            />
          )}
        </Reveal>
      </section>

      {/* Synopsis */}
      <section className={`${wrap} mt-20 grid gap-6 md:mt-28 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-16`}>
        <p className={label}>{feature.synopsisLabel}</p>
        <Reveal>
          <p className="text-lg font-light leading-[1.7] text-brand-cream/80 md:text-[21px]">{feature.synopsis}</p>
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
    </main>
  );
}
