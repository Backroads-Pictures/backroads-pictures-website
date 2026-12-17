"use client";

import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from "react";
import { useTheme } from "@/lib/theme";
import coastlines from "@/data/coastlines.json";
import type { ImpactPlace } from "@/data/impact";

/*
 * A quiet globe for the Impact page: the About page's line-drawn coastlines,
 * already whole, turning slowly on its own, with a small tag on each place our
 * films have worked. Only the near side shows; tags fade as they turn away.
 *
 * Drag it to turn it (sideways only on touch, so the page still scrolls); let
 * go and it glides back to its own pace. It slows to a stop under the mouse so
 * the tags are easy to click: each one jumps to its film further down the page.
 *
 * three.js is fetched only when the globe nears the screen, the loop runs only
 * while it's on screen, and with reduced motion it holds still unless dragged.
 */

const R = 1.5;
const TILT = 0.32; // lean the north pole toward the viewer a touch
const SPIN = 0.06; // radians per second: one turn in about 1¾ minutes
const DRAG_START = 5; // px a press must travel before it counts as a drag, not a click
const TILT_MIN = -0.35;
const TILT_MAX = 1.0;
const COASTLINES = coastlines as number[][];

const COLORS = {
  light: { line: 0x283618, dot: 0xbc6c25, bg: 0xede5d5 },
  dark: { line: 0xebe4d9, dot: 0xdda15e, bg: 0x000000 },
};

function xyz(lat: number, lng: number, r: number): [number, number, number] {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  return [-r * Math.sin(phi) * Math.cos(theta), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(theta)];
}

/* Line segments along a lat/lng polyline, split so long hops follow the curve */
function segments(pts: [number, number][], out: number[]) {
  for (let i = 0; i < pts.length - 1; i++) {
    const [la, lo] = pts[i];
    const lb = pts[i + 1][0];
    let lo2 = pts[i + 1][1];
    if (lo2 - lo > 180) lo2 -= 360;
    if (lo - lo2 > 180) lo2 += 360;
    const steps = Math.max(1, Math.ceil(Math.hypot(lb - la, lo2 - lo) / 2));
    for (let s = 0; s < steps; s++) {
      out.push(...xyz(la + ((lb - la) * s) / steps, lo + ((lo2 - lo) * s) / steps, R));
      out.push(...xyz(la + ((lb - la) * (s + 1)) / steps, lo + ((lo2 - lo) * (s + 1)) / steps, R));
    }
  }
}

