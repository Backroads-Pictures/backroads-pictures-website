import { notFound } from "next/navigation";
import { getDeckBySlug, getDeckSlugs } from "@/lib/decks";
import { getProjectBySlug } from "@/lib/projects";
import DeckPage from "@/components/decks/DeckPage";
import { pageMetadata } from "@/lib/seo";

interface DeckRouteProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getDeckSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: DeckRouteProps) {
  const { slug } = await params;
  const deck = getDeckBySlug(slug);
  const project = getProjectBySlug(slug);

  if (!deck || !project) return { title: "Not Found" };

  return pageMetadata({
    title: project.title,
    description: deck.synopsis,
    path: `/decks/${slug}`,
    image: project.thumbnailUrl ? { url: project.thumbnailUrl, alt: project.title } : undefined,
  });
}

export default async function DeckRoute({ params }: DeckRouteProps) {
  const { slug } = await params;
  const deck = getDeckBySlug(slug);
  const project = getProjectBySlug(slug);

  if (!deck || !project) notFound();

  return <DeckPage deck={deck} project={project} />;
}
