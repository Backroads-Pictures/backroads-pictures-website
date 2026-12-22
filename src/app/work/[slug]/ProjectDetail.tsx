"use client";

import Link from "next/link";
import type { Project } from "@/types";
import VideoPlayer from "@/components/video/VideoPlayer";

interface ProjectDetailProps {
  project: Project;
}

export default function ProjectDetail({ project }: ProjectDetailProps) {
  return (
    <main className="min-h-svh px-6 sec-y md:px-10">
      <div className="mx-auto max-w-[1200px]">
        {/* Back link */}
        <Link
          href="/work"
          className="tap-target inline-flex items-center gap-2 text-sm uppercase tracking-[0.15em] text-brand-cream/50 hover:text-brand-cream transition-colors duration-300 mb-8"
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
        <VideoPlayer
          provider={project.videoProvider === "youtube" ? "youtube" : "vimeo"}
          videoId={project.videoId ?? ""}
          videoHash={project.videoHash}
          title={project.title}
          poster={project.thumbnailUrl}
          className="mb-8 shadow-lg"
        />

        {/* Project info */}
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-brand-cream">
              {project.title}
            </h1>
            {project.client && (
              <p className="mt-2 text-lg text-brand-cream/60">
                {project.client}
              </p>
            )}
            {project.description && (
              <p className="mt-4 text-brand-cream/60 max-w-2xl leading-relaxed">
                {project.description}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-2 text-sm text-brand-cream/60 md:text-right shrink-0">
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
          <div className="stack-t stack-pt border-t border-brand-cream/10">
            <h3 className="text-sm uppercase tracking-[0.15em] text-brand-sand mb-4">
              Credits
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {project.credits.map((credit, idx) => (
                <div key={idx}>
                  <p className="text-xs uppercase tracking-[0.1em] text-brand-cream/50">
                    {credit.role}
                  </p>
                  <p className="text-brand-cream font-medium">{credit.name}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
