"use client";

import { useSyncExternalStore } from "react";

/*
 * Touch vs mouse. "Touch" means the main pointer can't hover (phones,
 * tablets) — the cue to show things that would otherwise appear on hover,
 * and to skip mouse-only effects.
 */

const TOUCH_QUERY = "(hover: none), (pointer: coarse)";

function subscribe(cb: () => void) {
  const mq = window.matchMedia(TOUCH_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

export function isTouch() {
  return typeof window !== "undefined" && window.matchMedia(TOUCH_QUERY).matches;
}

/* false on the server and during hydration, then the real answer */
export function useIsTouch() {
  return useSyncExternalStore(subscribe, isTouch, () => false);
}

/*
 * Has the visitor asked their device for less motion? Like useIsTouch this is
 * false on the server and during hydration, then the real answer, so a page
 * that swaps in a calmer layout never mismatches the server's HTML.
 */
const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReduced(cb: () => void) {
  const mq = window.matchMedia(REDUCED_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

export function usePrefersReducedMotion() {
  return useSyncExternalStore(subscribeReduced, () => window.matchMedia(REDUCED_QUERY).matches, () => false);
}
