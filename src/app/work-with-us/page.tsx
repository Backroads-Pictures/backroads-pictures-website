import { getAllClients } from "@/lib/clients";
import { getAllCaseStudies, getCaseStudyRows } from "@/lib/caseStudies";
import { HowWeWork } from "@/components/work-with-us/StudioIntro";
import WorkWithUsHero from "@/components/work-with-us/WorkWithUsHero";
import { CaseStudies, OnLocation } from "@/components/work-with-us/WorkWithUsSections";
import { LetsGo } from "@/components/work-with-us/LetsGo";
import CaseStudyBody from "@/components/case-studies/CaseStudyBody";
import ZoomParallax from "@/components/about/ZoomParallax";
import Capabilities from "@/components/about/Capabilities";
import Recognitions from "@/components/about/Recognitions";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Branded Documentary & Film Production | Backroads Pictures",
  absoluteTitle: true,
  description:
    "Partner with Backroads Pictures for branded documentaries, original series, global film production, creative strategy and award-winning brand campaigns.",
  shareTitle: "Let’s Make Something Worth Watching | Backroads Pictures",
  shareDescription:
    "Discover our creative capabilities, international production experience and award-winning collaborations with brands, agencies and organizations worldwide.",
  path: "/work-with-us",
});

export default function WorkWithUsPage() {
  const studies = getAllCaseStudies();

  return (
    <main className="min-h-svh">
      {/* The 2026 reel */}
      <WorkWithUsHero />

      {/* Behind the scenes — scroll pushes into the mountain shot */}
      <ZoomParallax
        closing={
          <p className="text-[clamp(1.75rem,7.5vw,6rem)] leading-[0.9] [word-spacing:-0.06em] uppercase text-brand-cream font-[family-name:var(--font-anzeigen)]">
            Wherever the story takes us.
          </p>
        }
      />
      <OnLocation />

      {/* Everything we do, numbered, with the full deck one click away */}
      <Capabilities deckHref="/capabilities" />

      {/* From the first conversation to the release, and the partners */}
      <HowWeWork clients={getAllClients()} />

      <CaseStudies
        rows={getCaseStudyRows()}
        panels={studies.map((cs) => (
          <CaseStudyBody key={cs.slug} cs={cs} inline />
        ))}
      />

      {/* Four recognitions, with sources */}
      <Recognitions />

      <LetsGo />
    </main>
  );
}
