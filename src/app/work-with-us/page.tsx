import { getAllClients } from "@/lib/clients";
import { getAllCaseStudies } from "@/lib/caseStudies";
import WorkWithUsHero from "@/components/work-with-us/WorkWithUsHero";
import {
  Statement,
  WhatWeMake,
  CaseStudies,
  Testimonials,
  HowWeWork,
  Engagement,
  StartProject,
} from "@/components/work-with-us/WorkWithUsSections";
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

  return (
    <main className="min-h-screen">
      <WorkWithUsHero />
      <Statement />
      <WhatWeMake caseStudies={cards} />
      <HowWeWork />
      <Engagement clients={getAllClients()} />
      <CaseStudies caseStudies={cards} />
      <Testimonials items={testimonials} />
      <Recognitions />
      <StartProject />
    </main>
  );
}
