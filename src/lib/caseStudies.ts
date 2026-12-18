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

/* Rows for the case-study index (Work With Us): its key numbers and its films */
export function getCaseStudyRows() {
  return getAllCaseStudies().map((cs) => ({
    slug: cs.slug,
    partner: cs.partner,
    title: cs.title,
    place: cs.where.place,
    detail: cs.where.detail,
    years: cs.years,
    focus: cs.focus,
    // The featured numbers, films last
    metrics: [
      ...cs.metrics.filter((m) => m.feature && m.label !== "Films"),
      ...cs.metrics.filter((m) => m.feature && m.label === "Films"),
    ].map((m) => ({ value: m.value, label: m.short ?? m.label })),
    // The films' own thumbnails, up to four; with no films on the site yet,
    // the hero picture and the deck's stills
    stills: (cs.films.length > 0
      ? cs.films.map((f) => f.thumbnailUrl)
      : [cs.imageSrc, ...(cs.frames ?? [])]
    ).filter(Boolean),
  }));
}
