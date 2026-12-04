import { getAllClients } from "@/lib/clients";
import { getAllCaseStudies } from "@/lib/caseStudies";
import WorkWithUsHero from "@/components/work-with-us/WorkWithUsHero";
import {
  Statement,
  WhatWeMake,
  Testimonials,
  HowWeWork,
  Engagement,
  StartProject,
} from "@/components/work-with-us/WorkWithUsSections";
import Recognitions from "@/components/about/Recognitions";

export const metadata = {
  title: "Work With Us | Backroads Pictures",
  description:
    "Branded documentaries, documentaries and impact campaigns, from development to delivery. Start a project with Backroads Pictures.",
};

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
      <Testimonials items={testimonials} />
      <HowWeWork />
      <Engagement clients={getAllClients()} />
      {/* Press & recognition (replaces the featured-work grid; the films are on /work) */}
      <Recognitions />
      <StartProject />
    </main>
  );
}
