/*
 * The video player announces what a viewer does with a film (play, pause,
 * end, how far in) as a "brp:film" event on the window. The deck tracker and
 * the site analytics listen for it; nothing else depends on it.
 */

export type FilmEvent = {
  film: string;
  action: "play" | "pause" | "ended" | "time";
  seconds?: number;
  duration?: number;
};

export const FILM_EVENT = "brp:film";

export function emitFilm(detail: FilmEvent): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent<FilmEvent>(FILM_EVENT, { detail }));
}

/** A short random id for one visit or page view (not stored on the device). */
export function randomId(): string {
  const bytes = new Uint8Array(12);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(36).padStart(2, "0")).join("").slice(0, 20);
}

/** Sends a small report even while the page is closing. */
export function beacon(url: string, body: unknown): void {
  const data = JSON.stringify(body);
  try {
    if (navigator.sendBeacon?.(url, new Blob([data], { type: "application/json" }))) return;
  } catch {
    /* fall through to fetch */
  }
  fetch(url, { method: "POST", body: data, keepalive: true, headers: { "Content-Type": "application/json" } }).catch(
    () => {},
  );
}

/* How long without scrolling, moving or typing before time stops counting
   (a film playing keeps it counting) */
export const IDLE_MS = 2 * 60 * 1000;
