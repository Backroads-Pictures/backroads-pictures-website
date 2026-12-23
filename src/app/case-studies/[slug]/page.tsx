import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { caseStudies } from "@/data/caseStudies";
import { getAllCaseStudies, getResolvedCaseStudy, type ResolvedCaseStudy } from "@/lib/caseStudies";
import CaseStudyBody from "@/components/case-studies/CaseStudyBody";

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
  const title = cs.title.replace(/\.$/, "");
  return pageMetadata({
    title: showPartner ? `${title} | ${cs.partner} | Backroads Pictures` : `${title} | Backroads Pictures`,
    absoluteTitle: true,
    description: cs.summary,
    path: `/case-studies/${cs.slug}`,
  });
}

const muted = "text-brand-text-muted";
const label = "text-[12px] uppercase tracking-[0.14em] text-brand-text-muted";

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const cs = getResolvedCaseStudy(slug);
  if (!cs) notFound();

  // Previous / next, looping round the list
  const all = getAllCaseStudies();
  const at = all.findIndex((c) => c.slug === cs.slug);
  const prev = all[(at - 1 + all.length) % all.length];
  const next = all[(at + 1) % all.length];

  return (
    <main className="min-h-svh bg-brand-bg px-6 md:px-10 sec-y">
      <div className="mx-auto max-w-[1600px]">
        <CaseStudyBody cs={cs} />

        {/* Move between case studies */}
        <nav aria-label="More case studies" className="stack-t border-t border-brand-green/15 pt-8">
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
