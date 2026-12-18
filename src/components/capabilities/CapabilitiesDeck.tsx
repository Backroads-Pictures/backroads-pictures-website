"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, useScroll, useTransform, type MotionValue } from "framer-motion";
import HorizontalStrip, { Slide } from "./HorizontalStrip";
import {
  TEAM,
  SERVICES,
  CLIENTS,
  FEATURED_WORK,
  FILM_TV,
  RECOGNITIONS,
  PORTFOLIO_IMAGES,
} from "@/data/capabilities";
import type { CaseStudy, ProjectVideo } from "@/data/capabilities";
import VideoPlayer from "@/components/video/VideoPlayer";
import { useIsTouch } from "@/lib/device";
import LetterSwap from "@/components/fancy/LetterSwap";

/* ------------------------------------------------------------------ */
/*  Animation helpers                                                  */
/* ------------------------------------------------------------------ */

const ease = [0.16, 1, 0.3, 1] as [number, number, number, number];

/* ------------------------------------------------------------------ */
/*  Nav links                                                          */
/* ------------------------------------------------------------------ */

const NAV_LINKS = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Clients", href: "/clients" },
  { label: "Directors", href: "/directors" },
  { label: "Work With Us", href: "/work-with-us" },
];

const menuContainerVariants = {
  closed: {
    opacity: 0,
    transition: { staggerChildren: 0.03, staggerDirection: -1 as const, when: "afterChildren" as const },
  },
  open: {
    opacity: 1,
    transition: { staggerChildren: 0.05, delayChildren: 0.05 },
  },
};

const menuItemVariants = {
  closed: { opacity: 0, y: -8 },
  open: { opacity: 1, y: 0 },
};

/* ------------------------------------------------------------------ */
/*  Deck navigation bar                                                */
/* ------------------------------------------------------------------ */

