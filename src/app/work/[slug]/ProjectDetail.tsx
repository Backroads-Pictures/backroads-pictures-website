"use client";

import Link from "next/link";
import type { Project } from "@/types";

interface ProjectDetailProps {
  project: Project;
}

export default function ProjectDetail({ project }: ProjectDetailProps) {
  const embedUrl =
    project.videoProvider === "youtube"
      ? `https://www.youtube.com/embed/${project.videoId}?rel=0&modestbranding=1`
      : project.videoHash
        ? `https://player.vimeo.com/video/${project.videoId}?h=${project.videoHash}&title=0&byline=0&portrait=0`
        : `https://player.vimeo.com/video/${project.videoId}?title=0&byline=0&portrait=0`;

  return (
    <main className="min-h-screen px-6 py-12 md:px-10">
      <div className="mx-auto max-w-[1200px]">
        {/* Back link */}
        <Link
          href="/work"
          className="inline-flex items-center gap-2 text-sm uppercase tracking-[0.15em] text-brand-text-muted hover:text-brand-green transition-colors duration-300 mb-8"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="h-4 w-4"
          >
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          Back to Work
        </Link>

        {/* Video embed */}
        <div className="relative aspect-video rounded-lg overflow-hidden shadow-lg mb-8">
          <iframe
            src={embedUrl}
            className="absolute inset-0 w-full h-full"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            title={project.title}
          />
        </div>

        {/* Project info */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-brand-green">
              {project.title}
            </h1>
            {project.client && (
              <p className="mt-2 text-lg text-brand-text-muted">
                {project.client}
              </p>
            )}
            {project.description && (
              <p className="mt-4 text-brand-text-muted max-w-2xl leading-relaxed">
                {project.description}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-2 text-sm text-brand-text-muted md:text-right shrink-0">
            <p>
              <span className="uppercase tracking-[0.1em] text-brand-sand">
                Year
              </span>{" "}
              {project.year}
            </p>
            <p>
              <span className="uppercase tracking-[0.1em] text-brand-sand">
                Category
              </span>{" "}
              {project.category}
            </p>
          </div>
        </div>

        {/* Credits */}
        {project.credits && project.credits.length > 0 && (
          <div className="mt-10 pt-8 border-t border-brand-green/10">
            <h3 className="text-sm uppercase tracking-[0.15em] text-brand-sand mb-4">
              Credits
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {project.credits.map((credit, idx) => (
                <div key={idx}>
                  <p className="text-xs uppercase tracking-[0.1em] text-brand-text-muted">
                    {credit.role}
                  </p>
                  <p className="text-brand-green font-medium">{credit.name}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
