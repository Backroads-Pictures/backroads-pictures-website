"use client";

import { useEffect } from "react";
import { FILM_EVENT, IDLE_MS, beacon, randomId, type FilmEvent } from "@/lib/analytics/client";

/*
 * Records how a client reads a deck they were sent a link to.
 *
 * Runs only when the address carries a client link (?l=k7m2qx — the
 * /d/k7m2qx links add it). Each second the deck is the open tab and the
 * viewer is active, the second goes to the section in the middle of the
 * screen. Sections are marked in the deck with data-track-section (an id)
 * and data-track-label (the name the dashboard shows).
 *
 * Reports go to /api/t/deck every 15 seconds and when the page is hidden or
 * closed. Each report carries running totals, so a lost or repeated report
 * does no harm. Nothing is stored on the viewer's device.
 */

const REPORT_EVERY_MS = 15_000;
const MIN_ACTIVE_MS = 3_000; // link scanners and accidental opens don't count

type SectionTime = { idx: number; label: string; ms: number };
type FilmTime = { watched: number; duration: number };

export default function DeckTracker() {
  useEffect(() => {
    const link = new URLSearchParams(window.location.search).get("l");
    if (!link || !/^[a-z0-9]{6,12}$/.test(link)) return;

    const visit = randomId();
    const sections = new Map<string, SectionTime>();
    const films = new Map<string, FilmTime>();
    let activeMs = 0;
    let lastInput = Date.now();
    let filmPlaying = false;
    let current: string | null = null;
    let lastSent = 0;
    let changed = false;
    let outlineSent = false;

    const sectionEls = () => Array.from(document.querySelectorAll<HTMLElement>("[data-track-section]"));

    const outline = () =>
      sectionEls().map((el, idx) => ({
        id: el.dataset.trackSection as string,
        label: el.dataset.trackLabel || (el.dataset.trackSection as string),
        idx,
      }));

    /* The section under the middle of the screen. A film playing full screen
       or in a pop-up covers it, so the time stays with the section it's in. */
    const sectionInView = (): string | null => {
      const el = document.elementFromPoint(window.innerWidth / 2, window.innerHeight / 2);
      const section = el?.closest<HTMLElement>("[data-track-section]");
      return section?.dataset.trackSection ?? current;
    };

    const report = () => {
      if (activeMs < MIN_ACTIVE_MS || !changed) return;
      const all = outline();
      const furthest = Math.max(-1, ...Array.from(sections.values(), (s) => s.idx));
      beacon("/api/t/deck", {
        link,
        visit,
        activeMs,
        furthest: Math.max(0, furthest),
        sectionCount: all.length,
        outline: outlineSent ? undefined : all,
        sections: Array.from(sections, ([id, s]) => ({ id, idx: s.idx, label: s.label, ms: s.ms })),
        films: Array.from(films, ([film, f]) => ({ film, watched: Math.round(f.watched), duration: Math.round(f.duration) })),
      });
      outlineSent = true;
      changed = false;
      lastSent = Date.now();
    };

    const tick = () => {
      if (document.visibilityState !== "visible") return;
      if (!filmPlaying && Date.now() - lastInput > IDLE_MS) return;
      const id = sectionInView();
      if (!id) return;
      let entry = sections.get(id);
      if (!entry) {
        const all = outline();
        const found = all.find((s) => s.id === id);
        if (!found) return;
        entry = { idx: found.idx, label: found.label, ms: 0 };
        sections.set(id, entry);
      }
      entry.ms += 1000;
      activeMs += 1000;
      current = id;
      changed = true;
      if (Date.now() - lastSent >= REPORT_EVERY_MS) report();
    };

    const onInput = () => {
      lastInput = Date.now();
    };

    const onFilm = (e: Event) => {
      const { film, action, seconds, duration } = (e as CustomEvent<FilmEvent>).detail;
      if (!film) return;
      const f = films.get(film) ?? { watched: 0, duration: 0 };
      if (typeof seconds === "number" && seconds > f.watched) f.watched = seconds;
      if (typeof duration === "number" && duration > 0) f.duration = duration;
      films.set(film, f);
      if (action === "play") filmPlaying = true;
      if (action === "pause" || action === "ended") filmPlaying = false;
      if (action === "ended" && f.duration) f.watched = f.duration;
      lastInput = Date.now();
      changed = true;
    };

    const onHide = () => {
      if (document.visibilityState === "hidden") report();
    };
    const onLeave = () => report();

    const timer = window.setInterval(tick, 1000);
    const opts = { passive: true, capture: true } as const;
    const inputs = ["scroll", "wheel", "pointermove", "pointerdown", "keydown", "touchstart"] as const;
    inputs.forEach((t) => window.addEventListener(t, onInput, opts));
    window.addEventListener(FILM_EVENT, onFilm);
    document.addEventListener("visibilitychange", onHide);
    window.addEventListener("pagehide", onLeave);

    return () => {
      window.clearInterval(timer);
      inputs.forEach((t) => window.removeEventListener(t, onInput, opts));
      window.removeEventListener(FILM_EVENT, onFilm);
      document.removeEventListener("visibilitychange", onHide);
      window.removeEventListener("pagehide", onLeave);
      report();
    };
  }, []);

  return null;
}
