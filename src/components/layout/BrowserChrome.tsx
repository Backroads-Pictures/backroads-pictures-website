"use client";

import { useEffect } from "react";

/*
 * Phones tint the browser's address bar and status bar with
 * <meta name="theme-color">. This keeps that tint matching whatever is behind
 * it: cream in light view, black in dark view, black on the cinematic Work
 * pages, deck green on decks. All of those are set as classes or attributes
 * on <html>, so watching <html> catches every change.
 */
export default function BrowserChrome() {
  useEffect(() => {
    const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (!meta) return;
    let raf = 0;
    const sync = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const bg = getComputedStyle(document.body).backgroundColor;
        if (bg && bg !== "rgba(0, 0, 0, 0)" && meta.content !== bg) meta.content = bg;
      });
    };
    sync();
    const watcher = new MutationObserver(sync);
    watcher.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-theme"] });
    return () => {
      watcher.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}
