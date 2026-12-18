import { pageMetadata } from "@/lib/seo";
import { getAllCaseStudies } from "@/lib/caseStudies";
import CaseStudyIndex, { type CaseStudyRow } from "@/components/case-studies/CaseStudyIndex";

/*
 * /case-studies — every case study as an index: number, partner, place,
 * years, focus and a strip of stills; each row opens its case study.
 */

export const metadata = pageMetadata({
  title: "Case Studies",
  description:
    "How we've worked with Patagonia, Spotify & Delta, Rivers Are Life, Conservation International and Verra: what each partner asked for, how we made it, and what the films went on to do.",
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  // The hero picture first, then the deck's stills, then the films' own frames
  const rows: CaseStudyRow[] = getAllCaseStudies().map((cs) => ({
    slug: cs.slug,
    partner: cs.partner,
    title: cs.title,
    place: cs.where.place,
    detail: cs.where.detail,
    years: cs.years,
    focus: cs.focus,
    stills: [...new Set([cs.imageSrc, ...(cs.frames ?? []), ...cs.films.map((f) => f.thumbnailUrl)].filter(Boolean))],
  }));

  return (
    <main className="min-h-svh bg-brand-bg px-6 md:px-10 pt-10 md:pt-14 pb-20">
      <div className="mx-auto max-w-[1600px]">
        <header className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h1 className="text-[clamp(3rem,8vw,7rem)] font-bold uppercase leading-[0.95] tracking-tight text-brand-green font-[family-name:var(--font-anzeigen)]">
            Case studies
          </h1>
          <p className="max-w-sm text-base md:text-lg leading-relaxed italic text-brand-text-muted font-[family-name:var(--font-garamond)] md:pb-2 md:text-right">
            From the seas around Mara Island to the source of the Amazon: what our partners asked for, how we made it, and
            what the films went on to do.
          </p>
        </header>

        <div className="mt-12 md:mt-20">
          <CaseStudyIndex rows={rows} />
        </div>
      </div>
    </main>
  );
}
