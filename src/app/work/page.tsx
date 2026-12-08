import { getProjectsBySection } from "@/lib/projects";
import { getDeckSlugs } from "@/lib/decks";
import WorkPage from "@/components/portfolio/WorkPage";
import type { WorkSection } from "@/types";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Work: Documentaries, Series & Branded Films",
  description:
    "Documentaries, series and branded films by Backroads Pictures for partners including National Geographic, Patagonia, Spotify, Delta and Conservation International.",
  path: "/work",
});

const sections: WorkSection[] = ["featured", "branded", "tv-film", "originals"];

export default function Work() {
  const projectsBySection = Object.fromEntries(
    sections.map((s) => [s, getProjectsBySection(s)])
  ) as Record<WorkSection, ReturnType<typeof getProjectsBySection>>;

  const deckSlugs = getDeckSlugs();

  return (
    <main className="min-h-screen px-6 pt-12 pb-20 md:px-10">
      <div className="mx-auto max-w-[1600px]">
        <h1 className="sr-only">Work: documentaries, series and branded films by Backroads Pictures</h1>
        <WorkPage projectsBySection={projectsBySection} deckSlugs={deckSlugs} />
      </div>
    </main>
  );
}
