import { getFeaturedProjects } from "@/lib/projects";
import { getAllClients } from "@/lib/clients";
import WorkWithUsHero from "@/components/work-with-us/WorkWithUsHero";
import {
  Statement,
  WhatWeMake,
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
  const featured = getFeaturedProjects();
  const bySlug = (slug: string) => featured.find((p) => p.slug === slug);

  // "What we make" visuals: one wide still and three supporting stills
  const hero = bySlug("daughter-of-the-sea");
  const stills = ["passport-sessions-la", "yachapa", "supertasters-tea"]
    .map(bySlug)
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <main className="min-h-screen">
      <WorkWithUsHero />
      <Statement />
      <WhatWeMake hero={hero} stills={stills} />
      <HowWeWork />
      <Engagement clients={getAllClients()} />
      {/* Press & recognition (replaces the featured-work grid; the films are on /work) */}
      <Recognitions />
      <StartProject />
    </main>
  );
}
