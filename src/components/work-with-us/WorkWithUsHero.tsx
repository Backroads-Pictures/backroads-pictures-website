"use client";

import { useEffect, useState } from "react";
import HeroVideo from "@/components/hero/HeroVideo";
import VideoPlayer from "@/components/video/VideoPlayer";
import { FULLSCREEN_REEL_EVENT } from "@/components/layout/DispatchSignup";
import LetterSwap from "@/components/fancy/LetterSwap";
import UnderlineCenter from "@/components/fancy/UnderlineCenter";

const VIMEO_ID = "1168603518";
const VIMEO_HASH = "841c99f66c";
/* How far the page can move before the reel steps back (px) */
const SCROLL_SLACK = 48;

/*
 * The 2026 reel, muted and full-bleed behind the page title.
 *
 * "Watch our reel" turns the hero itself into the player: the title fades
 * away and the reel plays with sound, filling the screen. Scrolling (or
 * Escape, or Close) pauses it and fades the hero back as it was. The player
 * stays mounted once opened, so watching again picks up where it paused.
 */
export default function WorkWithUsHero() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const start = () => {
    setMounted(true);
    setOpen(true);
    /* Opened from part-way down the hero: bring the whole screen back first */
    if (window.scrollY > 2) window.scrollTo({ top: 0, behavior: "smooth" });
  };

  /* Let corner overlays (the newsletter signup) step aside while it plays */
  useEffect(() => {
    window.dispatchEvent(new CustomEvent(FULLSCREEN_REEL_EVENT, { detail: open }));
    return () => {
      window.dispatchEvent(new CustomEvent(FULLSCREEN_REEL_EVENT, { detail: false }));
    };
  }, [open]);

  /* Scrolling away (or Escape) closes it */
  useEffect(() => {
    if (!open) return;
    let armed = window.scrollY <= 2;
    let base = 0;
    const onScroll = () => {
      const y = window.scrollY;
      if (!armed) {
        /* Still gliding back to the top after opening */
        if (y <= 2) {
          armed = true;
          base = y;
        }
        return;
      }
      if (Math.abs(y - base) > SCROLL_SLACK) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    /* If the glide back never lands (the visitor took over), arm anyway */
    const arm = setTimeout(() => {
      if (!armed) {
        armed = true;
        base = window.scrollY;
      }
    }, 1200);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(arm);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <section
      data-hero
      className="relative -mt-20 flex h-[100svh] min-h-[610px] md:min-h-[min(560px,100svh)] items-end overflow-clip bg-brand-dark-deep"
    >
      {/* The 2026 reel is 2.39:1 inside a 16:9 file; sized as a touch wider
          so the soft edges of its bars never peek in */}
      {/* The reel's cover still shows at once, so the hero isn't black while the reel loads */}
      <HeroVideo videoId={VIMEO_ID} hash={VIMEO_HASH} poster="/images/reel-cover.jpg" pictureRatio={2.5} paused={open} />
      <div
        className={`absolute inset-0 z-[1] bg-gradient-to-t from-black/75 via-black/30 to-black/40 transition-opacity duration-700 ease-out ${
          open ? "opacity-0" : "opacity-100"
        }`}
      />

      <div
        aria-hidden={open}
        className={`relative z-10 mx-auto w-full max-w-[1600px] px-6 md:px-10 pb-10 md:pb-14 transition-[opacity,transform] duration-700 ease-out ${
          open ? "pointer-events-none translate-y-3 opacity-0" : "translate-y-0 opacity-100"
        }`}
      >
        <div className="[--rise:60px] animate-[rise_1.1s_cubic-bezier(0.16,1,0.3,1)_both] motion-reduce:animate-none">
          <h1 className="text-[12px] md:text-[13px] uppercase tracking-[0.14em] font-medium text-brand-cream">
            Work with us
          </h1>
          <p className="mt-4 max-w-[13ch] text-[clamp(2.75rem,min(13.5vw,13svh),9.5rem)] md:text-[clamp(3.25rem,min(8.6vw,13.5svh),9.5rem)] leading-[0.86] [word-spacing:-0.06em] uppercase text-brand-cream font-[family-name:var(--font-anzeigen)]">
            Let&rsquo;s make something worth watching.
          </p>
        </div>
        <div className="mt-6 flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          {/* The words are there from the first paint (the title and buttons rise in): they're
              the page's first content, which browsers and Google time the page by.
              Phones get a shorter version. */}
          <p className="max-w-xl text-[17px] font-light leading-[1.55] text-brand-cream/85 md:hidden">
            Award-winning documentary filmmaking, original series and branded entertainment for brands, agencies and
            organizations around the world.
          </p>
          <p className="hidden max-w-2xl text-[19px] font-light leading-[1.55] text-brand-cream/85 md:block">
            Backroads Pictures is an independent creative studio and global production company making documentary films,
            original series and branded entertainment for some of the world&rsquo;s most ambitious organizations.
          </p>
          <div className="[--rise:30px] animate-[rise_1s_cubic-bezier(0.16,1,0.3,1)_0.35s_both] motion-reduce:animate-none flex shrink-0 flex-wrap items-center gap-x-8 gap-y-4 text-[12px] uppercase tracking-[0.14em] font-medium text-brand-cream">
            <a
              href="#start"
              tabIndex={open ? -1 : 0}
              className="group inline-flex items-center gap-3 rounded-full bg-brand-cream px-7 py-4 text-[#283618] transition-colors duration-300 hover:bg-white"
            >
              <LetterSwap label="Start a conversation" />
              <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
            </a>
            <button
              type="button"
              onClick={start}
              tabIndex={open ? -1 : 0}
              aria-controls="wwu-reel"
              aria-expanded={open}
              className="tap-target group inline-flex items-center gap-3 uppercase tracking-[0.14em]"
            >
              <UnderlineCenter>Watch our reel</UnderlineCenter>
              <svg aria-hidden viewBox="0 0 10 12" className="h-3 w-2.5 fill-current transition-transform duration-300 group-hover:translate-x-1">
                <path d="M0 0l10 6-10 6z" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* The reel with sound, in place of the hero */}
      <div
        id="wwu-reel"
        role="region"
        aria-label="Backroads Pictures reel"
        aria-hidden={!open}
        className={`absolute inset-0 z-20 flex items-center justify-center bg-black px-3 pt-28 pb-3 md:px-6 md:pb-6 transition-opacity duration-700 ease-out ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        {mounted && (
          <div className="w-full max-w-[calc((100svh-8.5rem)*16/9)]">
            <VideoPlayer
              videoId={VIMEO_ID}
              videoHash={VIMEO_HASH}
              title="Backroads Pictures reel"
              poster="/images/reel-cover.jpg"
              autoPlay
              paused={!open}
            />
          </div>
        )}
        <button
          type="button"
          onClick={() => setOpen(false)}
          tabIndex={open ? 0 : -1}
          className="absolute right-5 top-[5.5rem] text-[12px] uppercase tracking-[0.14em] text-brand-cream/70 transition-colors hover:text-brand-cream md:right-8"
        >
          Close
        </button>
      </div>
    </section>
  );
}
