import type { MetadataRoute } from "next";
import { getAllProjects } from "@/lib/projects";
import { getAllCaseStudies } from "@/lib/caseStudies";
import { getDeckSlugs } from "@/lib/decks";
import { absoluteUrl } from "@/lib/seo";
import { getFounders, getTeamMembers } from "@/lib/team";

/* /sitemap.xml — every public page, for Search Console and Bing (guide item 14). */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "monthly") => ({
    url: absoluteUrl(path),
    lastModified: now,
    changeFrequency,
    priority,
  });

  return [
    page("/", 1, "weekly"),
    page("/work", 0.9, "weekly"),
    page("/work-with-us", 0.9),
    page("/about", 0.8),
    page("/our-story", 0.6, "yearly"),
    ...[...getFounders(), ...getTeamMembers()].filter((m) => m.bio).map((m) => page(`/${m.id}`, 0.5, "yearly")),
    page("/directors", 0.7),
    page("/clients", 0.5),
    page("/case-studies", 0.8),
    ...getAllCaseStudies().map((cs) => page(`/case-studies/${cs.slug}`, 0.8)),
    ...getAllProjects().map((p) => page(`/work/${p.slug}`, 0.6, "yearly")),
    ...getDeckSlugs().map((slug) => page(`/decks/${slug}`, 0.4, "yearly")),
    // /capabilities is left out on purpose: it's a pitch deck kept out of search
  ];
}
