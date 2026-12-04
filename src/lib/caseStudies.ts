import { caseStudies, getCaseStudy, type CaseStudyData } from "@/data/caseStudies";
import { getAllProjects } from "@/lib/projects";
import type { Project } from "@/types";

export interface ResolvedCaseStudy extends CaseStudyData {
  imageSrc: string;
  films: Project[];
}

function resolve(cs: CaseStudyData): ResolvedCaseStudy {
  const all = getAllProjects();
  const films: Project[] = cs.projectSlugs
    .map((slug) => all.find((p) => p.slug === slug))
    .filter((p): p is Project => Boolean(p));

  // Films not in projects.json yet: shape them like projects so ProjectCard can play them
  for (const [i, f] of (cs.extraFilms ?? []).entries()) {
    films.push({
      id: `${cs.slug}-extra-${i}`,
      slug: `${cs.slug}-${f.videoId}`,
      title: f.title,
      client: cs.partner,
      director: "",
      category: "documentary",
      section: "branded",
      tags: [],
      featured: false,
      thumbnailUrl: f.thumbnail,
      hoverVideoUrl: "",
      videoUrl: `https://player.vimeo.com/video/${f.videoId}`,
      videoProvider: "vimeo",
      videoId: f.videoId,
      videoHash: f.videoHash ?? "",
      year: 0,
      order: 0,
    });
  }

  const imageSrc =
    cs.image ?? all.find((p) => p.slug === cs.imageProject)?.thumbnailUrl ?? films[0]?.thumbnailUrl ?? "";
  return { ...cs, imageSrc, films };
}

export function getAllCaseStudies(): ResolvedCaseStudy[] {
  return caseStudies.map(resolve);
}

export function getResolvedCaseStudy(slug: string): ResolvedCaseStudy | undefined {
  const cs = getCaseStudy(slug);
  return cs ? resolve(cs) : undefined;
}
