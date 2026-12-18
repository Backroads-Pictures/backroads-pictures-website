import { getAllClients } from "@/lib/clients";
import { getAllCaseStudies, getCaseStudyRows } from "@/lib/caseStudies";
import { HowWeWork } from "@/components/work-with-us/StudioIntro";
import WorkWithUsHero from "@/components/work-with-us/WorkWithUsHero";
import { CaseStudies, Testimonials } from "@/components/work-with-us/WorkWithUsSections";
import { LetsGo } from "@/components/work-with-us/LetsGo";
import CaseStudyBody from "@/components/case-studies/CaseStudyBody";
import ZoomParallax from "@/components/about/ZoomParallax";
import Capabilities from "@/components/about/Capabilities";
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
  const testimonials = studies
    .filter((s) => s.testimonial)
    .map((s) => ({
      slug: s.slug,
      excerpt: s.testimonial!.excerpt,
      name: s.testimonial!.name,
      role: s.testimonial!.role,
    }));

  return (
    <main className="min-h-svh">
      {/* The 2026 reel */}
      <WorkWithUsHero />

      {/* Behind the scenes — scroll pushes into the mountain shot */}
      <ZoomParallax
        closing={
          <p className="text-[clamp(1.75rem,7.5vw,6rem)] leading-[0.9] [word-spacing:-0.06em] uppercase text-brand-cream font-[family-name:var(--font-anzeigen)]">
            Explore. Connect. Protect.
          </p>
        }
      />

      {/* Everything we do, numbered, with the full deck one click away */}
      <Capabilities deckHref="/capabilities" />

      {/* In the field, in the edit — and the partners */}
      <HowWeWork clients={getAllClients()} />

      <CaseStudies
        rows={getCaseStudyRows()}
        panels={studies.map((cs) => (
          <CaseStudyBody key={cs.slug} cs={cs} inline />
        ))}
      />
      <Testimonials items={testimonials} />

      {/* Press and awards, with sources */}
      <Recognitions />

      <LetsGo />
    </main>
  );
}
