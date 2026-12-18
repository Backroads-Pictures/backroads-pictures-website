import { getDeckSlugs } from "@/lib/decks";
import { getProjectBySlug } from "@/lib/projects";

/*
 * The decks a client link can point to: the Capabilities deck plus every
 * project deck in src/data/decks.json. A new deck added there shows up in
 * the dashboard's "New link" list on its own.
 */

export type TrackedDeck = { id: string; title: string; path: string };

export function trackedDecks(): TrackedDeck[] {
  const projectDecks = getDeckSlugs().map((slug) => ({
    id: slug,
    title: getProjectBySlug(slug)?.title ?? slug,
    path: `/decks/${slug}`,
  }));
  return [{ id: "capabilities", title: "Capabilities", path: "/capabilities" }, ...projectDecks];
}

export function findDeck(id: string): TrackedDeck | undefined {
  return trackedDecks().find((d) => d.id === id);
}

export function deckTitle(id: string): string {
  return findDeck(id)?.title ?? id;
}
