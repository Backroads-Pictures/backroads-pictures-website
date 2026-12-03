import { getProjectsBySection } from "@/lib/projects";
import { getDeckSlugs } from "@/lib/decks";
import WorkPage from "@/components/portfolio/WorkPage";
import type { WorkSection } from "@/types";

export const metadata = {
  title: "Work | Backroads Pictures",
  description:
    "Explore the work of Backroads Pictures — documentaries, branded content, TV/Film, and original productions.",
};

const sections: WorkSection[] = ["featured", "branded", "tv-film", "originals"];

export default function Work() {
  const projectsBySection = Object.fromEntries(
    sections.map((s) => [s, getProjectsBySection(s)])
  ) as Record<WorkSection, ReturnType<typeof getProjectsBySection>>;

  const deckSlugs = getDeckSlugs();

  return (
    <main className="min-h-screen px-6 pt-12 pb-20 md:px-10">
      <div className="mx-auto max-w-[1600px]">
        <WorkPage projectsBySection={projectsBySection} deckSlugs={deckSlugs} />
      </div>
    </main>
  );
}
