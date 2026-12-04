import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { caseStudies } from "@/data/caseStudies";
import { getResolvedCaseStudy } from "@/lib/caseStudies";
import ProjectGrid from "@/components/portfolio/ProjectGrid";
import { Reveal } from "@/components/work-with-us/parts";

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

const label =
  "text-[11px] uppercase tracking-[0.3em] text-brand-text-muted font-[family-name:var(--font-anzeigen)]";

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const cs = getResolvedCaseStudy(slug);
  if (!cs) notFound();

  const index = caseStudies.findIndex((c) => c.slug === slug);
  const next = caseStudies[(index + 1) % caseStudies.length];

  return (
    <main className="min-h-screen bg-brand-bg">
      {/* Header */}
      <section className="px-6 md:px-10 pt-10 md:pt-14 pb-12 md:pb-16">
        <div className="mx-auto max-w-[1600px]">
          <Link
            href="/work-with-us"
            className="text-xs uppercase tracking-[0.2em] text-brand-text-muted hover:text-brand-green transition-colors duration-300 font-[family-name:var(--font-anzeigen)]"
          >
            &larr; Work With Us
          </Link>
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-end">
            <div>
              <p className={`${label} mb-5`}>Case study · {cs.partner}</p>
              <h1 className="text-[clamp(2.75rem,6.5vw,6rem)] font-bold leading-[0.95] tracking-tight text-brand-green font-[family-name:var(--font-anzeigen)] uppercase">
                {cs.title}
              </h1>
            </div>
            <p className="max-w-xl text-lg md:text-xl text-brand-text-muted leading-relaxed font-[family-name:var(--font-garamond)] italic lg:text-right">
              {cs.summary}
            </p>
          </div>
        </div>
      </section>

      {/* Hero image */}
      <section className="px-6 md:px-10">
        <div className="mx-auto max-w-[1600px]">
          <Reveal>
            <div className="relative aspect-[21/9] overflow-hidden rounded-sm bg-brand-card">
              <Image src={cs.imageSrc} alt={cs.imageAlt} fill priority className="object-cover" sizes="100vw" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Metrics */}
      <section className="px-6 md:px-10 pt-12 md:pt-16">
        <div className="mx-auto max-w-[1600px]">
          <dl className="grid grid-cols-2 md:grid-cols-4 gap-8 border-y border-brand-green/15 py-10">
            {cs.metrics.map((m) => (
              <div key={m.label}>
                <dt className="sr-only">{m.label}</dt>
                <dd className="text-4xl md:text-6xl font-bold leading-none text-brand-green font-[family-name:var(--font-garamond)]">
                  {m.value}
                </dd>
                <dd className="mt-3 text-[11px] uppercase tracking-[0.15em] text-brand-text-muted font-[family-name:var(--font-mono)]">
                  {m.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Story + awards */}
      <section className="px-6 md:px-10 py-16 md:py-24">
        <div className="mx-auto max-w-[1600px] grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <Reveal>
            <p className={`${label} mb-6`}>The story</p>
            <div className="space-y-5 max-w-2xl text-lg md:text-xl text-brand-text leading-relaxed font-[family-name:var(--font-garamond)]">
              {cs.story.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </Reveal>
          {cs.awards && cs.awards.length > 0 && (
            <Reveal delay={0.1}>
              <p className={`${label} mb-6`}>Awards &amp; festivals</p>
              <ul className="border-t border-brand-green/15">
                {cs.awards.map((a) => (
                  <li
                    key={a}
                    className="border-b border-brand-green/15 py-4 text-base md:text-lg text-brand-text leading-snug font-[family-name:var(--font-garamond)]"
                  >
                    {a}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}
        </div>
      </section>

      {/* Testimonial */}
      {cs.testimonial && (
        <section data-header-dark className="bg-brand-green text-brand-cream px-6 md:px-10 py-20 md:py-28">
          <div className="mx-auto max-w-[1600px]">
            <Reveal>
              <figure className="max-w-4xl">
                <span aria-hidden className="block text-7xl leading-none text-brand-sand font-[family-name:var(--font-garamond)]">
                  &ldquo;
                </span>
                <blockquote className="mt-2 space-y-5 text-xl md:text-2xl leading-relaxed font-[family-name:var(--font-garamond)]">
                  {cs.testimonial.quote.split("\n\n").map((p) => (
                    <p key={p.slice(0, 24)}>{p}</p>
                  ))}
                </blockquote>
                <figcaption className="mt-10 text-xs uppercase tracking-[0.2em] text-brand-cream/70 font-[family-name:var(--font-anzeigen)]">
                  {cs.testimonial.name ? `${cs.testimonial.name} · ` : ""}
                  {cs.testimonial.role}
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </section>
      )}

      {/* Films */}
      {cs.films.length > 0 && (
        <section className="px-6 md:px-10 py-16 md:py-24">
          <div className="mx-auto max-w-[1600px]">
            <div className="flex items-end justify-between mb-10">
              <p className={label}>The films</p>
              <p className="text-[11px] uppercase tracking-[0.15em] text-brand-text-muted font-[family-name:var(--font-mono)]">
                {cs.films.length} {cs.films.length === 1 ? "film" : "films"}
              </p>
            </div>
            <ProjectGrid projects={cs.films} />
          </div>
        </section>
      )}

      {/* Next + start a project */}
      <section className="px-6 md:px-10 pb-24 md:pb-32">
        <div className="mx-auto max-w-[1600px] grid grid-cols-1 md:grid-cols-2 gap-10 border-t border-brand-green/15 pt-12">
          <Link href={`/case-studies/${next.slug}`} className="group">
            <p className={`${label} mb-3`}>Next case study</p>
            <p className="text-3xl md:text-4xl font-bold text-brand-green font-[family-name:var(--font-garamond)]">
              {next.partner}{" "}
              <span aria-hidden className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                &rarr;
              </span>
            </p>
          </Link>
          <div className="md:text-right">
            <p className={`${label} mb-3`}>Have a story to tell?</p>
            <Link
              href="/work-with-us#start"
              className="inline-flex items-center gap-2 rounded-full bg-brand-green px-8 py-3 text-sm font-semibold uppercase tracking-[0.15em] text-brand-bg transition-all duration-300 hover:bg-brand-green-light font-[family-name:var(--font-anzeigen)]"
            >
              Start a project <span aria-hidden>&rarr;</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
