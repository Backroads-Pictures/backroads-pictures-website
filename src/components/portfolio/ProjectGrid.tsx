import type { Project } from "@/types";
import ProjectCard from "./ProjectCard";

interface ProjectGridProps {
  projects: Project[];
  deckSlugs?: string[];
}

export default function ProjectGrid({ projects, deckSlugs = [] }: ProjectGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          project={project}
          hasDeck={deckSlugs.includes(project.slug)}
        />
      ))}
    </div>
  );
}
