"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import type VimeoPlayer from "@vimeo/player";
import { emitFilm } from "@/lib/analytics/client";

/*
 * Site video player. Vimeo films play in Vimeo's own player with its
 * controls hidden, driven through the Vimeo Player SDK, under a custom
 * control bar: big round play button, floating pill with play, time,
 * scrubber, sound and fullscreen. Always black with flour controls.
 *
 * Touch devices keep Vimeo's native controls (most reliable for sound
 * and fullscreen on phones). YouTube films use YouTube's own player.
 */

export interface VideoPlayerProps {
  provider?: "vimeo" | "youtube";
  videoId: string;
  videoHash?: string;
  title: string;
  poster?: string;
  autoPlay?: boolean;
  /** Set from outside to pause the film (and false again to carry on) */
  paused?: boolean;
  className?: string;
}

const FLOUR = "#ebe4d9";
const HIDE_AFTER_MS = 2400;

function fmt(s: number) {
  if (!Number.isFinite(s) || s < 0) s = 0;
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2, "0")}`;
}

function vimeoSrc(id: string, hash: string | undefined, chromeless: boolean) {
  const p = new URLSearchParams({
    title: "0",
    byline: "0",
    portrait: "0",
    dnt: "1",
    playsinline: "1",
    color: FLOUR.slice(1),
  });
  if (hash) p.set("h", hash);
  if (chromeless) {
    p.set("controls", "0");
    p.set("keyboard", "0");
    p.set("pip", "0");
  }
  return `https://player.vimeo.com/video/${id}?${p.toString()}`;
}

/* ── Icons ─────────────────────────────────────────────── */

