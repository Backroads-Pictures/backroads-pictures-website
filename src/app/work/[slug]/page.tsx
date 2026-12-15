import { notFound } from "next/navigation";
import { getAllProjects, getProjectBySlug } from "@/lib/projects";
import type { Metadata } from "next";
import ProjectDetail from "./ProjectDetail";
import FeatureFilmPage from "./FeatureFilmPage";
import { getFeature } from "@/data/features";
import JsonLd from "@/components/seo/JsonLd";
import { absoluteUrl, orgRef, pageMetadata } from "@/lib/seo";

interface Props {
  params: Promise<{ slug: string }>;
}

const isOriginal = (client: string) => /backroads/i.test(client);

/* "[One line on the story.] Produced by Backroads Pictures for [client]." (guide item 11) */
function projectDescription(title: string, client: string, description?: string) {
  const madeFor = isOriginal(client) || !client || client === title
    ? "A Backroads Pictures original."
    : `Produced by Backroads Pictures for ${client}.`;
  const lead = description?.match(/^.*?[.!?](\s|$)/)?.[0].trim() ?? description?.trim();
  return lead ? `${lead} ${madeFor}` : `${title}, a film by Backroads Pictures. ${madeFor}`;
}

export async function generateStaticParams() {
  const projects = getAllProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Not Found" };

  const showClient = project.client && project.client !== project.title && !isOriginal(project.client);
  return pageMetadata({
    title: showClient ? `${project.title} | ${project.client} | Backroads Pictures` : `${project.title} | Backroads Pictures`,
    absoluteTitle: true,
    description: projectDescription(project.title, project.client, project.description),
    path: `/work/${project.slug}`,
    type: "video.other",
    image: project.thumbnailUrl ? { url: project.thumbnailUrl, alt: project.title } : undefined,
  });
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  const embedUrl =
    project.videoProvider === "vimeo" && project.videoId
      ? `https://player.vimeo.com/video/${project.videoId}${project.videoHash ? `?h=${project.videoHash}` : ""}`
      : project.videoProvider === "youtube" && project.videoId
        ? `https://www.youtube.com/embed/${project.videoId}`
        : undefined;
  const director = project.director && project.director !== "Backroads Pictures" ? project.director : undefined;
  const feature = project.featurePage ? getFeature(project.slug) : undefined;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          "@id": `${absoluteUrl(`/work/${project.slug}`)}#work`,
          name: project.title,
          url: absoluteUrl(`/work/${project.slug}`),
          description: project.description || undefined,
          genre: project.category === "documentary" ? "Documentary" : undefined,
          dateCreated: project.year ? String(project.year) : undefined,
          image: project.thumbnailUrl
            ? project.thumbnailUrl.startsWith("/") ? absoluteUrl(project.thumbnailUrl) : project.thumbnailUrl
            : undefined,
          productionCompany: orgRef,
          creator: orgRef,
          ...(director ? { director: { "@type": "Person", name: director } } : {}),
          ...(embedUrl ? { associatedMedia: { "@type": "MediaObject", embedUrl } } : {}),
        }}
      />
      {feature ? <FeatureFilmPage project={project} feature={feature} /> : <ProjectDetail project={project} />}
    </>
  );
}
