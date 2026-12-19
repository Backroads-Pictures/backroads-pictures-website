"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import Image from "next/image";
import { isVimeoThumb, vimeoThumbLoader } from "@/lib/imageLoaders";
import type VimeoPlayer from "@vimeo/player";
import { usePageTransition } from "@/components/layout/PageTransition";
import type { Project } from "@/types";
import VideoModal from "./VideoModal";
import FeatureModal from "./FeatureModal";
import { getFeature } from "@/data/features";
import { useIsTouch } from "@/lib/device";
import { requestPreviewSlot } from "@/lib/previewQueue";

interface ProjectCardProps {
  project: Project;
  hasDeck?: boolean;
  /** Small tile: no title overlay, smaller play button, no rounded corners */
  compact?: boolean;
  /** First cards on screen when the page opens: "priority" for the very first
      (usually the biggest thing on a phone screen), "eager" for the rest of the top row */
  load?: "priority" | "eager";
}

export default function ProjectCard({ project, hasDeck, compact = false, load }: ProjectCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  /* Phones can't hover, so the title and shade stay on */
  const touch = useIsTouch();
  const showInfo = isHovering || touch;
  const cardRef = useRef<HTMLDivElement>(null);
  const { navigate } = usePageTransition();

  /* ── Hover preview ──────────────────────────────────────
     Each card loads its Vimeo player when it nears the screen (taking turns
     with the other cards), plays just long enough to buffer its opening
     frames, then pauses. Hovering resumes from frames that are already
     there, so it starts at once, and only the hovered card ever plays. The
     thumbnail hands over only once frames are actually moving. */
  const [canPreview, setCanPreview] = useState(false);
  const [loadIframe, setLoadIframe] = useState(false);
  const [previewQuality, setPreviewQuality] = useState("540p");
  const [primed, setPrimed] = useState(false); // opening frames buffered
  const [moving, setMoving] = useState(false); // frames on screen after a hover
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const playerRef = useRef<VimeoPlayer | null>(null);
  const hoverRef = useRef(false);
  const slotRef = useRef<{ release: () => void; hurry: () => void } | null>(null);

  /* Desktop with a mouse only (decided after mount, so the server HTML matches) */
  useEffect(() => {
    setCanPreview(
      !!project.videoId && project.videoProvider === "vimeo" && window.matchMedia("(hover: hover) and (pointer: fine)").matches
    );
  }, [project.videoId, project.videoProvider]);

  const previewUrl = `https://player.vimeo.com/video/${project.videoId}?${
    project.videoHash ? `h=${project.videoHash}&` : ""
  }background=1&autoplay=1&loop=1&muted=1&autopause=0&dnt=1&quality=${previewQuality}`;

  /* Queue the player when the card comes near the screen */
  useEffect(() => {
    if (!canPreview || !cardRef.current) return;
    const card = cardRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        // Enough pixels for the card on this screen, no more: starts faster and never shifts mid-play
        const px = card.getBoundingClientRect().width * (window.devicePixelRatio || 1);
        setPreviewQuality(px > 1100 ? "720p" : px > 640 ? "540p" : "360p");
        slotRef.current = requestPreviewSlot(() => setLoadIframe(true));
        if (hoverRef.current) slotRef.current.hurry();
      },
      { rootMargin: "400px 0px" }
    );
    observer.observe(card);
    return () => {
      observer.disconnect();
      slotRef.current?.release();
    };
  }, [canPreview]);

  /* Wire the player: buffer, pause, then play only while hovered */
  useEffect(() => {
    if (!loadIframe || !iframeRef.current) return;
    let cancelled = false;
    let player: VimeoPlayer | null = null;

    import("@vimeo/player").then(({ default: Player }) => {
      if (cancelled || !iframeRef.current) return;
      player = new Player(iframeRef.current);
      playerRef.current = player;
      let buffered = false;
      /* Films often open on black or a slow fade: start the preview a little
         way in, where there's picture (15% in, never more than 45s) */
      let startAt = -1;
      player.on("loaded", () => {
        player
          ?.getDuration()
          .then((d) => {
            startAt = d > 8 ? Math.min(d * 0.15, 45) : 0;
            return startAt > 0 ? player?.setCurrentTime(startAt) : undefined;
          })
          .catch(() => {
            startAt = 0;
          });
      });

      player.on("timeupdate", (d: { seconds: number }) => {
        if (d.seconds <= 0 || startAt < 0 || d.seconds < startAt - 0.5) return;
        if (!buffered) {
          buffered = true;
          setPrimed(true);
          slotRef.current?.release();
          if (!hoverRef.current) player?.pause().catch(() => {});
        }
        if (hoverRef.current) setMoving(true);
      });
      player.on("pause", () => setMoving(false));
      player.on("error", () => slotRef.current?.release());
    });

    return () => {
      cancelled = true;
      player?.destroy().catch(() => {});
      playerRef.current = null;
    };
  }, [loadIframe]);

  const handleMouseEnter = useCallback(() => {
    setIsHovering(true);
    hoverRef.current = true;
    slotRef.current?.hurry(); // not loaded yet: this one goes first
    playerRef.current?.play().catch(() => {});
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsHovering(false);
    hoverRef.current = false;
    setMoving(false);
    playerRef.current?.pause().catch(() => {});
  }, []);

  const handleClick = useCallback(() => {
    if (hasDeck && !project.featurePage) {
      navigate(`/decks/${project.slug}`);
    } else {
      setIsModalOpen(true);
    }
  }, [hasDeck, project.slug, project.featurePage, navigate]);
  const feature = project.featurePage ? getFeature(project.slug) : undefined;

  /* A buffered preview is already sitting on a real frame (past any black
     opening), so it can take over the instant the card is hovered while
     playback picks up underneath. One still loading waits for moving frames. */
  const showVideo = isHovering && (primed || moving);

  /* Thumbnails with black bars baked in are zoomed just past them (measured
     per image in projects.json). The hover preview and the player keep the
     film's real framing. No zoom on hover: the preview and the info do the work. */
  const crop = project.thumbCrop ?? { scale: 1, x: 0, y: 0 };
  const thumbTransform = `translate(${crop.x}%, ${crop.y}%) scale(${crop.scale})`;

  const cardContent = (
    <>
      {/* Thumbnail */}
      <Image
        src={project.thumbnailUrl}
        alt={project.title}
        fill
        className={`object-cover transition-opacity duration-250 ease-out ${showVideo ? "opacity-0" : "opacity-100"}`}
        style={{ transform: thumbTransform }}
        sizes="(max-width: 768px) 100vw, 33vw"
        priority={load === "priority"}
        {...(load === "eager" ? { loading: "eager" as const } : {})}
        /* Vimeo stills come straight from Vimeo at the width needed; our own
           covers go through image optimisation (sized, modern formats) */
        {...(isVimeoThumb(project.thumbnailUrl) ? { loader: vimeoThumbLoader } : {})}
      />

      {/* Partner logo on the still, so branded work reads as the brand's at a glance */}
      {project.brandMark && (
        <div
          className={`pointer-events-none absolute flex items-center drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)] transition-opacity duration-250 ease-out ${
            project.brandMark.position === "top-center"
              ? `left-1/2 -translate-x-1/2 gap-x-[7%] ${compact ? "top-3 w-[38%]" : "top-4 w-[38%] max-w-64 md:top-6"}`
              : compact
                ? "left-2.5 top-2.5 w-[18%]"
                : "left-4 top-4 w-[17%] max-w-28 md:left-5 md:top-5"
          } ${showVideo ? "opacity-0" : "opacity-100"}`}
        >
          {project.brandMark.logos.map((logo) => (
            <Image
              key={logo.src}
              src={logo.src}
              alt={logo.alt}
              width={logo.width}
              height={logo.height}
              unoptimized
              // Each logo grows by its own width:height, so they all end up the same height
              style={{ flex: `${logo.width / logo.height} 1 0%` }}
              className="h-auto min-w-0"
            />
          ))}
        </div>
      )}

      {/* Vimeo hover preview – buffered and paused until hover */}
      {loadIframe && (
        <div
          className={`absolute inset-0 transition-opacity duration-250 ease-out ${
            showVideo ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden
        >
          <iframe
            ref={iframeRef}
            src={previewUrl}
            className="absolute inset-0 w-full h-full pointer-events-none"
            style={{ border: "none" }}
            allow="autoplay; fullscreen; picture-in-picture"
            tabIndex={-1}
            title={`${project.title} preview`}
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
        <div className={`flex items-center justify-center rounded-full bg-brand-bg/90 ${compact ? "h-9 w-9" : "h-14 w-14"}`}>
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
        data-preview={showVideo ? "playing" : primed ? "ready" : loadIframe ? "loading" : "idle"}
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
