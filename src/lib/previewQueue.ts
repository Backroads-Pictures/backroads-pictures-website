/*
 * Hover previews load a Vimeo player each. Loading a dozen at once (the Work
 * page on first paint) chokes the network and the main thread, so cards take
 * turns: a couple at a time, and a card the visitor is hovering jumps the line.
 */

const MAX_AT_ONCE = 2;
const SLOT_TIMEOUT_MS = 8000; // a player that never answers gives its slot back

type Job = { start: () => void };

let active = 0;
let holds = 0;
const waiting: Job[] = [];

function runNext() {
  while (!holds && active < MAX_AT_ONCE && waiting.length) {
    const job = waiting.shift()!;
    active++;
    job.start();
  }
}

/**
 * Keep the previews waiting while something more important loads (the reel a
 * page opens on). Returns the function that lets them go. A hovered card still
 * loads at once.
 */
export function holdPreviews(maxMs = 6000) {
  let held = true;
  holds++;
  const letGo = () => {
    if (!held) return;
    held = false;
    clearTimeout(timer);
    holds--;
    runNext();
  };
  const timer = setTimeout(letGo, maxMs);
  return letGo;
}

/**
 * Ask for a loading slot. `start` runs when it's this card's turn. Returns
 * `release` (call once the preview is buffered, failed or unmounted) and
 * `hurry` (move to the front, e.g. on hover).
 */
export function requestPreviewSlot(start: () => void) {
  let started = false;
  let released = false;
  let timer: ReturnType<typeof setTimeout> | undefined;

  const job: Job = {
    start: () => {
      started = true;
      timer = setTimeout(release, SLOT_TIMEOUT_MS);
      start();
    },
  };

  function release() {
    if (released) return;
    released = true;
    if (timer) clearTimeout(timer);
    if (started) {
      active--;
      runNext();
    } else {
      const i = waiting.indexOf(job);
      if (i >= 0) waiting.splice(i, 1);
    }
  }

  function hurry() {
    if (started || released) return;
    const i = waiting.indexOf(job);
    if (i >= 0) waiting.splice(i, 1);
    // A hovered card starts now, even past the limit: it's what they're looking at
    active++;
    job.start();
  }

  waiting.push(job);
  runNext();
  return { release, hurry };
}
