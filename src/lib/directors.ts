import directorsData from "@/data/directors.json";
import type { Director } from "@/types";

export function getAllDirectors(): Director[] {
  return directorsData as Director[];
}

export function getDirectorBySlug(slug: string): Director | undefined {
  return getAllDirectors().find((d) => d.slug === slug);
}
