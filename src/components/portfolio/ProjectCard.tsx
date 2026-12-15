"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import Image from "next/image";
import { usePageTransition } from "@/components/layout/PageTransition";
import type { Project } from "@/types";
import VideoModal from "./VideoModal";
import FeatureModal from "./FeatureModal";
import { getFeature } from "@/data/features";
import { useIsTouch } from "@/lib/device";

/* Slugs whose Vimeo thumbnails have baked-in letterbox / pillarbox bars.
   We apply an extra zoom so `object-cover` crops the black borders out. */
const CROP_BORDER_SLUGS = new Set([
  "lessons-from-jeju",        // b002 – black letterbox
  "torn-apart",               // t003 – dark framing
  "chasing-the-bono",         // t004 – black bars
  "flamenco-experience-granada", // f013 – dark bars
  "life-afloat",              // f015 – dark bars
]);

interface ProjectCardProps {
  project: Project;
  hasDeck?: boolean;
  /** Small tile: no title overlay, smaller play button, no rounded corners */
  compact?: boolean;
}

export default function ProjectCard({ project, hasDeck, compact = false }: ProjectCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  /* Phones can't hover, so the title and shade stay on */
  const touch = useIsTouch();
  const showInfo = isHovering || touch;
  const [preloaded, setPreloaded] = useState(false);
  const [iframeReady, setIframeReady] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const { navigate } = usePageTransition();

  const canPreview =
    !!project.videoId &&
    project.videoProvider === "vimeo" &&
    typeof window !== "undefined" &&
    window.matchMedia("(pointer: fine)").matches; // desktop only

  const previewUrl = canPreview
    ? `https://player.vimeo.com/video/${project.videoId}?${
        project.videoHash ? `h=${project.videoHash}&` : ""
      }background=1&autoplay=1&loop=1&muted=1&quality=auto`
    : "";

  /* ── Preload iframe when the card scrolls into view ── */
  useEffect(() => {
    if (!canPreview || !cardRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPreloaded(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" } // start loading 200px before visible
    );

    observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, [canPreview]);

  const handleMouseEnter = useCallback(() => {
    setIsHovering(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsHovering(false);
  }, []);

  const handleClick = useCallback(() => {
    if (hasDeck && !project.featurePage) {
      navigate(`/decks/${project.slug}`);
    } else {
      setIsModalOpen(true);
    }
  }, [hasDeck, project.slug, project.featurePage, navigate]);
  const feature = project.featurePage ? getFeature(project.slug) : undefined;

  /* Show video only when hovering AND iframe has finished loading */
  const showVideo = isHovering && iframeReady;
  const needsCrop = CROP_BORDER_SLUGS.has(project.slug);

  const cardContent = (
    <>
      {/* Thumbnail */}
      <Image
        src={project.thumbnailUrl}
        alt={project.title}
        fill
        className={`object-cover transition-all duration-500 ease-out ${
          needsCrop
            ? isHovering ? "scale-[1.2]" : "scale-110"
            : isHovering ? "scale-105" : "scale-100"
        } ${showVideo ? "opacity-0" : "opacity-100"}`}
        sizes="(max-width: 768px) 100vw, 33vw"
        unoptimized
      />

      {/* Vimeo hover preview – preloaded & hidden until hover */}
      {preloaded && (
        <div
          className={`absolute inset-0 transition-opacity duration-300 ease-out ${
            showVideo ? "opacity-100" : "opacity-0"
          }`}
        >
          <iframe
            src={previewUrl}
            className="absolute inset-0 w-full h-full pointer-events-none"
            style={{ border: "none" }}
            allow="autoplay; fullscreen"
            title={`${project.title} preview`}
            onLoad={() => setIframeReady(true)}
          />
        </div>
      )}

      {/* Hover overlay */}
      <div
        className={`absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent transition-opacity duration-300 ease-out ${
          showInfo ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Play / View icon */}
      <div
        className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ease-out ${
          isHovering ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className={`flex items-center justify-center rounded-full bg-brand-bg/90 backdrop-blur-sm ${compact ? "h-9 w-9" : "h-14 w-14"}`}>
          {hasDeck ? (
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-6 w-6 text-brand-green"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          ) : (
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-6 w-6 text-brand-green ml-0.5"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </div>
      </div>

      {/* Project info */}
      {!compact && (
        <div
          className={`absolute bottom-0 left-0 right-0 p-5 transition-all duration-300 ease-out ${
            showInfo ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
          }`}
        >
          {project.client && (
            <p className="text-xs uppercase tracking-[0.15em] text-brand-cream/70 mb-1">{project.client}</p>
          )}
          <h3 className="text-lg font-semibold text-brand-cream">{project.title}</h3>
          {project.director && <p className="text-xs text-brand-cream/60 mt-1">Dir. {project.director}</p>}
        </div>
      )}
    </>
  );

  return (
    <>
      <div
        ref={cardRef}
        data-project-card
        className={`group relative aspect-video overflow-hidden bg-brand-card cursor-pointer ${compact ? "rounded-sm" : "rounded-lg"}`}
        onClick={handleClick}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {cardContent}
      </div>

      {/* Big films open their whole story in the pop-up */}
      {feature && (
        <FeatureModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} project={project} feature={feature} />
      )}

      {/* Video Modal (only for non-deck projects) */}
      {!hasDeck && !feature && (
        <VideoModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          project={project}
        />
      )}
    </>
  );
}
