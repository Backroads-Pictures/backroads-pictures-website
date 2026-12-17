import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import type { CSSProperties } from "react";
import { caseStudies } from "@/data/caseStudies";
import { getAllCaseStudies, getResolvedCaseStudy, type ResolvedCaseStudy } from "@/lib/caseStudies";
import { getAllProjects } from "@/lib/projects";
import ProjectCard from "@/components/portfolio/ProjectCard";
import TextLaurel from "@/components/case-studies/TextLaurel";
import NumberTicker from "@/components/fancy/NumberTicker";

/*
 * Case study — compact one-pager, then the detail:
 *   top left   four videos (2 × 2), brand name underneath
 *   right      the numbers, partners and laurels
 *   then       the brief, our approach, results (three columns)
 *   then       deliverables, credits, the rest of the series
 *   then       testimonial, and previous / all / next
 */

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cs = getResolvedCaseStudy(slug);
  if (!cs) return { title: "Not Found" };
  const showPartner = cs.partner && cs.partner !== cs.title;
  return pageMetadata({
    title: showPartner ? `${cs.title} | ${cs.partner} | Backroads Pictures` : `${cs.title} | Backroads Pictures`,
    absoluteTitle: true,
    description: cs.summary,
    path: `/case-studies/${cs.slug}`,
  });
}

