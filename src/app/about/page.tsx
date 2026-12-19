import { getFounders, getTeamMembers } from "@/lib/team";
import AboutHero from "@/components/about/AboutHero";
import AboutIntro from "@/components/about/AboutIntro";
import Recognition from "@/components/about/Recognition";
import AboutApproach from "@/components/about/AboutApproach";
import GlobalProduction from "@/components/about/GlobalProduction";
import GlobeWrapper from "@/components/about/GlobeWrapper";
import Philosophy from "@/components/about/Philosophy";
import PeopleSlider from "@/components/about/PeopleSlider";
import AboutTeam from "@/components/about/AboutTeam";
import AboutStudio from "@/components/about/AboutStudio";
import FounderStory from "@/components/about/FounderStory";
import AboutClosing from "@/components/about/AboutClosing";
import { absoluteUrl, orgRef, pageMetadata } from "@/lib/seo";

/*
 * /about, in the order of Peter's About Page Copy brief (Dec 2026):
 *  01 Stay curious                 06 Our philosophy
 *  02 Who we are                   07 Faces from the Backroads
 *  03 Awards & festival recognition 08 The company we keep (+ Friends in the field)
 *  04 Documentary at heart         09 Born in Alaska (the founder's story, in brief)
 *  05 At home in unfamiliar places 10 Let's see where this takes us
 */

export const metadata = pageMetadata({
  title: "About Backroads Pictures | Documentary Film Studio",
  absoluteTitle: true,
  description:
    "Backroads Pictures is an independent creative documentary studio and global production company creating award-winning films, original series and branded entertainment.",
  path: "/about",
  shareTitle: "Backroads Pictures | Stay Curious",
  shareDescription:
    "Meet the filmmakers behind Backroads Pictures and discover the people, places and experiences that shape our work around the world.",
});

export default function AboutPage() {
  // Current leadership and team as the company's people; Kevin Hoban stays a
  // founder (in the site-wide Organization data), and independent
  // collaborators aren't listed as staff
  const staff = [...getFounders(), ...getTeamMembers()];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    url: absoluteUrl("/about"),
    name: "About Backroads Pictures",
    about: orgRef,
    mainEntity: {
      ...orgRef,
      employee: staff.map((m) => ({
        "@type": "Person",
        name: m.name,
        jobTitle: m.role,
        url: m.bio ? absoluteUrl(`/${m.id}`) : undefined,
        sameAs: m.linkedin ? [m.linkedin] : undefined,
      })),
    },
  };

  return (
    <main className="min-h-svh">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* 01 Stay curious. */}
      <AboutHero />

      {/* 02 Who we are */}
      <AboutIntro />

      {/* 03 Awards & festival recognition */}
      <Recognition />

      {/* 04 Our approach */}
      <AboutApproach />

      {/* 05 Global production: the copy, then the globe */}
      <GlobalProduction />
      <GlobeWrapper />

      {/* 06 Our philosophy */}
      <Philosophy />

      {/* 07 Faces from the Backroads */}
      <PeopleSlider />

      {/* 08 The company we keep, and friends in the field */}
      <AboutTeam />

      {/* 09 The founder's story: the glacier, then the story in brief */}
      <AboutStudio />
      <FounderStory />

      {/* 10 Let's see where this takes us. */}
      <AboutClosing />
    </main>
  );
}
