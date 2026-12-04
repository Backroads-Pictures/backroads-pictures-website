import { getAllProjects } from "@/lib/projects";
import { getAllClients } from "@/lib/clients";
import WorkWithUsHero from "@/components/work-with-us/WorkWithUsHero";
import {
  Statement,
  WhatWeMake,
  type CaseStudy,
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
  const all = getAllProjects();
  const bySlug = (slug: string) => all.find((p) => p.slug === slug);
  const filmsFor = (client: string) => all.filter((p) => p.client === client).length;

  // Case studies under "What we make" — one card per partner, in one row
  const caseStudies: CaseStudy[] = [
    {
      slug: "daughter-of-the-sea",
      client: "Patagonia",
      title: "Daughter of the Sea",
      summary:
        "A woman leaves corporate Seoul and returns to Mara Island to dive with the haenyeo, as her mother and grandmother did.",
      meta: "Documentary · 2023",
    },
    {
      slug: "passport-sessions-la",
      client: "Spotify & Delta",
      title: "The Passport Sessions",
      summary: "A Webby Award-winning music and travel series made with Spotify and Delta.",
      meta: `Series · ${filmsFor("Spotify & Delta")} films`,
    },
    {
      slug: "gifts-of-the-nile",
      client: "Rivers Are Life",
      title: "Rivers Are Life",
      summary: "Short films about the world's rivers and the people who live with them, from the Nile to Baltimore.",
      meta: `Series · ${filmsFor("Rivers Are Life")} films`,
    },
    {
      slug: "priceless-planet-colombia",
      client: "Conservation International & Mastercard",
      title: "Priceless Planet Coalition",
      summary: "Restoration stories for the Priceless Planet Coalition in Colombia, Mexico, Cambodia and the Philippines.",
      meta: `Series · ${filmsFor("Conservation International & Mastercard")} films`,
    },
  ].flatMap(({ slug, ...rest }) => {
    const project = bySlug(slug);
    return project ? [{ project, ...rest }] : [];
  });

  return (
    <main className="min-h-screen">
      <WorkWithUsHero />
      <Statement />
      <WhatWeMake caseStudies={caseStudies} />
      <HowWeWork />
      <Engagement clients={getAllClients()} />
      {/* Press & recognition (replaces the featured-work grid; the films are on /work) */}
      <Recognitions />
      <StartProject />
    </main>
  );
}