export default function ImpactGlobe({ places }: { places: ImpactPlace[] }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tagRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const draggedRef = useRef(false); // the last press turned the globe: swallow its click
  const [near, setNear] = useState(false);
  const [ready, setReady] = useState(false);
  const theme = useTheme();

  /* Start loading three.js once the globe is within a screen or two */
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "100% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!near) return;
    let disposed = false;
    let cleanup = () => {};

    import("three").then((THREE) => {
      const canvas = canvasRef.current;
      const wrap = wrapRef.current;
      if (disposed || !canvas || !wrap) return;
      const c = COLORS[theme];

      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
      } catch {
        return; // no WebGL: the tags' list below the globe still names every place
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
      camera.position.z = 6;

      const globe = new THREE.Group();
      globe.rotation.x = TILT;
      scene.add(globe);

      // A sphere in the page colour hides the far side's lines
      const occluder = new THREE.Mesh(
        new THREE.SphereGeometry(R * 0.995, 64, 48),
        new THREE.MeshBasicMaterial({ color: c.bg })
      );
      globe.add(occluder);

      const coast: number[] = [];
      for (const flat of COASTLINES) {
        const pts: [number, number][] = [];
        for (let i = 0; i < flat.length; i += 2) pts.push([flat[i + 1], flat[i]]);
        segments(pts, coast);
      }
      const coastGeom = new THREE.BufferGeometry();
      coastGeom.setAttribute("position", new THREE.Float32BufferAttribute(coast, 3));
      const coastMat = new THREE.LineBasicMaterial({ color: c.line, transparent: true, opacity: 0.85 });
      globe.add(new THREE.LineSegments(coastGeom, coastMat));

      const grid: number[] = [];
      for (let lat = -60; lat <= 60; lat += 30) {
        const ring: [number, number][] = [];
        for (let lng = -180; lng <= 180; lng += 4) ring.push([lat, lng]);
        segments(ring, grid);
      }
      for (let lng = -180; lng < 180; lng += 30) {
        const mer: [number, number][] = [];
        for (let lat = -80; lat <= 80; lat += 4) mer.push([lat, lng]);
        segments(mer, grid);
      }
      const gridGeom = new THREE.BufferGeometry();
      gridGeom.setAttribute("position", new THREE.Float32BufferAttribute(grid, 3));
      const gridMat = new THREE.LineBasicMaterial({ color: c.line, transparent: true, opacity: 0.12 });
      globe.add(new THREE.LineSegments(gridGeom, gridMat));

      // The globe's edge: a circle facing the viewer
      const limb: InstanceType<typeof THREE.Vector3>[] = [];
      for (let i = 0; i <= 160; i++) {
        const a = (i / 160) * Math.PI * 2;
        limb.push(new THREE.Vector3(Math.cos(a) * R, Math.sin(a) * R, 0));
      }
      const limbGeom = new THREE.BufferGeometry().setFromPoints(limb);
      const limbMat = new THREE.LineBasicMaterial({ color: c.line, transparent: true, opacity: 0.35 });
      scene.add(new THREE.Line(limbGeom, limbMat));

      // Dots on each place (round sprites, a fixed size on screen)
      const dotTex = (() => {
        const cv = document.createElement("canvas");
        cv.width = cv.height = 64;
        const g = cv.getContext("2d")!;
        g.beginPath();
        g.arc(32, 32, 28, 0, Math.PI * 2);
        g.fillStyle = "#fff";
        g.fill();
        return new THREE.CanvasTexture(cv);
      })();
      const anchors = places.map((p) => new THREE.Vector3(...xyz(p.lat, p.lng, R * 1.003)));
      const dotGeom = new THREE.BufferGeometry().setFromPoints(anchors);
      const dotMat = new THREE.PointsMaterial({
        color: c.dot,
        size: 9,
        sizeAttenuation: false,
        map: dotTex,
        transparent: true,
        alphaTest: 0.5,
      });
      globe.add(new THREE.Points(dotGeom, dotMat));

      let w = 0;
      let h = 0;
      const resize = () => {
        w = wrap.clientWidth;
        h = wrap.clientHeight;
        renderer.setSize(w, h, false);
        const aspect = w / h;
        const size = R * 2 * 1.12;
        const half = aspect >= 1 ? size / 2 : size / 2 / aspect;
        camera.left = -half * aspect;
        camera.right = half * aspect;
        camera.top = half;
        camera.bottom = -half;
        camera.updateProjectionMatrix();
      };

      /* Place each tag over its dot; fade it as the dot turns toward the edge */
      const v = new THREE.Vector3();
      const labelW: number[] = [];
      const placeTags = () => {
        globe.updateMatrixWorld();
        // Read layout once, before any tag moves (no reflow per tag)
        const wrapLeft = wrap.getBoundingClientRect().left;
        const vw = window.innerWidth;
        const spots = anchors.map((a, i) => {
          v.copy(a).applyMatrix4(globe.matrixWorld);
          const facing = v.z / R; // 1 = facing us, 0 = on the edge
          v.project(camera);
          return { i, facing, x: ((v.x + 1) / 2) * w, y: ((1 - v.y) / 2) * h };
        });
        // Tags nearest the middle of the globe go first; any that would overlap one
        // already placed stay hidden until the globe turns them apart
        spots.sort((a, b) => b.facing - a.facing);
        const placed: [number, number, number, number][] = [];
        for (const { i, facing, x, y } of spots) {
          const tag = tagRefs.current[i];
          const label = tag?.firstElementChild as HTMLElement | null;
          if (!tag || !label) continue;
          if (!labelW[i]) labelW[i] = label.offsetWidth;
          const lw = labelW[i];
          // Keep the tag on screen: flip it to the other side of its dot near an edge
          const wantLeft = places[i].side === "left";
          const left = wrapLeft + x;
          const onLeft = wantLeft ? left - lw - 12 >= 4 : left + lw + 12 > vw - 4;
          const x0 = onLeft ? x - 10 - lw : x + 10;
          const box: [number, number, number, number] = [x0 - 3, y - 10, x0 + lw + 3, y + 10];
          const clash = placed.some((p) => box[0] < p[2] && box[2] > p[0] && box[1] < p[3] && box[3] > p[1]);
          const o = Math.min(1, Math.max(0, (facing - 0.15) / 0.25));
          if (!clash && o > 0) placed.push(box);
          tag.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
          // A clash fades the tag out (CSS transition); turning away hides it outright
          tag.style.opacity = clash ? "0" : o.toFixed(2);
          tag.style.visibility = o > 0 ? "visible" : "hidden";
          tag.style.pointerEvents = !clash && o > 0.5 ? "auto" : "none";
          label.style.left = onLeft ? "auto" : "10px";
          label.style.right = onLeft ? "10px" : "auto";
        }
      };

      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      // Start over the Atlantic, Africa to the right; the Americas turn into view next
      globe.rotation.y = -1.2;

      let raf = 0;
      let last = performance.now();
      let onScreen = true;
      let vel = SPIN; // current turn speed, radians per second
      let dragging = false;
      let hovering = false;
      const frame = (now: number) => {
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        if (!dragging) {
          // Glide from a flick (or a stop under the mouse) back to the steady turn
          const target = hovering ? 0 : SPIN;
          vel = target + (vel - target) * Math.exp(-dt * 2.2);
          globe.rotation.y += vel * dt;
        }
        renderer.render(scene, camera);
        placeTags();
        raf = onScreen && !document.hidden ? requestAnimationFrame(frame) : 0;
      };
      const play = () => {
        if (still || raf) return;
        last = performance.now();
        raf = requestAnimationFrame(frame);
      };
      const drawOnce = () => {
        renderer.render(scene, camera);
        placeTags();
      };

      /* Dragging: a press becomes a drag once it travels a few pixels; only then is
         the pointer captured, so a plain click still reaches the tag under it */
      let press: { id: number; x: number; y: number; t: number } | null = null;
      const onDown = (e: PointerEvent) => {
        if (e.button !== 0) return;
        press = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now() };
        draggedRef.current = false;
      };
      const onMove = (e: PointerEvent) => {
        if (!press || e.pointerId !== press.id) return;
        const dx = e.clientX - press.x;
        const dy = e.clientY - press.y;
        if (!dragging) {
          if (Math.hypot(dx, dy) < DRAG_START) return;
          dragging = true;
          draggedRef.current = true;
          wrap.setPointerCapture(e.pointerId);
          wrap.style.cursor = "grabbing";
        }
        const k = Math.PI / Math.max(w, 1); // dragging across the globe turns it half way
        const now = performance.now();
        const step = dx * k;
        globe.rotation.y += step;
        // Touch only turns it sideways (the page scrolls up and down)
        if (e.pointerType === "mouse") {
          globe.rotation.x = Math.min(TILT_MAX, Math.max(TILT_MIN, globe.rotation.x + dy * k));
        }
        const dtm = Math.max(1, now - press.t) / 1000;
        vel = 0.6 * vel + 0.4 * Math.max(-4, Math.min(4, step / dtm));
        press = { id: e.pointerId, x: e.clientX, y: e.clientY, t: now };
        if (still) drawOnce();
        else play();
      };
      const onUp = (e: PointerEvent) => {
        if (!press || e.pointerId !== press.id) return;
        // A drag that paused before letting go doesn't fling
        if (performance.now() - press.t > 80) vel = 0;
        press = null;
        if (dragging) {
          dragging = false;
          wrap.style.cursor = "";
          if (wrap.hasPointerCapture(e.pointerId)) wrap.releasePointerCapture(e.pointerId);
        }
      };
      const onEnter = (e: PointerEvent) => {
        if (e.pointerType === "mouse") hovering = true;
      };
      const onLeave = (e: PointerEvent) => {
        if (e.pointerType === "mouse") hovering = false;
      };
      wrap.addEventListener("pointerdown", onDown);
      wrap.addEventListener("pointermove", onMove);
      wrap.addEventListener("pointerup", onUp);
      wrap.addEventListener("pointercancel", onUp);
      wrap.addEventListener("pointerenter", onEnter);
      wrap.addEventListener("pointerleave", onLeave);

      resize();
      drawOnce();
      setReady(true);
      play();

      const io = new IntersectionObserver(([e]) => {
        onScreen = e.isIntersecting;
        if (onScreen) play();
      });
      io.observe(wrap);
      const onVis = () => !document.hidden && onScreen && play();
      document.addEventListener("visibilitychange", onVis);
      const ro = new ResizeObserver(() => {
        labelW.length = 0;
        resize();
        drawOnce();
      });
      ro.observe(wrap);

      cleanup = () => {
        cancelAnimationFrame(raf);
        wrap.removeEventListener("pointerdown", onDown);
        wrap.removeEventListener("pointermove", onMove);
        wrap.removeEventListener("pointerup", onUp);
        wrap.removeEventListener("pointercancel", onUp);
        wrap.removeEventListener("pointerenter", onEnter);
        wrap.removeEventListener("pointerleave", onLeave);
        io.disconnect();
        ro.disconnect();
        document.removeEventListener("visibilitychange", onVis);
        [coastGeom, gridGeom, limbGeom, dotGeom, occluder.geometry].forEach((g) => g.dispose());
        [coastMat, gridMat, limbMat, dotMat, occluder.material as InstanceType<typeof THREE.Material>].forEach((m) =>
          m.dispose()
        );
        dotTex.dispose();
        renderer.dispose();
      };
    });

    return () => {
      disposed = true;
      cleanup();
    };
  }, [near, theme, places]);

  /* Jump to the place's film on this page */
  const go = (e: ReactMouseEvent<HTMLAnchorElement>, href?: string) => {
    if (!href?.startsWith("#")) return;
    e.preventDefault();
    const target = document.getElementById(href.slice(1));
    if (!target) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Land below the fixed header (the target's scroll-margin)
    const top = target.getBoundingClientRect().top + window.scrollY - (parseFloat(getComputedStyle(target).scrollMarginTop) || 0);
    history.replaceState(null, "", href);
    // Open the film's row in the index once the page has arrived there (a row
    // opening mid-way would stop the smooth scroll short)
    const open = () => window.dispatchEvent(new CustomEvent("impact:open", { detail: href }));
    if (still) {
      window.scrollTo({ top });
      open();
      return;
    }
    let done = false;
    const arrive = () => {
      if (done) return;
      done = true;
      window.removeEventListener("scrollend", arrive);
      open();
    };
    window.addEventListener("scrollend", arrive);
    window.setTimeout(arrive, 1400);
    window.scrollTo({ top, behavior: "smooth" });
  };

  return (
    <div
      ref={wrapRef}
      className="relative mx-auto aspect-square w-full max-w-[820px] cursor-grab touch-pan-y select-none"
      onClickCapture={(e) => {
        // The click that ends a drag isn't a click on a tag
        if (draggedRef.current) {
          e.preventDefault();
          e.stopPropagation();
          draggedRef.current = false;
        }
      }}
    >
      <canvas
        ref={canvasRef}
        className={`absolute inset-0 h-full w-full transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"}`}
        aria-hidden
      />
      {/* Tags: positioned from the globe each frame; each one links to its film.
          Keyboard and screen readers use the list below instead. */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        {places.map((p, i) => (
          <a
            key={p.name}
            ref={(el) => {
              tagRefs.current[i] = el;
            }}
            href={p.href}
            tabIndex={-1}
            draggable={false}
            onClick={(e) => go(e, p.href)}
            className="group absolute left-0 top-0 cursor-pointer will-change-transform transition-opacity duration-500 hover:z-10"
            style={{ visibility: "hidden", pointerEvents: "none" }}
          >
            <span
              className="absolute top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-brand-bg/85 px-2 py-0.5 text-[10px] md:text-[11px] uppercase tracking-[0.12em] text-brand-green shadow-[0_1px_4px_rgba(0,0,0,0.08)] transition-colors duration-200 group-hover:bg-brand-green group-hover:text-brand-bg"
              style={p.side === "left" ? { right: 10 } : { left: 10 }}
            >
              {p.name}
              <span className="hidden group-hover:inline"> · {p.film} &rarr;</span>
            </span>
            {/* A target over the dot itself */}
            <span className="absolute -left-3 -top-3 h-6 w-6 rounded-full" />
          </a>
        ))}
      </div>
      {/* Every place, for keyboards, screen readers and anyone without WebGL;
          it shows itself when a link in it has focus */}
      <ul className="sr-only focus-within:not-sr-only focus-within:absolute focus-within:inset-x-0 focus-within:bottom-0 focus-within:flex focus-within:flex-wrap focus-within:justify-center focus-within:gap-2">
        {places.map((p) => (
          <li key={p.name}>
            <a
              href={p.href}
              onClick={(e) => go(e, p.href)}
              className="inline-block rounded-full bg-brand-bg px-2.5 py-1 text-[11px] uppercase tracking-[0.12em] text-brand-green focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-green"
            >
              {p.name}: {p.film}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
