"use client";

import { useEffect } from "react";
import { FILM_EVENT, IDLE_MS, beacon, randomId, type FilmEvent } from "@/lib/analytics/client";

/*
 * Records how a deck is read.
 *
 * Opened from a client link (?l=k7m2qx — the /d/k7m2qx links add it), the
 * visit is filed under that client. Opened without one (someone shared the
 * plain address), it's counted anonymously for the deck as a whole.
 *
 * What it notes:
 *  - time: each second the deck is the open tab and the viewer is active
 *    goes to the section in the middle of the screen. Sections are marked
 *    with data-track-section (an id) and data-track-label (its name).
 *  - films: plays and how far in (from the video player), films opened, and
 *    films previewed by hovering for a moment (cards marked data-track-film).
 *  - actions: the email button, links followed (the site menu, the
 *    website), and text copied.
 *
 * Reports go to /api/t/deck every 15 seconds and when the page is hidden or
 * closed. Each carries running totals, so a lost or repeated report does no
 * harm. Nothing is stored on the viewer's device.
 */

const REPORT_EVERY_MS = 15_000;
const MIN_ACTIVE_MS = 3_000; // link scanners and accidental opens don't count
const PREVIEW_MS = 1_500; // a hover this long counts as previewing a film
const MAX_EVENTS = 300;

type SectionTime = { idx: number; label: string; ms: number };
type FilmTime = { watched: number; duration: number };
type DeckEvent = { seq: number; kind: string; target: string; section: string | null; t: number };

function deckFromPath(pathname: string): string | null {
  if (pathname === "/capabilities") return "capabilities";
  const m = pathname.match(/^\/decks\/([a-z0-9-]+)$/);
  return m ? m[1] : null;
}

export default function DeckTracker() {
  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("l");
    const link = param && /^[a-z0-9]{6,12}$/.test(param) ? param : null;
    const deck = deckFromPath(window.location.pathname);
    if (!link && !deck) return;

    const visit = randomId();
    const startedAt = Date.now();
    const sections = new Map<string, SectionTime>();
    const films = new Map<string, FilmTime>();
    const events: DeckEvent[] = [];
    const previewed = new Set<string>();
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

    const sectionLabel = (id: string | null) => (id ? sections.get(id)?.label ?? id : null);

    const note = (kind: string, target: string) => {
      const what = target.trim().slice(0, 160);
      if (events.length >= MAX_EVENTS || !what) return;
      events.push({ seq: events.length, kind, target: what, section: sectionLabel(current), t: Date.now() - startedAt });
      changed = true;
      // Leaving the deck or emailing us: send it now rather than wait
      if (kind === "contact" || kind === "link") report();
    };

    /* The section under the middle of the screen. A film playing full screen
       or in a pop-up covers it, so the time stays with the section it's in. */
    const sectionInView = (): string | null => {
      const el = document.elementFromPoint(window.innerWidth / 2, window.innerHeight / 2);
      const section = el?.closest<HTMLElement>("[data-track-section]");
      return section?.dataset.trackSection ?? current;
    };

    function report() {
      if (activeMs < MIN_ACTIVE_MS || !changed) return;
      const all = outline();
      const furthest = Math.max(-1, ...Array.from(sections.values(), (s) => s.idx));
      beacon("/api/t/deck", {
        link,
        deck,
        visit,
        activeMs,
        furthest: Math.max(0, furthest),
        sectionCount: all.length,
        outline: outlineSent ? undefined : all,
        sections: Array.from(sections, ([id, s]) => ({ id, idx: s.idx, label: s.label, ms: s.ms })),
        films: Array.from(films, ([film, f]) => ({ film, watched: Math.round(f.watched), duration: Math.round(f.duration) })),
        events,
      });
      outlineSent = true;
      changed = false;
      lastSent = Date.now();
    }

    const tick = () => {
      if (document.visibilityState !== "visible") return;
      if (!filmPlaying && Date.now() - lastInput > IDLE_MS) return;
      const id = sectionInView();
      if (!id) return;
      let entry = sections.get(id);
      if (!entry) {
        const found = outline().find((s) => s.id === id);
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
      if (action === "ended" && f.duration) f.watched = f.duration;
      films.set(film, f);
      if (action === "play") filmPlaying = true;
      if (action === "pause" || action === "ended") filmPlaying = false;
      lastInput = Date.now();
      changed = true;
    };

    /* Clicks: films opened, the email button, links followed */
    const onClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      const film = target?.closest<HTMLElement>("[data-track-film]");
      if (film?.dataset.trackFilm) {
        note("film_open", film.dataset.trackFilm);
        return;
      }
      const a = target?.closest<HTMLAnchorElement>("a[href]");
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      if (href.startsWith("#")) return;
      if (href.startsWith("mailto:") || href.startsWith("tel:")) {
        note("contact", href.replace(/^(mailto|tel):/, "").split("?")[0]);
        return;
      }
      const text = (a.textContent ?? "").replace(/\s+/g, " ").trim();
      note("link", text || a.getAttribute("aria-label") || href);
    };

    /* Hovering a film card long enough to watch its preview */
    let hoverFilm: string | null = null;
    let hoverTimer: number | null = null;
    const onOver = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const name = (e.target as Element | null)?.closest<HTMLElement>("[data-track-film]")?.dataset.trackFilm ?? null;
      if (name === hoverFilm) return;
      if (hoverTimer) window.clearTimeout(hoverTimer);
      hoverFilm = name;
      hoverTimer = null;
      if (name && !previewed.has(name)) {
        hoverTimer = window.setTimeout(() => {
          previewed.add(name);
          note("film_preview", name);
        }, PREVIEW_MS);
      }
    };

    const onCopy = () => {
      const text = window.getSelection()?.toString().replace(/\s+/g, " ").trim() ?? "";
      if (text) note("copy", text.slice(0, 80));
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
    document.addEventListener("click", onClick, true);
    document.addEventListener("pointerover", onOver, true);
    document.addEventListener("copy", onCopy, true);
    document.addEventListener("visibilitychange", onHide);
    window.addEventListener("pagehide", onLeave);

    return () => {
      window.clearInterval(timer);
      if (hoverTimer) window.clearTimeout(hoverTimer);
      inputs.forEach((t) => window.removeEventListener(t, onInput, opts));
      window.removeEventListener(FILM_EVENT, onFilm);
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("pointerover", onOver, true);
      document.removeEventListener("copy", onCopy, true);
      document.removeEventListener("visibilitychange", onHide);
      window.removeEventListener("pagehide", onLeave);
      report();
    };
  }, []);

  return null;
}
