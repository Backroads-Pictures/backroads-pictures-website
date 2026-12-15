import projectsData from "@/data/projects.json";
import type { Project, WorkSection } from "@/types";

export function getAllProjects(): Project[] {
  return (projectsData as Project[]).sort((a, b) => a.order - b.order);
}

export function getFeaturedProjects(): Project[] {
  return getAllProjects().filter((p) => p.featured);
}

export function getProjectsBySection(section: WorkSection): Project[] {
  const pos = (p: Project) => p.sectionOrder?.[section] ?? 1000 + p.order;
  return getAllProjects()
    .filter((p) => p.tags.includes(section))
    .sort((a, b) => pos(a) - pos(b));
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getAllProjects().find((p) => p.slug === slug);
}

export function getProjectsByDirector(directorSlug: string): Project[] {
  return getAllProjects().filter((p) => p.director === directorSlug);
}
