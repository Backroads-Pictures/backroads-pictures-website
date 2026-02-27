"use client";

import { useState, useRef, useCallback } from "react";
import Image from "next/image";
import type { Project } from "@/types";
import VideoModal from "./VideoModal";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  const hoverTimerRef = useRef<NodeJS.Timeout | null>(null);

  const getPreviewUrl = useCallback(() => {
    const base = `https://player.vimeo.com/video/${project.videoId}`;
    const hash = project.videoHash ? `h=${project.videoHash}&` : "";
    return `${base}?${hash}background=1&autoplay=1&loop=1&muted=1&quality=auto`;
  }, [project.videoId, project.videoHash]);

  const handleMouseEnter = useCallback(() => {
    // Small delay before loading the video to avoid loading on quick pass-throughs
    hoverTimerRef.current = setTimeout(() => {
      setShowVideo(true);
    }, 300);
    setIsHovering(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
    setIsHovering(false);
    setShowVideo(false);
  }, []);

  return (
    <>
      <div
        className="group relative aspect-video overflow-hidden rounded-lg bg-brand-card cursor-pointer"
        onClick={() => setIsModalOpen(true)}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {/* Thumbnail */}
        <Image
          src={project.thumbnailUrl}
          alt={project.title}
          fill
          className={`object-cover transition-all duration-700 ${
            isHovering ? "scale-105" : "scale-100"
          } ${showVideo ? "opacity-0" : "opacity-100"}`}
          sizes="(max-width: 768px) 100vw, 33vw"
          unoptimized
        />

        {/* Vimeo hover preview (desktop only) */}
        {showVideo && project.videoId && (
          <div className="absolute inset-0 transition-opacity duration-500 opacity-100">
            <iframe
              src={getPreviewUrl()}
              className="absolute inset-0 w-full h-full"
              style={{ border: "none" }}
              allow="autoplay; fullscreen"
              title={`${project.title} preview`}
            />
          </div>
        )}

        {/* Hover overlay */}
        <div
          className={`absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent transition-opacity duration-300 ${
            isHovering ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Play icon */}
        <div
          className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
            isHovering ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-bg/90 backdrop-blur-sm">
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-6 w-6 text-brand-green ml-0.5"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>

        {/* Project info */}
        <div
          className={`absolute bottom-0 left-0 right-0 p-5 transition-all duration-300 ${
            isHovering
              ? "translate-y-0 opacity-100"
              : "translate-y-2 opacity-0"
          }`}
        >
          {project.client && (
            <p className="text-xs uppercase tracking-[0.15em] text-brand-cream/70 mb-1">
              {project.client}
            </p>
          )}
          <h3 className="text-lg font-semibold text-brand-cream">
            {project.title}
          </h3>
          {project.director && (
            <p className="text-xs text-brand-cream/60 mt-1">
              Dir. {project.director}
            </p>
          )}
        </div>
      </div>

      {/* Video Modal */}
      <VideoModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        project={project}
      />
    </>
  );
}
