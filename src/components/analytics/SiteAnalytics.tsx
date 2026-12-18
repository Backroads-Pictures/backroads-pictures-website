"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { FILM_EVENT, IDLE_MS, beacon, randomId, type FilmEvent } from "@/lib/analytics/client";

/*
 * Website analytics: one page view per page, plus how long it was read.
 *
 * No cookies and nothing stored on the visitor's device. The server turns
 * each visitor into an anonymous code that changes every day, so a person is
 * counted once a day and can't be followed from one day to the next.
 *
 * Left out: the dashboard (/admin), client deck links (those are tracked in
 * detail by DeckTracker), and the team's own views while signed in.
 */

let firstPageOfTab = true;

function skip(pathname: string): boolean {
  if (pathname.startsWith("/admin") || pathname.startsWith("/api") || pathname.startsWith("/d/")) return true;
  return new URLSearchParams(window.location.search).has("l");
}

export default function SiteAnalytics() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname || skip(pathname)) return;

    const id = randomId();
    const params = new URLSearchParams(window.location.search);
    // Where they came from only counts for the page they arrived on
    const ref = firstPageOfTab ? document.referrer : "";
    const src = firstPageOfTab ? params.get("utm_source") ?? params.get("ref") ?? "" : "";
    firstPageOfTab = false;

    let ms = 0;
    let sentMs = -1;
    let lastInput = Date.now();
    let filmPlaying = false;

    beacon("/api/t/view", { id, path: pathname, ref, src, ms: 0 });
    sentMs = 0;

    const report = () => {
      if (ms === sentMs) return;
      beacon("/api/t/view", { id, path: pathname, ms });
      sentMs = ms;
    };

    const tick = () => {
      if (document.visibilityState !== "visible") return;
      if (!filmPlaying && Date.now() - lastInput > IDLE_MS) return;
      ms += 1000;
      if (ms % 30_000 === 0) report();
    };
    const onInput = () => {
      lastInput = Date.now();
    };
    const onFilm = (e: Event) => {
      const { action } = (e as CustomEvent<FilmEvent>).detail;
      if (action === "play") filmPlaying = true;
      if (action === "pause" || action === "ended") filmPlaying = false;
      lastInput = Date.now();
    };
    const onHide = () => {
      if (document.visibilityState === "hidden") report();
    };

    const timer = window.setInterval(tick, 1000);
    const opts = { passive: true, capture: true } as const;
    const inputs = ["scroll", "wheel", "pointermove", "pointerdown", "keydown", "touchstart"] as const;
    inputs.forEach((t) => window.addEventListener(t, onInput, opts));
    window.addEventListener(FILM_EVENT, onFilm);
    document.addEventListener("visibilitychange", onHide);
    window.addEventListener("pagehide", report);

    return () => {
      window.clearInterval(timer);
      inputs.forEach((t) => window.removeEventListener(t, onInput, opts));
      window.removeEventListener(FILM_EVENT, onFilm);
      document.removeEventListener("visibilitychange", onHide);
      window.removeEventListener("pagehide", report);
      report();
    };
  }, [pathname]);

  return null;
}
