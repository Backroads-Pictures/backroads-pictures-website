import { getProjectsBySection } from "@/lib/projects";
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

  return (
    <main className="min-h-screen px-6 pt-16 pb-20 md:px-10 lg:pt-24">
      <div className="mx-auto max-w-[1600px]">
        <WorkPage projectsBySection={projectsBySection} />
      </div>
    </main>
  );
}