const PlayIcon = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
    <path d="M7 4.8v14.4c0 .8.9 1.3 1.6.9l11.3-7.2c.6-.4.6-1.3 0-1.7L8.6 3.9C7.9 3.5 7 4 7 4.8z" />
  </svg>
);
const PauseIcon = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
    <rect x="6" y="4.5" width="4" height="15" rx="1.2" />
    <rect x="14" y="4.5" width="4" height="15" rx="1.2" />
  </svg>
);
const ReplayIcon = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={className} aria-hidden>
    <path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5" />
  </svg>
);
const SoundIcon = ({ muted, className = "" }: { muted: boolean; className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
    <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4z" fill="currentColor" />
    {muted ? (
      <path d="M16 9.5l5 5M21 9.5l-5 5" />
    ) : (
      <>
        <path d="M15.5 9a4 4 0 0 1 0 6" />
        <path d="M18 6.5a7.5 7.5 0 0 1 0 11" />
      </>
    )}
  </svg>
);
const FullscreenIcon = ({ on, className = "" }: { on: boolean; className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
    {on ? (
      <path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" />
    ) : (
      <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
    )}
  </svg>
);

/* ── Slider (scrubber and volume) ─────────────────────── */

function Slider({
  value,
  buffered,
  onPreview,
  onCommit,
  label,
  valueText,
  tip,
  className = "",
}: {
  value: number;
  buffered?: number;
  onPreview?: (v: number) => void;
  onCommit: (v: number) => void;
  label: string;
  valueText: string;
  tip?: (v: number) => string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [drag, setDrag] = useState<number | null>(null);
  const [hover, setHover] = useState<number | null>(null);

  const at = (clientX: number) => {
    const r = ref.current!.getBoundingClientRect();
    return Math.min(1, Math.max(0, (clientX - r.left) / r.width));
  };
  const shown = drag ?? value;

  return (
    <div
      ref={ref}
      role="slider"
      tabIndex={0}
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(value * 100)}
      aria-valuetext={valueText}
      className={`group/slider relative flex h-10 cursor-pointer touch-none items-center outline-none ${className}`}
      onPointerDown={(e) => {
        e.stopPropagation();
        e.currentTarget.setPointerCapture(e.pointerId);
        const v = at(e.clientX);
        setDrag(v);
        onPreview?.(v);
      }}
      onPointerMove={(e) => {
        const v = at(e.clientX);
        setHover(v);
        if (drag !== null) {
          setDrag(v);
          onPreview?.(v);
        }
      }}
      onPointerUp={(e) => {
        if (drag === null) return;
        const v = at(e.clientX);
        setDrag(null);
        onCommit(v);
      }}
      onPointerLeave={() => setHover(null)}
      onClick={(e) => e.stopPropagation()}
      onKeyDown={(e) => {
        const step = e.shiftKey ? 0.1 : 0.02;
        if (e.key === "ArrowRight" || e.key === "ArrowUp") onCommit(Math.min(1, value + step));
        else if (e.key === "ArrowLeft" || e.key === "ArrowDown") onCommit(Math.max(0, value - step));
        else return;
        e.preventDefault();
        e.stopPropagation();
      }}
    >
      <span className="relative h-[3px] w-full overflow-hidden rounded-full bg-[#ebe4d9]/20 transition-[height] duration-200 group-hover/slider:h-[5px] group-focus-visible/slider:h-[5px]">
        {buffered !== undefined && (
          <span className="absolute inset-y-0 left-0 rounded-full bg-[#ebe4d9]/25" style={{ width: `${buffered * 100}%` }} />
        )}
        <span className="absolute inset-y-0 left-0 rounded-full bg-[#ebe4d9]" style={{ width: `${shown * 100}%` }} />
      </span>
      <span
        className={`pointer-events-none absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ebe4d9] shadow transition-transform duration-200 ${
          drag !== null ? "scale-100" : "scale-0 group-hover/slider:scale-100 group-focus-visible/slider:scale-100"
        }`}
        style={{ left: `${shown * 100}%` }}
      />
      {tip && (hover !== null || drag !== null) && (
        <span
          className="pointer-events-none absolute bottom-full mb-1.5 -translate-x-1/2 rounded-full bg-black/80 px-2 py-1 text-[11px] tabular-nums leading-none text-[#ebe4d9] font-[family-name:var(--font-mono)]"
          style={{ left: `${(drag ?? hover ?? 0) * 100}%` }}
        >
          {tip(drag ?? hover ?? 0)}
        </span>
      )}
    </div>
  );
}

/* ── Player ────────────────────────────────────────────── */

export default function VideoPlayer({
  provider = "vimeo",
  videoId,
  videoHash,
  title,
  poster,
  autoPlay = false,
  paused = false,
  className = "",
}: VideoPlayerProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const playerRef = useRef<VimeoPlayer | null>(null);
  /* Name the deck tracker and site analytics use for this film */
  const filmName = useRef(title || videoId);
  filmName.current = title || videoId;
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [touch, setTouch] = useState<boolean | null>(null);
  const [load, setLoad] = useState(autoPlay);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [ended, setEnded] = useState(false);
  const [waiting, setWaiting] = useState(autoPlay);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [buffered, setBuffered] = useState(0);
  const [scrub, setScrub] = useState<number | null>(null);
  const [volume, setVolume] = useState(1);
  const [muted, setMuted] = useState(false);
  const [needsSound, setNeedsSound] = useState(false);
  const [full, setFull] = useState(false);
  const [active, setActive] = useState(true);
  const wantPlay = useRef(autoPlay);
  /* Asked to play, but frames aren't moving yet: the still stays up, blurred */
  const [wantsPlay, setWantsPlay] = useState(autoPlay);
  /* Frames are moving: the blur pulls into focus on the film */
  const [rolling, setRolling] = useState(false);
  const rollingRef = useRef(false);
  /* The film never started (privacy settings, a blocked connection): say so
     and offer Vimeo instead of spinning forever */
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (rolling) setFailed(false);
    if (!wantsPlay || rolling) return;
    const t = setTimeout(() => !rollingRef.current && setFailed(true), 12000);
    return () => clearTimeout(t);
  }, [wantsPlay, rolling]);

  /* Phones and tablets keep Vimeo's own controls */
  useEffect(() => {
    setTouch(window.matchMedia("(pointer: coarse)").matches);
  }, []);
  const custom = provider === "vimeo" && touch === false;

  /* Load the Vimeo frame ahead of time once the player is near the screen */
  useEffect(() => {
    if (load || !custom) return;
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setLoad(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [load, custom]);

  const play = useCallback(async () => {
    const p = playerRef.current;
    wantPlay.current = true;
    setWantsPlay(true);
    if (!p) {
      setLoad(true);
      setWaiting(true);
      return;
    }
    try {
      await p.play();
    } catch {
      /* Browser blocked sound: start muted and offer to turn it on */
      try {
        await p.setMuted(true);
        setMuted(true);
        setNeedsSound(true);
        await p.play();
      } catch {
        wantPlay.current = false;
        setWantsPlay(false);
        setWaiting(false);
      }
    }
  }, []);

  /* Wire up the Vimeo SDK */
  useEffect(() => {
    if (!custom || !load || !iframeRef.current) return;
    let cancelled = false;
    let player: VimeoPlayer | null = null;

    import("@vimeo/player").then(({ default: Player }) => {
      if (cancelled || !iframeRef.current) return;
      player = new Player(iframeRef.current);
      playerRef.current = player;

      player.on("play", () => {
        setPlaying(true);
        setEnded(false);
        emitFilm({ film: filmName.current, action: "play" });
      });
      player.on("playing", () => setWaiting(false));
      player.on("pause", () => {
        setPlaying(false);
        emitFilm({ film: filmName.current, action: "pause" });
        if (!rollingRef.current) {
          wantPlay.current = false;
          setWantsPlay(false);
        }
      });
      player.on("ended", () => {
        setPlaying(false);
        setEnded(true);
        emitFilm({ film: filmName.current, action: "ended" });
        wantPlay.current = false;
        setWantsPlay(false);
        rollingRef.current = false;
        setRolling(false);
      });
      player.on("timeupdate", (d: { seconds: number; duration: number }) => {
        setTime(d.seconds);
        emitFilm({ film: filmName.current, action: "time", seconds: d.seconds, duration: d.duration });
        if (d.duration) setDuration(d.duration);
        /* First frames on screen: let them settle a beat, then focus */
        if (!rollingRef.current && wantPlay.current && d.seconds > 0.1) {
          rollingRef.current = true;
          setTimeout(() => setRolling(true), 120);
        }
      });
      player.on("progress", (d: { percent: number }) => setBuffered(d.percent));
      player.on("bufferstart", () => setWaiting(true));
      player.on("bufferend", () => setWaiting(false));
      player.on("volumechange", (d: { volume: number }) => setVolume(d.volume));
      player.on("error", () => {
        if (!rollingRef.current) setFailed(true);
      });

      player
        .ready()
        .then(async () => {
          if (cancelled || !player) return;
          setReady(true);
          setDuration(await player.getDuration());
          if (wantPlay.current) await play();
        })
        .catch(() => {
          setWaiting(false);
          setFailed(true);
        });
    });

    return () => {
      cancelled = true;
      player?.off("play");
      player?.destroy().catch(() => {});
      playerRef.current = null;
    };
  }, [custom, load, play]);

  /* Touch: Vimeo's own player runs the film; listen to it only to report
     plays and how far in they got (never steer it, never destroy it) */
  useEffect(() => {
    if (provider !== "vimeo" || touch !== true || !ready || !iframeRef.current) return;
    let cancelled = false;
    let player: VimeoPlayer | null = null;
    const film = () => filmName.current;
    import("@vimeo/player").then(({ default: Player }) => {
      if (cancelled || !iframeRef.current) return;
      player = new Player(iframeRef.current);
      player.on("play", () => emitFilm({ film: film(), action: "play" }));
      player.on("pause", () => emitFilm({ film: film(), action: "pause" }));
      player.on("ended", () => emitFilm({ film: film(), action: "ended" }));
      player.on("timeupdate", (d: { seconds: number; duration: number }) =>
        emitFilm({ film: film(), action: "time", seconds: d.seconds, duration: d.duration }),
      );
    });
    return () => {
      cancelled = true;
      player?.off("play");
      player?.off("pause");
      player?.off("ended");
      player?.off("timeupdate");
    };
  }, [provider, touch, ready]);

  /* Paused from outside (e.g. the page scrolled away): stop, and pick up
     where it left off when released. Touch devices drive Vimeo's own
     player through its postMessage API. */
  const pausedBefore = useRef(paused);
  useEffect(() => {
    if (pausedBefore.current === paused) return;
    pausedBefore.current = paused;
    if (custom) {
      if (paused) playerRef.current?.pause().catch(() => {});
      else play();
      return;
    }
    iframeRef.current?.contentWindow?.postMessage(
      JSON.stringify({ method: paused ? "pause" : "play" }),
      "https://player.vimeo.com",
    );
  }, [paused, custom, play]);

  /* Fullscreen state */
  useEffect(() => {
    const onChange = () => setFull(document.fullscreenElement === rootRef.current);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  /* Controls fade out while playing and the pointer is still */
  const wake = useCallback(() => {
    setActive(true);
    if (hideTimer.current) clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setActive(false), HIDE_AFTER_MS);
  }, []);
  useEffect(() => () => {
    if (hideTimer.current) clearTimeout(hideTimer.current);
  }, []);

  const pause = () => playerRef.current?.pause().catch(() => {});
  const toggle = () => {
    if (needsSound) return unmute();
    if (playing) pause();
    else play();
  };
  const seekTo = (v: number) => {
    const p = playerRef.current;
    if (!p || !duration) return;
    const t = Math.min(duration - 0.05, Math.max(0, v * duration));
    setTime(t);
    p.setCurrentTime(t).catch(() => {});
  };
  const unmute = () => {
    const p = playerRef.current;
    if (!p) return;
    setNeedsSound(false);
    setMuted(false);
    p.setMuted(false).catch(() => {});
    if (volume === 0) p.setVolume(1).catch(() => {});
  };
  const toggleMute = () => {
    const p = playerRef.current;
    if (!p) return;
    if (muted || volume === 0) return unmute();
    setMuted(true);
    p.setMuted(true).catch(() => {});
  };
  const setVol = (v: number) => {
    const p = playerRef.current;
    if (!p) return;
    setVolume(v);
    p.setVolume(v).catch(() => {});
    if (v > 0 && muted) {
      setMuted(false);
      setNeedsSound(false);
      p.setMuted(false).catch(() => {});
    }
  };
  const toggleFull = () => {
    const el = rootRef.current;
    if (!el) return;
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else if (el.requestFullscreen) el.requestFullscreen().catch(() => playerRef.current?.requestFullscreen());
    else playerRef.current?.requestFullscreen().catch(() => {});
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (!custom) return;
    const p = playerRef.current;
    switch (e.key) {
      case " ":
      case "k":
        toggle();
        break;
      case "ArrowRight":
        if (p) seekTo((time + 5) / (duration || 1));
        break;
      case "ArrowLeft":
        if (p) seekTo((time - 5) / (duration || 1));
        break;
      case "m":
        toggleMute();
        break;
      case "f":
        toggleFull();
        break;
      default:
        return;
    }
    e.preventDefault();
    wake();
  };

  /* ── Render ── */

  const frame = `relative isolate aspect-video w-full overflow-hidden rounded-xl bg-black text-[#ebe4d9] ${full ? "rounded-none" : ""} ${className}`;

  if (provider === "youtube") {
    return (
      <div className={frame}>
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0&modestbranding=1${autoPlay ? "&autoplay=1" : ""}`}
          title={title}
          allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      </div>
    );
  }

  /* Touch: Vimeo's native player in the same black frame, over a soft
     still so the frame isn't empty while Vimeo loads */
  if (!custom) {
    return (
      <div className={frame}>
        {poster && (
          <div
            className="pointer-events-none absolute inset-0"
            style={{ filter: "blur(18px) brightness(0.85)", transform: "scale(1.08)" }}
          >
            {/* Heavily blurred, so a small image is all it needs */}
            <Image src={poster} alt="" fill quality={50} sizes="256px" className="object-cover" />
          </div>
        )}
        {touch !== null && (
          <iframe
            ref={iframeRef}
            src={`${vimeoSrc(videoId, videoHash, false)}${autoPlay ? "&autoplay=1" : ""}`}
            title={title}
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            onLoad={() => setReady(true)}
            className={`absolute inset-0 h-full w-full border-0 transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}
          />
        )}
      </div>
    );
  }

  const progress = scrub ?? (duration ? time / duration : 0);
  const showBig = ended || (!wantsPlay && !rolling);
  const showBar = rolling && (!playing || active || scrub !== null);
  const veiled = wantsPlay && !rolling; // starting up: blurred still
  const buffering = rolling && playing && waiting; // stalled mid-film: blur the frame
  const soft = !rolling || buffering;
  const blurEase = "cubic-bezier(0.22,1,0.36,1)";
  const level = muted ? 0 : volume;

  return (
    <div
      ref={rootRef}
      tabIndex={0}
      role="region"
      aria-label={`Video player: ${title}`}
      className={`${frame} outline-none focus-visible:ring-2 focus-visible:ring-[#ebe4d9]/60 ${
        rolling && playing && !active ? "cursor-none" : ""
      }`}
      onPointerMove={wake}
      onPointerLeave={() => playing && setActive(false)}
      onFocus={wake}
      onKeyDown={onKey}
    >
      {load && (
        <iframe
          ref={iframeRef}
          src={vimeoSrc(videoId, videoHash, true)}
          title={title}
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          tabIndex={-1}
          className="pointer-events-none absolute inset-0 h-full w-full border-0"
          style={{
            filter: soft ? "blur(22px)" : "blur(0px)",
            transform: soft ? "scale(1.08)" : "scale(1)",
            transition: `filter 1.1s ${blurEase}, transform 1.4s ${blurEase}`,
          }}
        />
      )}

      {/* The still: sharp before play, blurred while the film loads, then it
          dissolves as the film pulls into focus underneath */}
      {poster && (
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            opacity: rolling && !ended ? 0 : 1,
            filter: veiled ? "blur(22px) brightness(0.8)" : "blur(0px) brightness(1)",
            transform: veiled ? "scale(1.08)" : "scale(1)",
            transition: `opacity 0.9s ${blurEase}, filter 0.8s ${blurEase}, transform 1.4s ${blurEase}`,
          }}
        >
          <Image src={poster} alt="" fill quality={80} sizes="(max-width: 1024px) 100vw, 80vw" className="object-cover" />
          <div className="absolute inset-0 bg-black/20" />
        </div>
      )}

      {/* Click surface: play, pause; double click for fullscreen */}
      <button
        type="button"
        tabIndex={-1}
        aria-hidden
        className="absolute inset-0 z-[1] h-full w-full cursor-pointer"
        onClick={toggle}
        onDoubleClick={toggleFull}
      />

      {/* Bottom shade behind the bar */}
      <div
        className={`pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-1/3 bg-gradient-to-t from-black/60 to-transparent transition-opacity duration-500 ${
          showBar ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Big play / replay */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          if (ended) seekTo(0);
          play();
        }}
        aria-label={ended ? "Play again" : "Play video"}
        className={`absolute left-1/2 top-1/2 z-[3] flex h-[72px] w-[72px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#ebe4d9] text-black shadow-[0_10px_40px_rgba(0,0,0,0.35)] transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-110 md:h-[84px] md:w-[84px] ${
          showBig ? "scale-100 opacity-100" : "pointer-events-none scale-75 opacity-0"
        }`}
      >
        {ended ? <ReplayIcon className="h-7 w-7" /> : <PlayIcon className="ml-1 h-7 w-7" />}
      </button>

      {/* Loading ring */}
      <div
        className={`pointer-events-none absolute left-1/2 top-1/2 z-[3] h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#ebe4d9]/25 border-t-[#ebe4d9] transition-opacity duration-300 motion-safe:animate-spin ${
          (veiled || buffering) && !failed ? "opacity-100 delay-300" : "opacity-0"
        }`}
      />

      {failed && !rolling && (
        <div className="absolute inset-0 z-[5] flex flex-col items-center justify-center gap-4 bg-black/40 px-6 text-center">
          <p className="text-sm text-[#ebe4d9] md:text-base">This film won&rsquo;t play here right now.</p>
          <a
            href={videoHash ? `https://vimeo.com/${videoId}/${videoHash}` : `https://vimeo.com/${videoId}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="tap-target rounded-full bg-[#ebe4d9] px-5 py-2.5 text-[11px] uppercase tracking-[0.14em] text-black font-[family-name:var(--font-mono)] transition-transform hover:scale-105"
          >
            Watch on Vimeo &#8599;
          </a>
        </div>
      )}

      {/* Sound was blocked: one tap to turn it on */}
      {needsSound && playing && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            unmute();
          }}
          className="absolute left-1/2 top-5 z-[4] flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#ebe4d9] px-4 py-2 text-[11px] uppercase tracking-[0.14em] text-black font-[family-name:var(--font-mono)]"
        >
          <SoundIcon muted className="h-4 w-4" />
          Turn sound on
        </button>
      )}

      {/* Control bar */}
      <div
        className={`absolute inset-x-3 bottom-3 z-[4] flex h-12 items-center gap-1 rounded-full bg-black/55 px-1.5 backdrop-blur-md transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:inset-x-4 md:bottom-4 md:h-[52px] ${
          showBar ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Pause" : "Play"}
          className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors duration-200 hover:bg-[#ebe4d9]/10"
        >
          <PlayIcon className={`absolute ml-0.5 h-[18px] w-[18px] transition-[opacity,transform] duration-300 ${playing ? "scale-50 opacity-0" : "scale-100 opacity-100"}`} />
          <PauseIcon className={`absolute h-[18px] w-[18px] transition-[opacity,transform] duration-300 ${playing ? "scale-100 opacity-100" : "scale-50 opacity-0"}`} />
        </button>

        <span className="shrink-0 px-2 text-[12px] tabular-nums leading-none font-[family-name:var(--font-mono)]">
          {fmt(scrub !== null ? scrub * duration : time)}
          <span className="opacity-50"> / {fmt(duration)}</span>
        </span>

        <Slider
          className="mx-2 min-w-0 flex-1"
          label="Seek"
          value={progress}
          buffered={buffered}
          valueText={`${fmt(time)} of ${fmt(duration)}`}
          tip={(v) => fmt(v * duration)}
          onPreview={(v) => setScrub(v)}
          onCommit={(v) => {
            setScrub(null);
            seekTo(v);
          }}
        />

        <button
          type="button"
          onClick={toggleMute}
          aria-label={level === 0 ? "Unmute" : "Mute"}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors duration-200 hover:bg-[#ebe4d9]/10"
        >
          <SoundIcon muted={level === 0} className="h-[18px] w-[18px]" />
        </button>
        <Slider
          className="mr-2 hidden w-16 shrink-0 sm:flex"
          label="Volume"
          value={level}
          valueText={`${Math.round(level * 100)}%`}
          onPreview={setVol}
          onCommit={setVol}
        />

        <button
          type="button"
          onClick={toggleFull}
          aria-label={full ? "Exit fullscreen" : "Fullscreen"}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors duration-200 hover:bg-[#ebe4d9]/10"
        >
          <FullscreenIcon on={full} className="h-[18px] w-[18px]" />
        </button>
      </div>

      {!ready && !poster && !load && <span className="sr-only">Loading</span>}
    </div>
  );
}
