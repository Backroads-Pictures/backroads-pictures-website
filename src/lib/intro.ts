/*
 * How the home page opens: the reel first, then the navigation fades in, then
 * the words over it, all inside two seconds and never holding the page up.
 *
 * It's plain CSS (the "Home opening" block in globals.css), so it runs from the
 * first paint and stays smooth while the scripts load. html[data-intro] says
 * where it is:
 *   "wait"  the reel is on its own; the rest follows by itself after INTRO_WAIT
 *   "go"    the reel started playing before then, so the rest follows at once
 *   (none)  finished, or a page other than home
 *
 * Plain module (no "use client"), so the root layout can put the script in <head>.
 */

/** Longest the reel is alone on screen, in ms. Keep in step with --intro-wait in globals.css. */
export const INTRO_WAIT = 1000;

/* Runs in <head> before the first paint, on visits that open on the home page.
   Clears itself once the last line has arrived. */
export const introScript = `if(location.pathname==="/"){(function(r){r.setAttribute("data-intro","wait");addEventListener("animationend",function f(e){if(e.target.hasAttribute&&e.target.hasAttribute("data-intro-last")){r.removeAttribute("data-intro");removeEventListener("animationend",f)}})})(document.documentElement)}`;

/** The reel's frames are moving: bring in the navigation and words now, unless they're already on their way. */
export function introFilmPlaying() {
  const root = document.documentElement;
  if (root.getAttribute("data-intro") !== "wait") return;
  const elapsed = document.querySelector("[data-intro-nav]")?.getAnimations?.()[0]?.currentTime;
  if (typeof elapsed === "number" && elapsed < INTRO_WAIT) root.setAttribute("data-intro", "go");
}

/** Leaving home part-way through: nothing should replay on the way back. */
export function introEnd() {
  document.documentElement.removeAttribute("data-intro");
}
