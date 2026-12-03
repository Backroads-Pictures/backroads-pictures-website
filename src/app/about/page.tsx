import { getFounders, getTeamMembers } from "@/lib/team";
import AboutHero from "@/components/about/AboutHero";
import Laurels from "@/components/home/Laurels";
import ScrollLaurels from "@/components/about/ScrollLaurels";
import GlobeWrapper from "@/components/about/GlobeWrapper";
import ReelPlayer from "@/components/about/ReelPlayer";
import Philosophy from "@/components/about/Philosophy";
import WhatWeDo from "@/components/about/WhatWeDo";
import ZoomParallax from "@/components/about/ZoomParallax";
import AboutStudio from "@/components/about/AboutStudio";
import TeamGrid from "@/components/about/TeamGrid";

export const metadata = {
  title: "About | Backroads Pictures",
  description:
    "Backroads Pictures is an award-winning, global production studio giving voice to stories that connect, empower, and impact.",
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
        <Laurels variant="green" />
      </ScrollLaurels>

      {/* Globe — scroll-driven 3D animation */}
      <GlobeWrapper />

      {/* Company Reel */}
      <section className="px-6 py-24 md:px-10 lg:py-32 bg-brand-bg">
        <div className="mx-auto max-w-[1600px]">
          <h2 className="text-[11px] uppercase tracking-[0.3em] text-brand-text-muted mb-14 text-center font-[family-name:var(--font-anzeigen)]">
            Our Reel
          </h2>
          <div className="max-w-5xl mx-auto">
            <ReelPlayer />
          </div>
        </div>
      </section>

      {/* Our Philosophy — scroll gradient text */}
      <Philosophy />

      {/* What We Do (with mask effect) */}
      <WhatWeDo />

      {/* BTS Zoom Parallax */}
      <ZoomParallax />

      {/* About the Studio (with mask effect) */}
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
    </main>
  );
}
