import { getFounders, getTeamMembers } from "@/lib/team";
import AboutHero from "@/components/about/AboutHero";
import AboutIntro from "@/components/about/AboutIntro";
import Laurels from "@/components/home/Laurels";
import ScrollLaurels from "@/components/about/ScrollLaurels";
import GlobeWrapper from "@/components/about/GlobeWrapper";
import Philosophy from "@/components/about/Philosophy";
import PeopleSlider from "@/components/about/PeopleSlider";
import ZoomParallax from "@/components/about/ZoomParallax";
import Capabilities from "@/components/about/Capabilities";
import AboutStudio from "@/components/about/AboutStudio";
import TeamGrid from "@/components/about/TeamGrid";
import Recognitions from "@/components/about/Recognitions";
import AboutClosing from "@/components/about/AboutClosing";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Backroads Pictures | Independent Documentary Studio",
  absoluteTitle: true,
  description:
    "Founded in 2016 by Peter Goetz and Kevin Hoban, Backroads Pictures makes character-driven documentary and branded films with filmmakers worldwide.",
  path: "/about",
  image: { url: "/images/about-hero.jpg", width: 2048, height: 1366, alt: "Backroads Pictures filming on location" },
});

export default function AboutPage() {
  const founders = getFounders();
  const team = getTeamMembers();
  const allMembers = [...founders, ...team];

  return (
    <main className="min-h-svh">
      {/* Hero — tagline + mission */}
      <AboutHero />

      {/* Who we are — studio introduction */}
      <AboutIntro />

      {/* Award Laurels — slide up on scroll */}
      <ScrollLaurels>
        <Laurels />
      </ScrollLaurels>

      {/* Our Story — every country we've worked in, ending on Alaska */}
      <AboutStudio />

      {/* Globe — scroll-driven 3D animation */}
      <GlobeWrapper />

      {/* Our Philosophy — scroll gradient text */}
      <Philosophy />

      {/* The people — portraits in a looping scale slider */}
      <PeopleSlider />

      {/* Behind the scenes — zoom parallax */}
      <ZoomParallax />

      {/* Capabilities — numbered 01–06 */}
      <Capabilities />

      {/* Team */}
      <section className="px-6 pb-24 md:px-10 lg:pb-32 bg-brand-bg">
        <div className="mx-auto max-w-[1600px]">
          <h2 className="text-center text-[12px] uppercase tracking-[0.14em] text-brand-text-muted mb-10">Our team</h2>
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
