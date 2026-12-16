"use client";

import { useEffect, useRef, useState } from "react";
import type VimeoPlayer from "@vimeo/player";

/* The 2024 site reel, behind the home hero */
const DEFAULT_VIDEO_ID = "985870393";

/*
 * A muted showreel playing behind a hero (the home page by default).
 *
 * On a phone the player is far wider than the screen (it's cropped to cover a
 * tall screen), so Vimeo's automatic quality would pick a stream sized for
 * that whole width, far more than a phone needs. Narrow screens get 720p.
 * The reel also pauses once the hero has scrolled away, so the phone isn't
 * decoding video nobody can see while the rest of the page scrolls.
 */
export default function HeroVideo({
  videoId = DEFAULT_VIDEO_ID,
  hash,
}: {
  videoId?: string;
  /** Private-link hash, for unlisted Vimeo videos */
  hash?: string;
} = {}) {
  const [src, setSrc] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  /* Quality is decided on the device (after mount) */
  useEffect(() => {
    const narrow = window.matchMedia("(max-width: 767px)").matches;
    setSrc(
      `https://player.vimeo.com/video/${videoId}?${hash ? `h=${hash}&` : ""}background=1&autoplay=1&loop=1&muted=1&dnt=1&quality=${
        narrow ? "720p" : "auto"
      }`
    );
  }, [videoId, hash]);

  /* Play only while the hero is on screen */
  useEffect(() => {
    if (!src || !iframeRef.current || !wrapRef.current) return;
    let player: VimeoPlayer | null = null;
    let visible = true;
    let cancelled = false;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (!player) return;
      (visible ? player.play() : player.pause()).catch(() => {});
    });
    io.observe(wrapRef.current);
    import("@vimeo/player").then(({ default: Player }) => {
      if (cancelled || !iframeRef.current) return;
      player = new Player(iframeRef.current);
      if (!visible) player.pause().catch(() => {});
    });
    return () => {
      cancelled = true;
      io.disconnect();
      player?.destroy().catch(() => {});
    };
  }, [src]);

  return (
    <div ref={wrapRef} className="absolute inset-0 z-0">
      {/* Fallback background color while video loads */}
      <div className="absolute inset-0 bg-brand-dark" />

      {/* Vimeo background video – object-fit:cover for iframes */}
      {src && (
        <iframe
          ref={iframeRef}
          src={src}
          className={`absolute top-1/2 left-1/2 transition-opacity duration-1000 ${
            isLoaded ? "opacity-100" : "opacity-0"
          }`}
          style={{
            border: "none",
            /* Always cover the container regardless of viewport aspect ratio */
            width: "max(177.78vh, 100vw)" /* 16/9 × 100vh = 177.78vh */,
            height: "max(100vh, 56.25vw)" /* 9/16 × 100vw = 56.25vw */,
            transform: "translate(-50%, -50%)",
          }}
          allow="autoplay; fullscreen"
          title="Backroads Pictures showreel"
          tabIndex={-1}
          aria-hidden
          onLoad={() => setIsLoaded(true)}
        />
      )}
    </div>
  );
}