function DeckNav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMenuOpen]);

  return (
    <>
      <nav
        role="navigation"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-brand-deck-bg/80 backdrop-blur-md shadow-lg shadow-black/10"
            : "bg-transparent"
        }`}
      >
        <div className="relative mx-auto flex h-20 max-w-[1600px] items-center justify-center px-safe">
          <Link href="/" className="relative z-50">
            <Image
              src="/images/logo-cream.png"
              alt="Backroads Pictures"
              width={200}
              height={166}
              priority
              sizes="68px"
              className="h-14 w-auto transition-opacity duration-300 hover:opacity-80"
            />
          </Link>
          <div ref={menuRef} className="absolute left-6 md:left-10 z-50">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="tap-target flex items-center gap-2"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            >
              <span className="text-sm uppercase tracking-[0.15em] font-medium transition-colors duration-500 font-[family-name:var(--font-anzeigen)] text-brand-cream hover:text-brand-cream/80">
                {isMenuOpen ? "Close" : "Menu"}
              </span>
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/30 z-30"
            onClick={() => setIsMenuOpen(false)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial="closed"
            animate="open"
            exit="closed"
            variants={menuContainerVariants}
            className="fixed top-20 left-6 md:left-10 z-40"
          >
            <nav className="flex flex-col items-start gap-0.5">
              {NAV_LINKS.map((link) => (
                <motion.div key={link.href} variants={menuItemVariants}>
                  <Link
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="block text-sm uppercase tracking-[0.15em] font-medium py-2.5 md:py-1.5 transition-all duration-200 ease-out hover:translate-x-1 font-[family-name:var(--font-anzeigen)] text-brand-cream hover:text-brand-cream/80"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  Section label component                                            */
/* ------------------------------------------------------------------ */

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[11px] uppercase tracking-[0.3em] text-brand-sand/70 mb-8 font-[family-name:var(--font-anzeigen)]">
      {children}
    </p>
  );
}

/* ------------------------------------------------------------------ */
/*  Laurel images                                                      */
/* ------------------------------------------------------------------ */

const LAURELS = [
  { src: "/images/capabilities/laurels/tribeca-2024.png", alt: "Tribeca Festival 2024 — Albert Maysles Award" },
  { src: "/images/capabilities/laurels/jackson-wild-2023.png", alt: "Jackson Wild Awards 2023" },
  { src: "/images/capabilities/laurels/raindance-2024.png", alt: "Raindance Film Festival 2024 — Best Documentary Feature" },
  { src: "/images/capabilities/laurels/webby-2025.png", alt: "Webby Award Winner 2025" },
  { src: "/images/capabilities/laurels/mountainfilm-2024.png", alt: "Mountainfilm 2024 Official Selection" },
  { src: "/images/capabilities/laurels/mountainfilm-2023.png", alt: "Mountainfilm 2023 Official Selection" },
  { src: "/images/capabilities/laurels/jackson-wild-finalist-2024.png", alt: "Jackson Wild Finalist 2024" },
  { src: "/images/capabilities/laurels/5point-2024.png", alt: "5 Point Adventure Film Festival 2024 — Hayden Kennedy Award" },
  { src: "/images/capabilities/laurels/kendal-2024.png", alt: "Kendal Mountain Festival 2024 — Best Environment Film" },
  { src: "/images/capabilities/laurels/climate-film-fest-2024.png", alt: "Climate Film Fest 2024 Award Winner" },
  { src: "/images/capabilities/laurels/uninterrupted-2024.png", alt: "Uninterrupted Film Festival 2024 Official Selection" },
];

/* ------------------------------------------------------------------ */
/*  Video modal                                                        */
/* ------------------------------------------------------------------ */

function VideoModal({
  videoId,
  videoHash,
  title,
  poster,
  onClose,
}: {
  videoId: string;
  videoHash?: string;
  title?: string;
  poster?: string;
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.3, ease }}
        className="relative w-[92vw] max-w-6xl"
        onClick={(e) => e.stopPropagation()}
      >
        <VideoPlayer videoId={videoId} videoHash={videoHash} title={title ?? "Backroads Pictures film"} poster={poster} autoPlay />
      </motion.div>
      <button
        onClick={onClose}
        className="absolute top-6 right-6 text-white/60 hover:text-white transition-colors"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-8 w-8">
          <path d="M18 6L6 18M6 6l12 12" />
        </svg>
      </button>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Play button overlay (reused across sections)                       */
/* ------------------------------------------------------------------ */

function PlayOverlay({ size = "lg" }: { size?: "sm" | "lg" }) {
  const dim = size === "lg" ? "w-14 h-14" : "w-10 h-10";
  const icon = size === "lg" ? "h-6 w-6" : "h-4 w-4";
  return (
    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 [@media(hover:none)]:opacity-100 transition-opacity duration-300">
      <div className={`${dim} rounded-full bg-white/25 md:bg-white/20 md:backdrop-blur-sm flex items-center justify-center border border-white/30`}>
        <svg viewBox="0 0 24 24" fill="white" className={`${icon} ml-0.5`}>
          <path d="M8 5v14l11-7z" />
        </svg>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Client horizontal zone — framegrabs → detail (videos + text)       */
/* ------------------------------------------------------------------ */

function ClientHorizontalZone({
  study,
  category,
  onPlay,
}: {
  study: CaseStudy;
  category: string;
  onPlay: (v: { videoId: string; videoHash?: string; title?: string }) => void;
}) {
  const frames = study.frames ?? [];
  const videos = study.videos ?? [];

  const filmName = (video: ProjectVideo) => `${study.client} · ${video.title}`;
  const handleVideoPlay = (video: ProjectVideo) => {
    if (video.videoId) onPlay({ videoId: video.videoId, videoHash: video.videoHash, title: filmName(video) });
  };

  return (
    <HorizontalStrip slideCount={2} track={`client-${study.slug}`} label={study.client}>
      {/* Slide 1 — Framegrab contact sheet */}
      <Slide className="flex flex-col items-center justify-center px-6 py-24 md:py-0 md:px-8 lg:px-12">
        <div className="w-full max-w-[1400px]">
          {/* The client's name sits above its frames, clear of them */}
          <h2 className="relative mb-5 md:mb-6 z-10 text-4xl md:text-5xl lg:text-6xl font-bold text-brand-cream font-[family-name:var(--font-anzeigen)] uppercase tracking-tight">
            {study.client}
          </h2>
          <div className="grid grid-cols-4 gap-1 md:grid-cols-5 md:grid-rows-4 md:gap-1.5">
            {frames.slice(0, 20).map((frame) => (
              <div
                key={frame.src}
                className="relative aspect-video overflow-hidden rounded-sm"
              >
                <Image
                  src={frame.src}
                  alt={frame.label || study.client}
                  fill
                  className="object-cover"
                  sizes="40vw"
                />
              </div>
            ))}
          </div>
        </div>
      </Slide>

      {/* Slide 2 — Videos + description side by side */}
      <Slide className="flex items-center px-6 py-20 md:py-0 md:px-10 lg:px-16">
        <div className="flex flex-col md:flex-row md:items-center gap-8 md:gap-10 lg:gap-14 w-full max-w-[1400px] mx-auto">
          <div className="w-full md:flex-[1.2]">
            <div
              className={`grid gap-3 ${
                videos.length <= 2 ? "grid-cols-1" : "grid-cols-2"
              }`}
            >
              {videos.map((video) => (
                <VideoCard
                  key={video.title}
                  video={video}
                  filmName={filmName(video)}
                  onPlay={handleVideoPlay}
                />
              ))}
            </div>
          </div>
          <div className="order-first md:order-none md:flex-1 flex flex-col justify-center">
            <SectionLabel>Featured Work &mdash; {category}</SectionLabel>
            <p className="text-[11px] uppercase tracking-[0.2em] text-brand-sand/60 mb-2 font-[family-name:var(--font-anzeigen)]">
              {study.client}
            </p>
            <h3 className="text-2xl md:text-3xl font-bold text-brand-cream mb-6 font-[family-name:var(--font-anzeigen)]">
              {study.title}
            </h3>
            <p className="text-sm md:text-base leading-relaxed text-brand-cream/60">
              {study.description}
            </p>
          </div>
        </div>
      </Slide>
    </HorizontalStrip>
  );
}

/* ------------------------------------------------------------------ */
/*  Video card with hover-to-play Vimeo preview                        */
/* ------------------------------------------------------------------ */

function VideoCard({
  video,
  filmName,
  onPlay,
}: {
  video: ProjectVideo;
  /** How the deck tracker names this film (e.g. "Patagonia · Jalpi") */
  filmName: string;
  onPlay: (v: ProjectVideo) => void;
}) {
  const [hovered, setHovered] = useState(false);
  const [preloaded, setPreloaded] = useState(false);
  const [iframeReady, setIframeReady] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const hasVideo = !!video.videoId;

  const canPreview =
    hasVideo &&
    typeof window !== "undefined" &&
    window.matchMedia("(pointer: fine)").matches;

  const previewUrl = canPreview
    ? `https://player.vimeo.com/video/${video.videoId}?${
        video.videoHash ? `h=${video.videoHash}&` : ""
      }background=1&autoplay=1&loop=1&muted=1&quality=auto`
    : "";

  /* Preload iframe when card scrolls into view */
  useEffect(() => {
    if (!canPreview || !cardRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPreloaded(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, [canPreview]);

  const showVideo = hovered && iframeReady;
  /* Phones can't hover: keep the play button and title showing */
  const touch = useIsTouch();
  const chrome = hovered || touch;

  return (
    <div
      ref={cardRef}
      className={`relative aspect-video rounded-lg overflow-hidden ${
        hasVideo ? "cursor-pointer" : ""
      }`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => hasVideo && onPlay(video)}
      data-track-film={hasVideo ? filmName : undefined}
    >
      {/* Thumbnail */}
      <Image
        src={video.thumbnail}
        alt={video.title}
        fill
        className={`object-cover transition-all duration-500 ease-out ${
          hovered ? "scale-105" : "scale-100"
        } ${showVideo ? "opacity-0" : "opacity-100"}`}
        sizes="(max-width: 768px) 90vw, 30vw"
      />

      {/* Vimeo hover preview — preloaded & hidden until ready */}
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
            title={`${video.title} preview`}
            onLoad={() => setIframeReady(true)}
          />
        </div>
      )}

      {/* Hover overlay */}
      <div
        className={`absolute inset-0 z-10 bg-gradient-to-t from-black/70 via-black/20 to-transparent transition-opacity duration-300 ease-out ${
          chrome ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Play icon overlay */}
      {hasVideo && (
        <div
          className={`absolute inset-0 z-20 flex items-center justify-center transition-opacity duration-300 ${
            chrome ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="w-12 h-12 rounded-full bg-brand-bg/90 flex items-center justify-center">
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-5 w-5 ml-0.5 text-brand-green"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
      )}

      {/* Title label */}
      <div
        className={`absolute bottom-0 left-0 right-0 z-20 px-4 pb-3 pt-8 transition-all duration-300 ease-out ${
          chrome ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
        }`}
      >
        <p className="text-sm font-semibold text-brand-cream font-[family-name:var(--font-anzeigen)]">
          {video.title}
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Zoom-parallax gallery (BTS images, same as about page)             */
/* ------------------------------------------------------------------ */

const GALLERY_PICS: { src: string; scaleValue: number; style: React.CSSProperties }[] = [
  // Center — CTA background (zooms to fill screen)
  { src: "/images/capabilities/cta-bg-hd.jpg", scaleValue: 4, style: { width: "25vw", height: "25vh" } },
  // Inner ring (scale 5)
  { src: "/images/bts-hd/bts-9.jpg", scaleValue: 5, style: { top: "-30vh", left: "5vw", width: "22vw", height: "16vh" } },
  { src: "/images/bts-hd/bts-7.jpg", scaleValue: 5, style: { top: "-12vh", left: "-25vw", width: "14vw", height: "28vh" } },
  { src: "/images/bts-hd/bts-4.jpg", scaleValue: 5, style: { top: "2vh", left: "25vw", width: "18vw", height: "14vh" } },
  { src: "/images/bts-hd/bts-17.jpg", scaleValue: 5, style: { top: "25vh", left: "3vw", width: "18vw", height: "14vh" } },
  { src: "/images/bts-hd/bts-3.jpg", scaleValue: 5, style: { top: "8vh", left: "-28vw", width: "18vw", height: "14vh" } },
  { src: "/images/bts-hd/bts-15.jpg", scaleValue: 5, style: { top: "22vh", left: "22vw", width: "16vw", height: "12vh" } },
  // Middle ring (scale 7)
  { src: "/images/bts-hd/bts-5.jpg", scaleValue: 7, style: { top: "-32vh", left: "-18vw", width: "16vw", height: "12vh" } },
  { src: "/images/bts-hd/bts-10.jpg", scaleValue: 7, style: { top: "-25vh", left: "25vw", width: "12vw", height: "22vh" } },
  { src: "/images/bts-hd/bts-12.jpg", scaleValue: 7, style: { top: "10vh", left: "30vw", width: "16vw", height: "12vh" } },
  { src: "/images/bts-hd/bts-13.jpg", scaleValue: 7, style: { top: "30vh", left: "-5vw", width: "16vw", height: "12vh" } },
  { src: "/images/bts-hd/bts-11.jpg", scaleValue: 7, style: { top: "-5vh", left: "-32vw", width: "13vw", height: "18vh" } },
  { src: "/images/bts-hd/bts-6.jpg", scaleValue: 7, style: { top: "28vh", left: "-22vw", width: "18vw", height: "14vh" } },
  // Outer ring (scale 10)
  { src: "/images/bts-hd/bts-8.jpg", scaleValue: 10, style: { top: "-33vh", left: "-30vw", width: "10vw", height: "18vh" } },
  { src: "/images/bts-hd/bts-1.jpg", scaleValue: 10, style: { top: "-35vh", left: "20vw", width: "14vw", height: "10vh" } },
  { src: "/images/bts-hd/bts-14.jpg", scaleValue: 10, style: { top: "30vh", left: "28vw", width: "12vw", height: "16vh" } },
  { src: "/images/bts-hd/bts-18.jpg", scaleValue: 10, style: { top: "32vh", left: "-28vw", width: "14vw", height: "10vh" } },
  { src: "/images/bts-hd/bts-16.jpg", scaleValue: 10, style: { top: "15vh", left: "-35vw", width: "10vw", height: "14vh" } },
  { src: "/images/bts-hd/bts-2.jpg", scaleValue: 10, style: { top: "-15vh", left: "35vw", width: "14vw", height: "10vh" } },
];

function DeckZoomGallery() {
  const container = useRef<HTMLDivElement>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });

  const scale4 = useTransform(scrollYProgress, [0, 1], [1, 4]);
  const scale5 = useTransform(scrollYProgress, [0, 1], [1, 5]);
  const scale7 = useTransform(scrollYProgress, [0, 1], [1, 7]);
  const scale10 = useTransform(scrollYProgress, [0, 1], [1, 10]);

  const scaleMap: Record<number, MotionValue<number>> = {
    4: scale4,
    5: scale5,
    7: scale7,
    10: scale10,
  };

  /* CTA text + overlay fade in as center image fills screen */
  const ctaOverlayOpacity = useTransform(scrollYProgress, [0.7, 0.9], [0, 0.6]);
  const ctaTextOpacity = useTransform(scrollYProgress, [0.75, 0.95], [0, 1]);
  const ctaTextY = useTransform(scrollYProgress, [0.75, 0.95], [40, 0]);
  return (
    <section ref={container} data-track-section="gallery" data-track-label="Gallery & Closing" className="relative h-[400vh]">
      <div className="sticky top-0 h-svh overflow-hidden bg-brand-deck-bg flex items-center justify-center">
        {/* Gallery images. Each picture is its own small layer (not a
            full-screen one), zoomed about the centre of the screen, so a phone
            isn't holding 19 screen-sized layers in memory while it scrolls. */}
        {GALLERY_PICS.map((pic, index) => {
          const { top = "0px", left = "0px", width, height } = pic.style;
          return (
            <motion.div
              key={index}
              style={{
                scale: scaleMap[pic.scaleValue],
                zIndex: hoveredIndex === index ? 50 : index,
                willChange: "transform",
                position: "absolute",
                width,
                height,
                left: `calc(50% - ${width} / 2 + ${left})`,
                top: `calc(50% - ${height} / 2 + ${top})`,
                transformOrigin: `calc(${width} / 2 - ${left}) calc(${height} / 2 - ${top})`,
              }}
            >
              <div
                className="relative h-full w-full overflow-hidden rounded-md transition-transform duration-300 ease-out cursor-pointer"
                style={{
                  backfaceVisibility: "hidden",
                  outline: "1px solid transparent",
                  transform: hoveredIndex === index ? "scale(1.15)" : "scale(1)",
                  boxShadow: hoveredIndex === index ? "0 8px 30px rgba(0,0,0,0.25)" : "none",
                }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <Image
                  src={pic.src}
                  fill
                  alt="Behind the scenes"
                  className="object-cover scale-[1.02]"
                  sizes={index === 0 ? "100vw" : pic.src.includes("cta-bg") ? "(max-width: 767px) 200vw, 100vw" : "25vw"}
                  quality={index === 0 || pic.src.includes("cta-bg") ? 80 : undefined}
                />
              </div>
            </motion.div>
          );
        })}

        {/* CTA overlay + text — fades in as center image fills screen */}
        <motion.div
          style={{ opacity: ctaOverlayOpacity }}
          className="absolute inset-0 bg-brand-deck-bg z-40 pointer-events-none"
        />
        <motion.div
          style={{ opacity: ctaTextOpacity, y: ctaTextY }}
          className="absolute inset-0 z-50 flex flex-col items-center justify-center px-6 text-center"
        >
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-brand-cream mb-6 font-[family-name:var(--font-anzeigen)] max-w-3xl leading-tight">
            We tell the stories for tomorrow. Let&rsquo;s tell yours.
          </h2>
          <a
            href="mailto:info@backroadspictures.com"
            className="inline-flex items-center gap-2 mt-6 rounded-full bg-brand-sand px-8 py-3.5 text-sm font-semibold uppercase tracking-[0.15em] text-brand-green transition-all duration-300 hover:bg-brand-cream hover:scale-105 font-[family-name:var(--font-anzeigen)]"
          >
            <LetterSwap label="Get in Touch" />
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </motion.div>

        {/* Footer */}
        <motion.div
          style={{ opacity: ctaTextOpacity }}
          className="absolute bottom-0 left-0 right-0 border-t border-brand-cream/[0.08] px-safe pt-6 pb-safe md:pb-6 z-50"
        >
          <div className="max-w-5xl mx-auto flex items-center justify-between">
            <a
              href="https://backroadspictures.com"
              target="_blank"
              rel="noopener noreferrer"
              className="tap-target text-sm uppercase tracking-[0.15em] text-brand-cream/40 hover:text-brand-sand transition-colors duration-300 font-[family-name:var(--font-anzeigen)]"
            >
              backroadspictures.com
            </a>
            <p className="text-sm text-brand-cream/30">
              &copy; {new Date().getFullYear()} Backroads Pictures
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ================================================================== */
/*  Main component                                                     */
/* ================================================================== */

export default function CapabilitiesDeck() {
  const [activeVideo, setActiveVideo] = useState<{ videoId: string; videoHash?: string; title?: string; poster?: string } | null>(null);
  const pageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: pageRef });
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  /* Split featured work into groupings */
  const brandFilms =
    FEATURED_WORK.find((g) => g.category === "Brand Films")?.studies ?? [];
  const featureDocs =
    FEATURED_WORK.find((g) => g.category === "Feature Documentaries")?.studies ?? [];
  const corporateFilms =
    FEATURED_WORK.find((g) => g.category === "Corporate Films")?.studies ?? [];

  /* Major clients with frame grabs (get intro + detail pair) */
  const majorClients = brandFilms.slice(0, 5);

  return (
    <div ref={pageRef} className="bg-brand-deck-bg text-brand-cream font-[family-name:var(--font-garamond)]">
      {/* Navigation */}
      <DeckNav />

      {/* Video modal */}
      <AnimatePresence>
        {activeVideo?.videoId && (
          <VideoModal
            videoId={activeVideo.videoId}
            videoHash={activeVideo.videoHash}
            title={activeVideo.title}
            poster={activeVideo.poster}
            onClose={() => setActiveVideo(null)}
          />
        )}
      </AnimatePresence>

      {/* ============================================================ */}
      {/*  HORIZONTAL ZONE 1 — COMPANY INTRO (6 slides)                */}
      {/* ============================================================ */}
      <HorizontalStrip slideCount={6}>
        {/* Slide 1 — Hero */}
        <Slide track="title" label="Title">
          <div className="absolute inset-0">
            <Image
              src="/images/capabilities/hero-hd.jpg"
              alt="Backroads Pictures"
              fill
              sizes="(max-width: 767px) 300vw, 100vw"
              quality={80}
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-b from-brand-deck-bg/50 via-brand-deck-bg/20 to-brand-deck-bg" />
          </div>
          <div className="relative z-10 flex flex-col items-center justify-center min-h-svh md:min-h-0 md:h-full px-6 text-center">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3, ease }}
              className="text-[clamp(2.25rem,11vw,3rem)] md:text-7xl lg:text-8xl font-bold leading-none tracking-tight mb-6 font-[family-name:var(--font-anzeigen)] uppercase"
            >
              Backroads Pictures
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7, ease }}
              className="text-sm sm:text-lg md:text-xl tracking-[0.2em] md:tracking-[0.25em] uppercase text-brand-sand font-[family-name:var(--font-anzeigen)]"
            >
              Explore &nbsp;|&nbsp; Connect &nbsp;|&nbsp; Protect
            </motion.p>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="w-6 h-10 rounded-full border-2 border-brand-cream/30 flex items-start justify-center pt-2"
            >
              <div className="w-1 h-2 rounded-full bg-brand-cream/50" />
            </motion.div>
          </motion.div>
        </Slide>

        {/* Slide 2 — Mission + Laurels */}
        <Slide track="mission" label="Mission" className="flex flex-col items-center justify-center px-6 py-24 md:py-0 md:px-10 lg:px-16">
          <div className="max-w-4xl text-center mb-12 md:mb-16">
            <p className="text-2xl md:text-3xl lg:text-4xl leading-relaxed text-brand-cream/90">
              We&rsquo;re a leading storytelling studio built on adventure and
              innovation, creating films that move people and drive real-world
              change.
            </p>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-10 max-w-5xl">
            {LAURELS.map((laurel) => (
              <div key={laurel.src} className="relative h-16 md:h-20 w-auto">
                <Image
                  src={laurel.src}
                  alt={laurel.alt}
                  width={200}
                  height={80}
                  className="h-full w-auto object-contain opacity-70"
                  quality={80}
                />
              </div>
            ))}
          </div>
        </Slide>

        {/* Slide 3 — Philosophy + Portfolio */}
        <Slide track="philosophy" label="Backroads Philosophy" className="flex items-center px-6 py-24 md:py-0 md:px-10 lg:px-16">
          <div className="flex flex-col md:flex-row gap-10 md:gap-12 lg:gap-16 w-full max-w-[1400px] mx-auto">
            <div className="flex-1 flex flex-col justify-center">
              <SectionLabel>Backroads Philosophy</SectionLabel>
              <p className="text-lg md:text-xl leading-relaxed text-brand-cream/80 mb-5">
                We begin with a simple question: how do we tell your story
                authentically? We approach each project with humility and
                curiosity, building trust until strangers become friends and the
                unfamiliar feels understood. We discover culture, complexity, and
                the quiet poetry between a place and its people. We carry a
                responsibility to honor our subjects, to consider what we take,
                what we leave, and how we give back.
              </p>
              <p className="text-base md:text-lg leading-relaxed text-brand-cream/60 mb-4">
                On the client side, we believe how we work is inseparable from
                what we make, so we lead with calm, clear communication,
                meticulous preparation keeps productions steady, and makes post
                feel creative rather than chaotic.
              </p>
              <p className="text-base md:text-lg leading-relaxed text-brand-cream/60 mb-4">
                We are the partner who earns trust in the field and in the edit,
                then delivers work your organization is proud to put its name on.
              </p>
              <p className="text-sm md:text-base leading-relaxed text-brand-cream/50 italic">
                Collaboration keeps us human, feeds our craft, gives us purpose.
              </p>
            </div>
            <div className="md:flex-1 grid grid-cols-4 gap-1 self-center w-full">
              {PORTFOLIO_IMAGES.map((src, i) => (
                <div key={src} className="relative aspect-[3/4] overflow-hidden rounded-sm">
                  <Image
                    src={src}
                    alt={`Portfolio ${i + 1}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 767px) 25vw, 12vw"
                  />
                </div>
              ))}
            </div>
          </div>
        </Slide>

        {/* Slide 4 — Global Reach */}
        <Slide track="reach" label="Global Reach">
          <div className="absolute inset-0">
            <Image
              src="/images/capabilities/global-reach-hd.jpg"
              alt="Global reach"
              fill
              sizes="(max-width: 767px) 300vw, 100vw"
              quality={80}
              className="object-cover"
            />
            <div className="absolute inset-0 bg-brand-deck-bg/70" />
          </div>
          <div className="relative z-10 flex flex-col items-center justify-center min-h-svh md:min-h-0 md:h-full px-6 text-center">
            <p className="text-base md:text-lg text-brand-cream/60 mb-10 max-w-2xl">
              We have produced projects at scale from the Amazon to the
              Himalaya, across
            </p>
            <div className="flex flex-wrap justify-center gap-x-8 gap-y-6 md:gap-20">
              {[
                { num: "7", label: "Continents" },
                { num: "150+", label: "Countries" },
                { num: "75+", label: "Languages" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-5xl md:text-8xl font-bold text-brand-cream font-[family-name:var(--font-anzeigen)]">
                    {stat.num}
                  </p>
                  <p className="text-sm uppercase tracking-[0.2em] text-brand-sand mt-2 font-[family-name:var(--font-anzeigen)]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Slide>

        {/* Slide 5 — Team + Clients & Services */}
        <Slide track="team" label="Team, Clients & Services" className="flex flex-col justify-center px-6 py-24 md:py-0 md:px-10 lg:px-16">
          <div className="max-w-[1200px] mx-auto w-full">
            <div className="mb-14">
              <SectionLabel>Meet the Creative Team</SectionLabel>
              <div className="flex flex-wrap justify-center gap-x-6 gap-y-8 md:gap-10">
                {TEAM.map((member) => (
                  <div key={member.name} className="text-center">
                    <div className="relative w-20 h-20 md:w-24 md:h-24 mx-auto rounded-full overflow-hidden ring-2 ring-brand-sand/20 mb-3">
                      <Image
                        src={member.photo}
                        alt={member.name}
                        fill
                        className="object-cover"
                        sizes="192px"
                      />
                    </div>
                    <h3 className="text-sm font-semibold text-brand-cream font-[family-name:var(--font-anzeigen)]">
                      {member.name}
                    </h3>
                    <p className="text-[11px] uppercase tracking-[0.15em] text-brand-sand/70 mt-0.5 font-[family-name:var(--font-anzeigen)]">
                      {member.role}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <p className="text-base md:text-lg leading-relaxed text-brand-cream/60 mb-10 max-w-3xl">
              For the brands that shape culture and move markets, we serve as a
              trusted creative partner crafting human-first films that earn views
              and leave their mark.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24">
              <div>
                <SectionLabel>Clients</SectionLabel>
                <div className="flex flex-wrap gap-2">
                  {CLIENTS.map((client) => (
                    <span
                      key={client}
                      className="px-3 py-1.5 rounded-full border border-brand-cream/10 text-sm text-brand-cream/70 font-[family-name:var(--font-anzeigen)] uppercase tracking-wide"
                    >
                      {client}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <SectionLabel>Services</SectionLabel>
                <ul className="space-y-2">
                  {SERVICES.map((service) => (
                    <li
                      key={service}
                      className="flex items-start gap-2.5 text-sm md:text-base text-brand-cream/70"
                    >
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-brand-sand/50 shrink-0" />
                      {service}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Slide>

        {/* Slide 6 — What We Do */}
        <Slide track="best-at" label="What We're Best At">
          <div className="flex flex-col items-center justify-center min-h-svh md:min-h-0 md:h-full px-6 py-24 md:py-0 md:px-10 lg:px-16">
            <div className="max-w-5xl text-center">
              <SectionLabel>What We&rsquo;re Best At</SectionLabel>
              <p className="text-2xl md:text-3xl lg:text-4xl text-brand-cream/90 mb-12 max-w-3xl mx-auto leading-relaxed">
                We tell stories that remind people who they are, and what they
                stand for.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 max-w-4xl mx-auto">
                <div className="relative aspect-video rounded-xl overflow-hidden">
                  <Image
                    src="/images/capabilities/work-hd/documentaries.jpg"
                    alt="Documentaries"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <p className="absolute bottom-5 left-5 text-xl md:text-2xl font-bold font-[family-name:var(--font-anzeigen)] uppercase tracking-wide text-brand-cream">
                    Documentaries
                  </p>
                </div>
                <div className="relative aspect-video rounded-xl overflow-hidden">
                  <Image
                    src="/images/capabilities/work-hd/brand-films.jpg"
                    alt="Brand Films"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <p className="absolute bottom-5 left-5 text-xl md:text-2xl font-bold font-[family-name:var(--font-anzeigen)] uppercase tracking-wide text-brand-cream">
                    Brand Films
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Slide>
      </HorizontalStrip>

      {/* ============================================================ */}
      {/*  CLIENT SECTIONS — horizontal frames → vertical detail        */}
      {/* ============================================================ */}
      {majorClients.map((study) => (
        <ClientHorizontalZone
          key={study.slug}
          study={study}
          category="Brand Films"
          onPlay={setActiveVideo}
        />
      ))}

      {/* ============================================================ */}
      {/*  VERTICAL SECTIONS — remaining work (no more horizontal)        */}
      {/* ============================================================ */}

      {/* PAKA + BLURB (brand films) */}
      <section data-track-section="more-brand-films" data-track-label="More Brand Films" className="min-h-svh md:h-svh flex items-center px-6 py-20 md:py-0 md:px-10 lg:px-16 bg-brand-deck-bg">
        <div className="max-w-[1400px] mx-auto w-full">
          <SectionLabel>Featured Work &mdash; Brand Films</SectionLabel>
          <div className="flex flex-col md:flex-row gap-12 md:gap-10">
            {brandFilms.slice(5, 7).map((study) => (
              <div key={study.slug} className="flex-1 min-w-0">
                <div
                  className={`relative aspect-[16/10] rounded-lg overflow-hidden mb-4 ${
                    study.videoId ? "cursor-pointer group" : ""
                  }`}
                  onClick={() =>
                    study.videoId &&
                    setActiveVideo({
                      videoId: study.videoId,
                      videoHash: study.videoHash,
                      title: `${study.client} · ${study.title}`,
                    })
                  }
                  data-track-film={study.videoId ? `${study.client} · ${study.title}` : undefined}
                >
                  <Image
                    src={study.thumbnail}
                    alt={study.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-300" />
                  {study.videoId && <PlayOverlay size="sm" />}
                </div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-brand-sand/60 mb-1 font-[family-name:var(--font-anzeigen)]">
                  {study.client}
                </p>
                <h3 className="text-lg md:text-xl font-bold text-brand-cream mb-3 font-[family-name:var(--font-anzeigen)]">
                  {study.title}
                </h3>
                <p className="text-xs md:text-sm leading-relaxed text-brand-cream/60 line-clamp-6">
                  {study.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Searching for Amani (feature doc) */}
      {featureDocs[0] && (
        <section data-track-section="feature-docs" data-track-label="Feature Documentaries" className="min-h-svh flex items-center px-6 py-20 md:py-16 md:px-10 lg:px-16 bg-brand-deck-bg">
          <div className="flex flex-col md:flex-row md:items-center gap-8 md:gap-10 lg:gap-14 w-full max-w-[1400px] mx-auto">
            <div className="w-full md:flex-[1.2]">
              <div
                className={`grid gap-3 ${
                  (featureDocs[0].videos ?? []).length <= 2 ? "grid-cols-1" : "grid-cols-2"
                }`}
              >
                {(featureDocs[0].videos ?? []).map((video) => (
                  <VideoCard
                    key={video.title}
                    video={video}
                    filmName={`${featureDocs[0].title} · ${video.title}`}
                    onPlay={(v) => {
                      if (v.videoId)
                        setActiveVideo({
                          videoId: v.videoId,
                          videoHash: v.videoHash,
                          title: `${featureDocs[0].title} · ${v.title}`,
                          poster: v.thumbnail,
                        });
                    }}
                  />
                ))}
              </div>
            </div>
            <div className="order-first md:order-none md:flex-1 flex flex-col justify-center">
              <SectionLabel>Featured Work &mdash; Feature Documentaries</SectionLabel>
              <p className="text-[11px] uppercase tracking-[0.2em] text-brand-sand/60 mb-2 font-[family-name:var(--font-anzeigen)]">
                {featureDocs[0].client}
              </p>
              <h3 className="text-2xl md:text-3xl font-bold text-brand-cream mb-6 font-[family-name:var(--font-anzeigen)]">
                {featureDocs[0].title}
              </h3>
              <p className="text-sm md:text-base leading-relaxed text-brand-cream/60">
                {featureDocs[0].description}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* CRUSOE AI + CANVA/WATERSHED (corporate) */}
      <section data-track-section="corporate" data-track-label="Corporate Films" className="min-h-svh md:h-svh flex items-center px-6 py-20 md:py-0 md:px-10 lg:px-16 bg-brand-deck-bg">
        <div className="max-w-[1400px] mx-auto w-full">
          <SectionLabel>Featured Work &mdash; Corporate Films</SectionLabel>
          <div className="flex flex-col md:flex-row gap-12 md:gap-10">
            {corporateFilms.slice(0, 2).map((study) => (
              <div key={study.slug} className="flex-1 min-w-0">
                <div
                  className={`relative aspect-[16/10] rounded-lg overflow-hidden mb-4 ${
                    study.videoId ? "cursor-pointer group" : ""
                  }`}
                  onClick={() =>
                    study.videoId &&
                    setActiveVideo({
                      videoId: study.videoId,
                      videoHash: study.videoHash,
                      title: `${study.client} · ${study.title}`,
                    })
                  }
                  data-track-film={study.videoId ? `${study.client} · ${study.title}` : undefined}
                >
                  <Image
                    src={study.thumbnail}
                    alt={study.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-300" />
                  {study.videoId && <PlayOverlay size="sm" />}
                </div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-brand-sand/60 mb-1 font-[family-name:var(--font-anzeigen)]">
                  {study.client}
                </p>
                <h3 className="text-lg md:text-xl font-bold text-brand-cream mb-3 font-[family-name:var(--font-anzeigen)]">
                  {study.title}
                </h3>
                <p className="text-xs md:text-sm leading-relaxed text-brand-cream/60 line-clamp-6">
                  {study.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Film & TV */}
      <section data-track-section="film-tv" data-track-label="Film & TV" className="min-h-svh md:h-svh flex flex-col justify-center px-6 py-20 md:py-0 md:px-10 lg:px-16 bg-brand-deck-bg">
        <div className="max-w-[1300px] mx-auto w-full">
          <SectionLabel>Film &amp; TV</SectionLabel>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {FILM_TV.map((item) => (
              <div
                key={item.title}
                className="group relative aspect-video rounded-lg overflow-hidden"
              >
                <Image
                  src={item.thumbnail}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 90vw, 32vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <h3 className="text-sm font-semibold text-brand-cream font-[family-name:var(--font-anzeigen)]">
                    {item.title}
                  </h3>
                  <p className="text-[11px] text-brand-cream/50 mt-0.5">
                    {item.subtitle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recognitions */}
      <section data-track-section="recognitions" data-track-label="Recognitions" className="min-h-svh md:h-svh flex flex-col items-center justify-center px-6 py-20 md:py-0 md:px-10 lg:px-16 bg-brand-deck-bg">
          <div className="max-w-3xl w-full">
            <SectionLabel>Recognitions</SectionLabel>
            <div className="space-y-8">
              {RECOGNITIONS.map((item) => (
                <div
                  key={item.year + item.title}
                  className="flex gap-6 md:gap-10 items-start"
                >
                  <span className="text-3xl md:text-4xl font-bold text-brand-sand/40 font-[family-name:var(--font-anzeigen)] shrink-0 w-20 md:w-24">
                    {item.year}
                  </span>
                  <div>
                    <h3 className="text-lg md:text-xl font-semibold text-brand-cream mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm md:text-base text-brand-cream/50">
                      {item.source}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

      {/* ============================================================ */}
      {/*  GALLERY — Zoom Parallax (scroll-driven)                      */}
      {/* ============================================================ */}
      <DeckZoomGallery />

      {/* Page-level progress bar */}
      <motion.div
        className="fixed bottom-0 left-0 h-[2px] bg-brand-sand/40 z-50"
        style={{ width: progressWidth }}
      />
    </div>
  );
}
