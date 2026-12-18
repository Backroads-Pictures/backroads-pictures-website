"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { setLenis } from "./scroll";

/*
 * Smooth scrolling for this page only (as in Olivier Larose's smooth-scroll
 * tutorial, which uses Locomotive Scroll, itself built on Lenis). Wheel and
 * trackpad glide; touch scrolling stays native; nothing changes under
 * reduced motion. Removed again when you leave the page.
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.09, anchors: { offset: -80 } });
    setLenis(lenis);
    let raf = 0;
    const loop = (t: number) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      setLenis(null);
    };
  }, []);
  return null;
}
