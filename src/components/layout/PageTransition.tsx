"use client";

/*
 * Gradient-reveal page transition.
 *
 * Clicking an internal link raises a soft hill of color bands from the bottom
 * of the screen. The outer band starts in the color of the page you're on, the
 * bands pass through brand green, and the core is the next page's color. Once
 * the core fills the screen the route changes underneath, then the hill hangs
 * from the top and retracts upward, revealing the new page.
 *
 * Internal <a>/<Link> clicks are picked up automatically (window capture
 * listener + preventDefault, which Next's Link respects). For programmatic
 * navigation use `usePageTransition().navigate(href)`.
 * Add `data-no-transition` to a link to opt out.
 */

import { createContext, useCallback, useContext, useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { animate } from "framer-motion";

type RGB = [number, number, number];

interface PageTransitionContextType {
  navigate: (href: string) => void;
}

const PageTransitionContext = createContext<PageTransitionContextType>({
  navigate: () => {},
});

export function usePageTransition() {
  return useContext(PageTransitionContext);
}

/* ── Colors ─────────────────────────────────────────────── */

const hex = (h: string): RGB => [
  parseInt(h.slice(1, 3), 16),
  parseInt(h.slice(3, 5), 16),
  parseInt(h.slice(5, 7), 16),
];

const CREAM = hex("#ede5d5"); // --color-brand-bg
const BLACK = hex("#000000"); // hero video / cinematic Work section
const DECK = hex("#1a2410"); // --color-brand-deck-bg
const GREEN = hex("#3d5229"); // --color-brand-green-light

/** Color at the top of each page — the hill's core becomes this color. */
function pageColor(path: string): RGB {
  if (path === "/" || path.startsWith("/work")) return BLACK;
  if (path === "/capabilities" || path.startsWith("/decks")) return DECK;
  return CREAM;
}

/** Color currently visible at the bottom of the screen, where the hill rises from. */
function sampleBottomColor(): RGB {
  let el = document.elementFromPoint(window.innerWidth / 2, window.innerHeight - 4) as HTMLElement | null;
  while (el) {
    const m = getComputedStyle(el).backgroundColor.match(/[\d.]+/g);
    if (m && (m.length < 4 || parseFloat(m[3]) > 0.5)) return [+m[0], +m[1], +m[2]];
    el = el.parentElement;
  }
  return pageColor(window.location.pathname);
}

const mix = (a: RGB, b: RGB, t: number): RGB => [
  Math.round(a[0] + (b[0] - a[0]) * t),
  Math.round(a[1] + (b[1] - a[1]) * t),
  Math.round(a[2] + (b[2] - a[2]) * t),
];

/** Sample `n` colors along a 3-stop ramp (outer → middle → core).
 *  The inner half eases in, so only the core truly matches the next page and the
 *  hill stays visible right until it fills the screen. The outer bands are
 *  translucent so they melt into whatever is behind (page, closing menu, video). */
function ramp(outer: RGB, middle: RGB, core: RGB, n: number): string[] {
  return Array.from({ length: n }, (_, i) => {
    const t = i / (n - 1);
    const c = t < 0.5 ? mix(outer, middle, t * 2) : mix(middle, core, Math.pow((t - 0.5) * 2, 1.8));
    const alpha = i === 0 ? 0.35 : i === 1 ? 0.75 : 1;
    return `rgba(${c[0]},${c[1]},${c[2]},${alpha})`;
  });
}

/* ── Hill geometry ──────────────────────────────────────── */

const BANDS = 8;
const RES = 0.5; // canvas renders at half resolution; the blur hides it
const PAD = 90; // canvas overhangs the viewport so the blur never shows an edge
const MAX_BLUR = 18;
const EASE: [number, number, number, number] = [0.65, 0, 0.35, 1];
const COVER_S = 0.85;
const REVEAL_S = 0.95;

/** Superellipse profile: k=2 is a round dome, higher k flattens the shoulders. */
const profile = (u: number, k: number) => {
  const a = Math.min(1, Math.abs(u));
  return Math.pow(1 - Math.pow(a, k), 1 / k);
};

function drawHill(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  p: number,
  colors: string[],
  fromTop: boolean,
  leanPx: number
) {
  ctx.setTransform(RES, 0, 0, RES, 0, 0);
  ctx.clearRect(0, 0, W + PAD * 2, H + PAD * 2);
  if (p <= 0) return;
  ctx.translate(PAD, PAD);

  const shape = (q: number) => ({ k: 2 + 4.5 * q, hw: W * (0.3 + 0.32 * q) }); // shoulders flatten as it swells
  // Core height, sized per screen so the core clears every corner (with room for
  // the blur) at q=FULL — the last few frames are solid, so cover → reveal is seamless.
  const FULL = 0.93;
  const atFull = shape(FULL);
  const hEnd = (H + 40) / (FULL * profile(W / 2 / atFull.hw, atFull.k));
  const { k, hw: hwCore } = shape(p);
  const hCore = hEnd * p;
  const cx = W / 2;
  const STEPS = 64;

  for (let i = 0; i < BANDS; i++) {
    const j = BANDS - 1 - i; // distance from the core
    const h = hCore * (1 + j * 0.16); // bands are thick at the peak…
    const hw = hwCore * (1 + j * 0.05); // …and compressed at the base
    const base = fromTop ? -PAD : H + PAD;
    const dir = fromTop ? 1 : -1;
    const edge = fromTop ? 0 : H;

    ctx.beginPath();
    ctx.moveTo(cx - hw, base);
    for (let s = 0; s <= STEPS; s++) {
      const u = (s / STEPS) * 2 - 1;
      const rise = h * profile(u, k);
      const x = cx + u * hw + leanPx * (rise / Math.max(h, 1));
      ctx.lineTo(x, edge + dir * rise);
    }
    ctx.lineTo(cx + hw, base);
    ctx.closePath();
    ctx.fillStyle = colors[i];
    ctx.fill();
  }
}

/* ── Provider ───────────────────────────────────────────── */

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const nextFrame = () => new Promise((r) => requestAnimationFrame(() => r(null)));

export default function PageTransitionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const busy = useRef(false);
  const pendingPath = useRef<string | null>(null);
  const arrived = useRef<(() => void) | null>(null);
  const pointerX = useRef<number | null>(null);

  /* Resolve the "new page has rendered" promise once the route changes. */
  useEffect(() => {
    if (pendingPath.current && pathname === pendingPath.current) {
      pendingPath.current = null;
      arrived.current?.();
    }
  }, [pathname]);

  const run = useCallback(
    async (url: URL) => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      if (!canvas || !ctx || busy.current) {
        router.push(url.pathname + url.search + url.hash);
        return;
      }
      busy.current = true;

      const W = window.innerWidth;
      const H = window.innerHeight;
      canvas.width = Math.ceil((W + PAD * 2) * RES);
      canvas.height = Math.ceil((H + PAD * 2) * RES);
      canvas.style.width = `${W + PAD * 2}px`;
      canvas.style.height = `${H + PAD * 2}px`;
      canvas.style.display = "block";
      canvas.style.pointerEvents = "auto";
      canvas.style.opacity = "1";

      const from = sampleBottomColor();
      const to = pageColor(url.pathname);
      const coverColors = ramp(from, GREEN, to, BANDS);
      const revealColors = ramp(to, mix(to, GREEN, 0.75), to, BANDS);
      const solid = `rgb(${to[0]},${to[1]},${to[2]})`;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const lean = (p: number) =>
        pointerX.current === null ? 0 : (pointerX.current - W / 2) * 0.18 * (1 - p);

      const frame = (p: number, fromTop: boolean) => {
        canvas.style.filter = `blur(${(3 + (MAX_BLUR - 3) * p).toFixed(1)}px)`;
        drawHill(ctx, W, H, p, fromTop ? revealColors : coverColors, fromTop, lean(p));
      };

      /* 1. Cover: hill rises until its core fills the screen. */
      if (reduced) {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.fillStyle = solid;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        canvas.style.filter = "none";
        await animate(0, 1, { duration: 0.2, onUpdate: (v) => (canvas.style.opacity = String(v)) });
      } else {
        await animate(0, 1, { duration: COVER_S, ease: EASE, onUpdate: (p) => frame(p, false) });
      }

      /* 2. Swap the page underneath while the screen is a solid color. */
      const arrival = new Promise<void>((resolve) => {
        arrived.current = resolve;
      });
      pendingPath.current = url.pathname;
      router.push(url.pathname + url.search + url.hash);
      await Promise.race([arrival, wait(5000)]);
      arrived.current = null;
      pendingPath.current = null;
      if (!url.hash) window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      await nextFrame();
      await nextFrame();
      await wait(80);

      /* 3. Reveal: the hill hangs from the top and retracts upward. */
      if (reduced) {
        await animate(1, 0, { duration: 0.25, onUpdate: (v) => (canvas.style.opacity = String(v)) });
      } else {
        await animate(1, 0, { duration: REVEAL_S, ease: EASE, onUpdate: (p) => frame(p, true) });
      }

      canvas.style.display = "none";
      canvas.style.pointerEvents = "none";
      busy.current = false;
    },
    [router]
  );

  const navigate = useCallback(
    (href: string) => {
      const url = new URL(href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname === window.location.pathname) {
        router.push(href);
        return;
      }
      run(url);
    },
    [router, run]
  );

  /* Intercept internal link clicks before Next's Link handles them. */
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a) return;
      const raw = a.getAttribute("href");
      if (!raw || raw.startsWith("#") || a.hasAttribute("download")) return;
      if (a.target && a.target !== "_self") return;
      if (a.hasAttribute("data-no-transition")) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname === window.location.pathname) return;

      e.preventDefault(); // Next's Link sees this and skips its own navigation
      if (!busy.current) run(url);
    };
    const onMove = (e: PointerEvent) => {
      pointerX.current = e.clientX;
    };
    window.addEventListener("click", onClick, true);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("click", onClick, true);
      window.removeEventListener("pointermove", onMove);
    };
  }, [run]);

  return (
    <PageTransitionContext.Provider value={{ navigate }}>
      {children}
      <canvas
        ref={canvasRef}
        aria-hidden
        className="fixed z-[9000]"
        style={{ display: "none", top: -PAD, left: -PAD, pointerEvents: "none" }}
      />
    </PageTransitionContext.Provider>
  );
}