const serif = "font-[family-name:var(--font-garamond)]";
const muted = "text-brand-text-muted";
const label = "text-[12px] uppercase tracking-[0.14em] text-brand-text-muted";

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const cs = getResolvedCaseStudy(slug);
  if (!cs) notFound();

  const pageSlugs = new Set(getAllProjects().map((p) => p.slug));

  const featured = cs.featuredVideos
    ? cs.featuredVideos.map((s) => cs.films.find((f) => f.slug === s)).filter((f): f is NonNullable<typeof f> => Boolean(f))
    : cs.films.slice(0, 4);
  const moreFilms = cs.films.filter((f) => !featured.includes(f));

  const years = cs.films.map((f) => f.year).filter((y) => y > 0);
  const yearLabel = years.length
    ? Math.min(...years) === Math.max(...years)
      ? `${Math.min(...years)}`
      : `${Math.min(...years)}–${Math.max(...years)}`
    : "";
  // Awards show as laurels below, so the numbers skip them
  const numbers = cs.metrics.filter((m) => !m.award);
  const detailCols = 1 + (cs.credits ? 1 : 0) + (moreFilms.length > 0 ? 1 : 0);

  // Previous / next, looping round the list
  const all = getAllCaseStudies();
  const at = all.findIndex((c) => c.slug === cs.slug);
  const prev = all[(at - 1 + all.length) % all.length];
  const next = all[(at + 1) % all.length];

  return (
    <main className="min-h-svh bg-brand-bg px-6 md:px-10 pt-6 pb-16">
      <div className="mx-auto max-w-[1600px]">
        <div className="mt-4 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_22rem] gap-10 lg:gap-12">
          {/* Left: videos, brand, story */}
          <div>
            {featured.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-5">
                {featured.map((f) => (
                  <figure key={f.id}>
                    <ProjectCard project={f} compact />
                    <figcaption className="mt-2 text-[14px] leading-snug">
                      {f.title}
                      {f.year > 0 && <em className={muted}>, {f.year}</em>}
                    </figcaption>
                  </figure>
                ))}
              </div>
            ) : (
              <div className="relative aspect-video overflow-hidden rounded-sm bg-brand-card">
                <Image src={cs.imageSrc} alt={cs.imageAlt} fill priority className="object-cover" sizes="(max-width: 1024px) 100vw, 66vw" />
              </div>
            )}

            {/* Brand */}
            <div className="mt-10 border-t border-brand-green/15 pt-6">
              {cs.logos && cs.logos.length > 0 ? (
                <h1 className="flex items-center gap-x-4 md:gap-x-8">
                  <span className="sr-only">{cs.partner}</span>
                  {cs.logos.map((logo, i) => (
                    <span key={logo.src} className="flex shrink-0 items-center gap-x-4 md:gap-x-8" aria-hidden="true">
                      {i > 0 && <span className="text-xl md:text-3xl font-light text-brand-green/40">×</span>}
                      <Image
                        src={logo.src}
                        alt=""
                        width={logo.width}
                        height={logo.height}
                        priority
                        className="dark-art w-auto h-[calc(var(--logo-h)*0.55)] sm:h-[calc(var(--logo-h)*0.75)] md:h-[var(--logo-h)]"
                        style={{ "--logo-h": `${logo.displayHeight}px` } as CSSProperties}
                      />
                    </span>
                  ))}
                </h1>
              ) : (
                <h1 className="text-[clamp(2.25rem,4.5vw,4rem)] font-semibold leading-[0.95] tracking-[-0.035em] text-brand-green">
                  {cs.partner}
                </h1>
              )}
              <p className="mt-3 text-[16px] leading-snug">
                {cs.title !== cs.partner && <span className="text-brand-green">{cs.title}</span>}
                {cs.title !== cs.partner && yearLabel && <span className={muted}> · </span>}
                {yearLabel && <em className={muted}>{yearLabel}</em>}
              </p>
            </div>
          </div>

          {/* Right: the numbers, partners and laurels */}
          <aside className="self-start">
            <p className={label}>By the numbers</p>
            <dl className="mt-4 border-t border-brand-green/15">
              {numbers.map((m) => (
                <div key={m.label} className="flex items-baseline justify-between gap-5 border-b border-brand-green/15 py-4">
                  <dt className="min-w-0">
                    <span className="block text-[14px] leading-snug text-brand-text">{m.label}</span>
                    {m.note && <span className={`mt-1 block text-[12px] leading-snug ${muted}`}>{m.note}</span>}
                  </dt>
                  <dd className="shrink-0 text-4xl font-semibold tracking-[-0.035em] leading-none text-brand-green">
                    <NumberTicker value={m.value} />
                  </dd>
                </div>
              ))}
            </dl>

            {cs.partners && cs.partners.length > 0 && (
              <>
                <p className={`${label} mt-10`}>Partners</p>
                <p className="mt-3 text-[15px] leading-relaxed text-brand-text">{cs.partners.join(" · ")}</p>
              </>
            )}

            {cs.laurels && cs.laurels.length > 0 && (
              <>
                <p className={`${label} mt-10`}>Laurels</p>
                <ul className="mt-4 grid grid-cols-2 gap-x-2 gap-y-4">
                  {cs.laurels.map((l) => (
                    <li key={`${l.top}-${l.name}`} className={cs.laurels!.length === 1 ? "col-span-2" : ""}>
                      <TextLaurel laurel={l} />
                    </li>
                  ))}
                </ul>
              </>
            )}

          </aside>
        </div>

        {/* The story in three parts: what they asked for, how we made it, what it did */}
        <section className="mt-10 border-t border-brand-green/15 pt-6 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 text-brand-text">
          {(
            [
              ["The brief", cs.brief],
              ["Our approach", cs.approach],
              ["Results", cs.results],
            ] as const
          ).map(([heading, text]) => (
            <div key={heading}>
              <h2 className={label}>{heading}</h2>
              <p className="mt-3 text-[17px] md:text-[18px] leading-relaxed">{text}</p>
            </div>
          ))}
        </section>

        {/* Frames: the contact sheet from the capabilities deck */}
        {cs.frames && cs.frames.length > 0 && (
          <section className="mt-12 border-t border-brand-green/15 pt-6">
            <h2 className={label}>Frames</h2>
            <ul className="mt-4 grid grid-cols-3 gap-1 md:grid-cols-5 md:gap-1.5">
              {cs.frames.map((src) => (
                <li key={src} className="relative aspect-video overflow-hidden rounded-sm bg-brand-card">
                  <Image
                    src={src}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="(max-width: 767px) 33vw, 20vw"
                  />
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* What we made and who made it, beside the rest of the series */}
        <section
          className={`mt-12 border-t border-brand-green/15 pt-6 grid grid-cols-1 gap-10 lg:gap-12 text-brand-text ${
            detailCols === 3
              ? "md:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_22rem]"
              : detailCols === 2
                ? "md:grid-cols-2"
                : ""
          }`}
        >
          <div>
            <h2 className={label}>{cs.deliverablesLabel ?? "Deliverables"}</h2>
            <ul className="mt-3 divide-y divide-brand-green/10 border-y border-brand-green/10 text-[15px] leading-snug">
              {cs.deliverables.map((d) => (
                <li key={d} className="py-3">
                  {d}
                </li>
              ))}
            </ul>
          </div>

          {cs.credits && (
            <div>
              <h2 className={label}>Credits</h2>
              {cs.credits.note && <p className={`mt-3 text-[16px] italic ${muted} ${serif}`}>{cs.credits.note}</p>}
              <dl className="mt-3 divide-y divide-brand-green/10 border-y border-brand-green/10 text-[15px] leading-snug">
                {cs.credits.lines.map((c) => (
                  <div key={c.role} className="grid grid-cols-[minmax(0,10rem)_minmax(0,1fr)] gap-4 py-3">
                    <dt className={`text-[13px] ${muted}`}>{c.role}</dt>
                    <dd>{c.names}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {moreFilms.length > 0 && (
            <div className={`text-[14px] ${muted} ${detailCols === 3 ? "md:col-span-2 lg:col-span-1" : ""}`}>
              <h2 className={label}>Also in the series</h2>
              <ul className="mt-3 text-brand-text">
                {moreFilms.map((f) => (
                  <li key={f.id}>
                    <span className={muted}>-- </span>
                    {pageSlugs.has(f.slug) ? (
                      <Link href={`/work/${f.slug}`} className="hover:text-brand-green hover:underline underline-offset-4">
                        {f.title}
                      </Link>
                    ) : (
                      f.title
                    )}
                    {f.year > 0 && <em className={muted}>, {f.year}</em>}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {/* Bottom: testimonial */}
        {cs.testimonial && (
          <section className="mt-16 border-t border-brand-green/15 pt-10">
            <figure className="grid grid-cols-1 lg:grid-cols-[12rem_minmax(0,1fr)] gap-6 lg:gap-12">
              <p className={label}>Testimonial</p>
              <div>
                <blockquote className={`max-w-4xl space-y-4 text-2xl md:text-3xl leading-snug text-brand-green italic ${serif}`}>
                  {cs.testimonial.quote.split("\n\n").map((p, i, all) => (
                    <p key={p.slice(0, 24)}>
                      {i === 0 && "“"}
                      {p}
                      {i === all.length - 1 && "”"}
                    </p>
                  ))}
                </blockquote>
                <figcaption className={`mt-6 text-[14px] ${muted}`}>
                  {cs.testimonial.name ? `${cs.testimonial.name}, ` : ""}
                  {cs.testimonial.role}
                </figcaption>
              </div>
            </figure>
          </section>
        )}

        {/* Move between case studies */}
        <nav aria-label="More case studies" className="mt-16 border-t border-brand-green/15 pt-8">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:items-center">
            <NeighbourLink study={prev} direction="previous" />
            <Link
              href="/case-studies"
              className="tap-target order-last col-span-2 justify-self-center text-[12px] uppercase tracking-[0.14em] font-medium text-brand-green hover:text-[#606c38] transition-colors duration-300 md:order-none md:col-span-1"
            >
              All case studies
            </Link>
            <NeighbourLink study={next} direction="next" />
          </div>
        </nav>
      </div>
    </main>
  );
}

/* A neighbouring case study: its picture, partner and title */
function NeighbourLink({ study, direction }: { study: ResolvedCaseStudy; direction: "previous" | "next" }) {
  const isNext = direction === "next";
  return (
    <Link
      href={`/case-studies/${study.slug}`}
      className={`group flex items-center gap-4 ${isNext ? "flex-row-reverse text-right" : ""}`}
    >
      <span className="relative hidden aspect-video w-28 shrink-0 overflow-hidden bg-brand-card sm:block lg:w-36">
        <Image
          src={study.imageSrc}
          alt=""
          fill
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          sizes="144px"
        />
      </span>
      <span className="min-w-0">
        <span className={`block ${label}`}>
          {isNext ? "Next" : "Previous"} <span aria-hidden>{isNext ? "→" : "←"}</span>
        </span>
        <span className="mt-1 block text-[15px] md:text-[17px] font-medium leading-snug text-brand-green group-hover:underline underline-offset-4">
          {study.partner}
        </span>
        <span className={`block text-[14px] ${muted}`}>{study.title}</span>
      </span>
    </Link>
  );
}
