import { getFeaturedProjects } from "@/lib/projects";
import ProjectGrid from "@/components/portfolio/ProjectGrid";

export const metadata = {
  title: "Work | Backroads Pictures",
  description:
    "Explore the featured work of Backroads Pictures — documentaries, branded content, and commercial productions.",
};

export default function FeaturedWorkPage() {
  const projects = getFeaturedProjects();

  return (
    <main className="min-h-screen px-6 py-12 md:px-10">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-brand-green">
            Featured Work
          </h1>
          <p className="mt-4 text-lg text-brand-text-muted max-w-xl">
            A selection of our recent projects across documentary, branded
            content, and commercial productions.
          </p>
        </div>

        <ProjectGrid projects={projects} />
      </div>
    </main>
  );
}
