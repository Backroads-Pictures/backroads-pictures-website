import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { caseStudies } from "@/data/caseStudies";
import { getResolvedCaseStudy } from "@/lib/caseStudies";
import { getAllProjects } from "@/lib/projects";
import ProjectCard from "@/components/portfolio/ProjectCard";
import TextLaurel from "@/components/case-studies/TextLaurel";

/*
 * Case study — minimal one-pager:
 *   top left   four videos (2 × 2), brand name and story underneath
 *   right      viewership numbers and laurels
 *   bottom     testimonial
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
  return {
    title: `${cs.partner === cs.title ? cs.title : `${cs.partner} — ${cs.title}`} | Case Study | Backroads Pictures`,
    description: cs.summary,
  };
}

const serif = "font-[family-name:var(--font-garamond)]";
const muted = "text-brand-text-muted";
const label = "text-[11px] uppercase tracking-[0.25em] text-brand-text-muted font-[family-name:var(--font-anzeigen)]";

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const cs = getResolvedCaseStudy(slug);
  if (!cs) notFound();

  const index = caseStudies.findIndex((c) => c.slug === slug);
  const next = caseStudies[(index + 1) % caseStudies.length];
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
  const filmCount = cs.metrics.find((m) => m.label === "Films");
  const views = cs.metrics.filter((m) => /views/i.test(m.label));

  return (
    <main className={`min-h-screen bg-brand-bg px-6 md:px-10 pt-6 pb-16 ${serif}`}>
      <div className="mx-auto max-w-[1600px]">
        {/* Top line */}
        <div className={`flex items-center justify-between gap-4 border-b border-brand-green/15 pb-3 text-[14px] ${muted}`}>
          <Link href="/work-with-us" className="hover:text-brand-green transition-colors duration-300">
            &larr; Work With Us
          </Link>
          <span className="hidden sm:inline">
            Case study {index + 1} / {caseStudies.length}
          </span>
          <Link href={`/case-studies/${next.slug}`} className="hover:text-brand-green transition-colors duration-300">
            Next: {next.partner} &rarr;
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_22rem] gap-10 lg:gap-12">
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
            <div className="mt-10 border-t border-brand-green/15 pt-6 grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-6 md:gap-10">
              <div>
                <h1 className="text-[clamp(2.25rem,4.5vw,4rem)] font-bold leading-[0.95] tracking-tight text-brand-green font-[family-name:var(--font-anzeigen)] uppercase">
                  {cs.partner}
                </h1>
                <p className="mt-3 text-[16px] leading-snug">
                  {cs.title !== cs.partner && <span className="text-brand-green">{cs.title}</span>}
                  {cs.title !== cs.partner && yearLabel && <span className={muted}> · </span>}
                  {yearLabel && <em className={muted}>{yearLabel}</em>}
                </p>
              </div>
              <div className="space-y-4 text-[16px] leading-relaxed text-brand-text">
                {cs.story.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
                {moreFilms.length > 0 && (
                  <div className={`text-[14px] ${muted}`}>
                    <p className="mb-1">Also in the series</p>
                    <ul className="text-brand-text">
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
              </div>
            </div>
          </div>

          {/* Right: viewership + laurels */}
          <aside className="lg:sticky lg:top-24 self-start">
            <p className={label}>Viewership</p>
            <dl className="mt-4 border-t border-brand-green/15">
              {views.map((m) => (
                <div key={m.label} className="flex items-baseline justify-between gap-4 border-b border-brand-green/15 py-4">
                  <dt className={`text-[14px] ${muted}`}>{m.label}</dt>
                  <dd className="text-4xl font-bold leading-none text-brand-green">{m.value}</dd>
                </div>
              ))}
              {filmCount && (
                <div className="flex items-baseline justify-between gap-4 border-b border-brand-green/15 py-4">
                  <dt className={`text-[14px] ${muted}`}>Films</dt>
                  <dd className="text-4xl font-bold leading-none text-brand-green">{filmCount.value}</dd>
                </div>
              )}
            </dl>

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

            <Link
              href="/work-with-us#start"
              className="mt-10 inline-flex items-center gap-2 text-[15px] text-brand-green border-b border-brand-green/30 pb-1 hover:border-brand-green transition-colors duration-300"
            >
              Start a project &rarr;
            </Link>
          </aside>
        </div>

        {/* Bottom: testimonial */}
        {cs.testimonial && (
          <section className="mt-16 border-t border-brand-green/15 pt-10">
            <figure className="grid grid-cols-1 lg:grid-cols-[12rem_minmax(0,1fr)] gap-6 lg:gap-12">
              <p className={label}>Testimonial</p>
              <div>
                <blockquote className="max-w-4xl space-y-4 text-xl md:text-2xl leading-relaxed text-brand-green italic">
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
      </div>
    </main>
  );
}
