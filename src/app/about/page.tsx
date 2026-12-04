import { getFounders, getTeamMembers } from "@/lib/team";
import AboutHero from "@/components/about/AboutHero";
import Laurels from "@/components/home/Laurels";
import ScrollLaurels from "@/components/about/ScrollLaurels";
import GlobeWrapper from "@/components/about/GlobeWrapper";
import Philosophy from "@/components/about/Philosophy";
import ZoomParallax from "@/components/about/ZoomParallax";
import Capabilities from "@/components/about/Capabilities";
import AboutStudio from "@/components/about/AboutStudio";
import TeamGrid from "@/components/about/TeamGrid";
import Recognitions from "@/components/about/Recognitions";
import AboutClosing from "@/components/about/AboutClosing";

export const metadata = {
  title: "About | Backroads Pictures",
  description:
    "Award-winning creative studio for branded documentary and impact storytelling, behind the Emmy-nominated Searching for Amani.",
};

export default function AboutPage() {
  const founders = getFounders();
  const team = getTeamMembers();
  const allMembers = [...founders, ...team];

  return (
    <main className="min-h-screen">
      {/* Hero — tagline + mission */}
      <AboutHero />

      {/* Award Laurels — slide up on scroll */}
      <ScrollLaurels>
        <Laurels />
      </ScrollLaurels>

      {/* Globe — scroll-driven 3D animation */}
      <GlobeWrapper />

      {/* Our Philosophy — scroll gradient text */}
      <Philosophy />

      {/* Behind the scenes — zoom parallax */}
      <ZoomParallax />

      {/* Capabilities — numbered 01–06 */}
      <Capabilities />

      {/* Our Story — origin */}
      <AboutStudio />

      {/* Team */}
      <section className="px-6 pb-24 md:px-10 lg:pb-32 bg-brand-bg">
        <div className="mx-auto max-w-[1600px]">
          <h2 className="text-[11px] uppercase tracking-[0.3em] text-brand-text-muted mb-14 font-[family-name:var(--font-anzeigen)]">
            The Team
          </h2>
          <TeamGrid members={allMembers} variant="row" />
        </div>
      </section>

      {/* Recognitions — press and awards, with sources */}
      <Recognitions />

      {/* Closing line + Work with us */}
      <AboutClosing />
    </main>
  );
}
