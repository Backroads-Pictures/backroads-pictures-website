"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import type VimeoPlayer from "@vimeo/player";
import { vimeoThumbLoader } from "@/lib/imageLoaders";

/* The 2024 site reel, behind the home hero */
const DEFAULT_VIDEO_ID = "985870393";
/* Its Vimeo still, shown the moment the page opens while the player loads */
const DEFAULT_POSTER =
  "https://i.vimeocdn.com/video/1901415370-f4350821acbbe451c33aa472b94b567a1774a4c967e7db35452437ab835885f6-d_1280?region=us";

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
  poster = videoId === DEFAULT_VIDEO_ID ? DEFAULT_POSTER : undefined,
  hash,
  paused = false,
  pictureRatio = 16 / 9,
}: {
  videoId?: string;
  /** A still shown straight away, until the reel is actually playing */
  poster?: string;
  /** Private-link hash, for unlisted Vimeo videos */
  hash?: string;
  /** Hold the reel still (e.g. while the full player is open over it) */
  paused?: boolean;
  /** Shape of the picture inside the 16:9 file. A reel with bars baked in
      (e.g. 2.39:1) is enlarged until the picture itself covers the hero. */
  pictureRatio?: number;
} = {}) {
  const [src, setSrc] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const playerRef = useRef<VimeoPlayer | null>(null);
  const visibleRef = useRef(true);
  const pausedRef = useRef(paused);

  /* Quality is decided on the device (after mount) */
  useEffect(() => {
    const narrow = window.matchMedia("(max-width: 767px)").matches;
    setSrc(
      `https://player.vimeo.com/video/${videoId}?${hash ? `h=${hash}&` : ""}background=1&autoplay=1&loop=1&muted=1&dnt=1&quality=${
        narrow ? "720p" : "auto"
      }`
    );
  }, [videoId, hash]);

  /* Play only while the hero is on screen (and not held) */
  const sync = useCallback(() => {
    const player = playerRef.current;
    if (!player) return;
    (visibleRef.current && !pausedRef.current ? player.play() : player.pause()).catch(() => {});
  }, []);
  useEffect(() => {
    if (!src || !iframeRef.current || !wrapRef.current) return;
    let cancelled = false;
    const io = new IntersectionObserver(([e]) => {
      visibleRef.current = e.isIntersecting;
      sync();
    });
    io.observe(wrapRef.current);
    import("@vimeo/player").then(({ default: Player }) => {
      if (cancelled || !iframeRef.current) return;
      const player = new Player(iframeRef.current);
      playerRef.current = player;
      // Fade the reel in once frames are moving, so it never flashes black over the still
      player.on("playing", () => setIsLoaded(true));
      sync();
    });
    return () => {
      cancelled = true;
      io.disconnect();
      playerRef.current?.destroy().catch(() => {});
      playerRef.current = null;
    };
  }, [src, sync]);
  useEffect(() => {
    pausedRef.current = paused;
    sync();
  }, [paused, sync]);

  return (
    <div ref={wrapRef} className="absolute inset-0 z-0">
      {/* Fallback background color while video loads */}
      <div className="absolute inset-0 bg-brand-dark" />

      {/* The reel's still, so the hero has its picture at once */}
      {poster && (
        <Image
          src={poster}
          loader={vimeoThumbLoader}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      )}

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
            /* The picture always covers the container, whatever the screen's
               shape: wide enough for the screen's width and its height (as
               the picture's own shape), and 16:9 like the file itself */
            width: `max(100vw, ${(pictureRatio * 100).toFixed(2)}vh)`,
            height: `max(56.25vw, ${(pictureRatio * 56.25).toFixed(2)}vh)`,
            transform: "translate(-50%, -50%)",
          }}
          allow="autoplay; fullscreen"
          title="Backroads Pictures showreel"
          tabIndex={-1}
          aria-hidden
          // Without the player script, fall back to a short wait after the frame loads
          onLoad={() => window.setTimeout(() => setIsLoaded(true), 2500)}
        />
      )}
    </div>
  );
}
