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
