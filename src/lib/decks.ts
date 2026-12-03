import decksData from "@/data/decks.json";
import type { Deck } from "@/types";

export function getAllDecks(): Deck[] {
  return decksData as Deck[];
}

export function getDeckBySlug(slug: string): Deck | undefined {
  return getAllDecks().find((d) => d.slug === slug);
}

export function getDeckSlugs(): string[] {
  return getAllDecks().map((d) => d.slug);
}
