"use client";

import { useSyncExternalStore } from "react";

/*
 * Light / dark view. The choice lives on <html data-theme="dark"> (set
 * before first paint by a script in the root layout) and in localStorage.
 * Light is the default and the site as designed; dark swaps the palette
 * tokens in globals.css for black with flour type.
 */

export type Theme = "light" | "dark";

export const THEME_KEY = "brp-theme";
const EVENT = "brp-theme-change";

/* Runs in <head> before the page paints, so there's no flash of the wrong view */
export const themeScript = `try{if(localStorage.getItem("${THEME_KEY}")==="dark"){document.documentElement.setAttribute("data-theme","dark");var m=document.querySelector('meta[name="theme-color"]');if(m)m.content="#000000"}}catch(e){}`;

export function getTheme(): Theme {
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

export function setTheme(next: Theme) {
  const apply = () => {
    if (next === "dark") document.documentElement.setAttribute("data-theme", "dark");
    else document.documentElement.removeAttribute("data-theme");
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {}
    window.dispatchEvent(new Event(EVENT));
  };
  /* Cross-fade the whole page where the browser supports it */
  const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (doc.startViewTransition && !reduced) doc.startViewTransition(apply);
  else apply();
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  return () => window.removeEventListener(EVENT, cb);
}

export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, getTheme, () => "light");
}
