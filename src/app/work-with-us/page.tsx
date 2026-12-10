import { getAllClients } from "@/lib/clients";
import { getAllCaseStudies } from "@/lib/caseStudies";
import { Statement, WhatWeDo } from "@/components/work-with-us/StudioIntro";
import WorkWithUsHero from "@/components/work-with-us/WorkWithUsHero";
import { CaseStudies, Testimonials } from "@/components/work-with-us/WorkWithUsSections";
import { LetsGo } from "@/components/work-with-us/LetsGo";
import Recognitions from "@/components/about/Recognitions";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Branded Documentary Production | Backroads Pictures",
  absoluteTitle: true,
  description:
    "Premium branded documentary production for brands, networks and nonprofits, from an Emmy-nominated, Webby-winning studio. Tell us about your story.",
  path: "/work-with-us",
});

export default function WorkWithUsPage() {
  const studies = getAllCaseStudies();
  const cards = studies.map(({ slug, partner, title, summary, imageSrc, imageAlt, metrics }) => ({
    slug,
    partner,
    title,
    summary,
    imageSrc,
    imageAlt,
    metrics,
  }));
  const testimonials = studies
    .filter((s) => s.testimonial)
    .map((s) => ({
      slug: s.slug,
      excerpt: s.testimonial!.excerpt,
      name: s.testimonial!.name,
      role: s.testimonial!.role,
    }));

  /* Films set into the opening sentence, each linking to its case study */
  const thumb = (slug: string, words: string, src?: string) => ({
    words,
    href: `/case-studies/${slug}`,
    src: src ?? studies.find((s) => s.slug === slug)!.imageSrc,
  });

  return (
    <main className="min-h-screen">
      <WorkWithUsHero />
      <Statement
        films={thumb("spotify-delta", "brand films,", "/images/capabilities/work-hd/spotify-delta-la.jpg")}
        series={thumb("patagonia", "docuseries")}
        impact={thumb("conservation-international", "impact campaigns,", "/images/capabilities/work-hd/ci-west-papua.jpg")}
      />
      <WhatWeDo clients={getAllClients()} />
      <CaseStudies caseStudies={cards} />
      <Testimonials items={testimonials} />
      <Recognitions />
      <LetsGo />
    </main>
  );
}
