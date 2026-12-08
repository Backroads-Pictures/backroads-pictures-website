import { getFeaturedProjects } from "@/lib/projects";
import ProjectGrid from "@/components/portfolio/ProjectGrid";
import { pageMetadata } from "@/lib/seo";

export const metadata = {
  ...pageMetadata({
    title: "Featured Work",
    description:
      "Featured documentaries, series and branded films from Backroads Pictures, an award-winning independent studio.",
    path: "/work/featured",
  }),
  // Same films as the Featured tab on /work, so point search engines there
  alternates: { canonical: "/work" },
};

export default function FeaturedWorkPage() {
  const projects = getFeaturedProjects();

  return (
    <main className="min-h-screen px-6 py-12 md:px-10">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-brand-cream">
            Featured Work
          </h1>
          <p className="mt-4 text-lg text-brand-cream/60 max-w-xl">
            A selection of our recent projects across documentary, branded
            content, and commercial productions.
          </p>
        </div>

        <ProjectGrid projects={projects} />
      </div>
    </main>
  );
}
