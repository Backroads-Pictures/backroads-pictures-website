import type Lenis from "lenis";

/* The page's smooth scroller, when there is one, so others can scroll with it */
let current: Lenis | null = null;

export function setLenis(l: Lenis | null) {
  current = l;
}

/** Scroll to an element's top (less the header), gliding unless motion is reduced */
export function scrollToElement(el: HTMLElement, offset = 80) {
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  if (current && !still) current.scrollTo(top, { duration: 1.2 });
  else window.scrollTo({ top, behavior: still ? "auto" : "smooth" });
}
