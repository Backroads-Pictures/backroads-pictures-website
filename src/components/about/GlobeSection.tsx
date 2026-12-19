"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { useTheme } from "@/lib/theme";
import * as THREE from "three";
import coastlines from "@/data/coastlines.json";
import { GLOBE_STORIES, SHOOTING_LOCATIONS } from "@/data/locations";
import NumberTicker from "@/components/fancy/NumberTicker";

// ─── Shooting locations (shared with the "Born in Alaska" word stream) ───
const LOCATIONS = SHOOTING_LOCATIONS;

const GLOBE_RADIUS = 1.5;
const LINE_DOT_SPAN = 0.9; // share of the page width the dots spread across before the globe forms

// ─── Coastlines ───
// Natural Earth 1:50m land (public domain), simplified to ~0.2° and stored as
// flat [lng, lat, lng, lat, …] polylines. Regenerate from world-atlas if needed.
const COASTLINES = coastlines as number[][];

// ─── Utilities ───
function latLngToXYZ(lat: number, lng: number, r: number): [number, number, number] {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  return [
    -r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta),
  ];
}

function easeInOutQuart(t: number): number {
  return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
}

// ─── Brand colors (RGB 0-1) ───
const COLOR_OUTLINE = [40 / 255, 54 / 255, 24 / 255];  // Mallard Green #283618
const COLOR_OUTLINE_DARK = [235 / 255, 228 / 255, 217 / 255]; // Flour #ebe4d9, for the dark view
const COLOR_MARKER = [188 / 255, 108 / 255, 37 / 255]; // Bourbon #bc6c25
const OUTLINE_ALPHA = 1.0;

// ─── Shaders ───
// Morphing happens on the GPU: every vertex has a "line" position (aLine) and a
// "globe" position (position); uT blends between them as you scroll.
// Once the globe has formed, anything on the far side is hidden so only the
// front hemisphere reads — the near-limb fade keeps the edge soft.
const DEPTH_FADE = `
  float depthFade(float depth, float t) {
    float far = mix(7.5, 5.62, t);
    float near = mix(6.0, 5.05, t);
    return smoothstep(far, near, depth);
  }
`;

// The globe spins on its own axis in the shader, so the flat line is never
// rotated (it stays straight and spread across the page while you scroll back).
const MORPH = `
  uniform float uT;
  uniform float uRotY;
  uniform float uSpread;
  vec3 morph(vec3 lineP, vec3 globeP) {
    float c = cos(uRotY), s = sin(uRotY);
    vec3 spun = vec3(c * globeP.x + s * globeP.z, globeP.y, -s * globeP.x + c * globeP.z);
    return mix(vec3(lineP.x * uSpread, lineP.yz), spun, uT);
  }
`;

const LINE_VERT = `
  attribute vec3 aLine;
  attribute vec3 aColor;
  attribute float aAlpha;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vDepth;
  ${MORPH}
  void main() {
    vColor = aColor;
    vAlpha = aAlpha;
    vec4 mv = modelViewMatrix * vec4(morph(aLine, position), 1.0);
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;

const LINE_FRAG = `
  uniform float uT;
  uniform float uOpacity;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vDepth;
  ${DEPTH_FADE}
  void main() {
    gl_FragColor = vec4(vColor, vAlpha * uOpacity * depthFade(vDepth, uT));
  }
`;

const POINT_VERT = `
  attribute vec3 aLine;
  attribute float aSize;
  attribute vec3 aColor;
  attribute float aAlpha;
  uniform float uPixelRatio;
  uniform float uLineSize;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vDepth;
  ${MORPH}
  void main() {
    vColor = aColor;
    vAlpha = aAlpha;
    vec4 mv = modelViewMatrix * vec4(morph(aLine, position), 1.0);
    vDepth = -mv.z;
    // Dots shrink on narrow screens while in a line so they never overlap
    gl_PointSize = mix(uLineSize, aSize * 3.5, uT) * uPixelRatio;
    gl_Position = projectionMatrix * mv;
  }
`;

const POINT_FRAG = `
  uniform float uT;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vDepth;
  ${DEPTH_FADE}
  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    // Crisp solid circle with tight anti-aliased edge
    float edge = smoothstep(0.5, 0.42, d);
    gl_FragColor = vec4(vColor, edge * vAlpha * depthFade(vDepth, uT));
  }
`;

// ─── Geometry builders ───
type Segments = { sphere: number[]; colors: number[]; alphas: number[] };

/** Add a lat/lng polyline as line segments on the sphere, subdividing long hops so they curve. */
function addPolyline(out: Segments, pts: [number, number][], color: number[], alpha: number) {
  for (let i = 0; i < pts.length - 1; i++) {
    const [latA, lngA] = pts[i];
    const [latB, lngBRaw] = pts[i + 1];
    let lngB = lngBRaw;
    if (lngB - lngA > 180) lngB -= 360; // cross the antimeridian the short way
    if (lngA - lngB > 180) lngB += 360;
    const dlat = latB - latA;
    const dlng = lngB - lngA;
    const steps = Math.max(1, Math.ceil(Math.hypot(dlat, dlng) / 2));
    for (let s = 0; s < steps; s++) {
      const a = latLngToXYZ(latA + (dlat * s) / steps, lngA + (dlng * s) / steps, GLOBE_RADIUS);
      const b = latLngToXYZ(latA + (dlat * (s + 1)) / steps, lngA + (dlng * (s + 1)) / steps, GLOBE_RADIUS);
      out.sphere.push(...a, ...b);
      out.colors.push(...color, ...color);
      out.alphas.push(alpha, alpha);
    }
  }
}

function generateCoastlines(color: number[]) {
  const out: Segments = { sphere: [], colors: [], alphas: [] };
  for (const flat of COASTLINES) {
    const pts: [number, number][] = [];
    for (let i = 0; i < flat.length; i += 2) pts.push([flat[i + 1], flat[i]]);
    addPolyline(out, pts, color, OUTLINE_ALPHA);
  }
  return out;
}

/** Faint latitude/longitude grid every 30°, drawn once the globe has formed. */
function generateGraticule(color: number[]) {
  const out: Segments = { sphere: [], colors: [], alphas: [] };
  for (let lat = -60; lat <= 60; lat += 30) {
    const ring: [number, number][] = [];
    for (let lng = -180; lng <= 180; lng += 4) ring.push([lat, lng]);
    addPolyline(out, ring, color, lat === 0 ? 1 : 0.7);
  }
  for (let lng = -180; lng < 180; lng += 30) {
    const meridian: [number, number][] = [];
    for (let lat = -80; lat <= 80; lat += 4) meridian.push([lat, lng]);
    addPolyline(out, meridian, color, 0.7);
  }
  return out;
}

/** Build a LineSegments mesh whose vertices morph from a flat line into the sphere.
 *  `flat`: true → starts as a line across the page (x in −0.5…0.5, scaled by uSpread);
 *  false → no line state (the mesh only fades in on the sphere). */
function morphingLines(seg: Segments, flat: boolean, opacity: number) {
  const count = seg.sphere.length / 3;
  const line = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    if (flat) line[i * 3] = i / Math.max(count - 1, 1) - 0.5;
  }
  const geom = new THREE.BufferGeometry();
  geom.setAttribute("position", new THREE.BufferAttribute(new Float32Array(seg.sphere), 3));
  geom.setAttribute("aLine", new THREE.BufferAttribute(line, 3));
  geom.setAttribute("aColor", new THREE.BufferAttribute(new Float32Array(seg.colors), 3));
  geom.setAttribute("aAlpha", new THREE.BufferAttribute(new Float32Array(seg.alphas), 1));
  const mat = new THREE.ShaderMaterial({
    vertexShader: LINE_VERT,
    fragmentShader: LINE_FRAG,
    uniforms: {
      uT: { value: 0 },
      uRotY: { value: 0 },
      uSpread: { value: 1 },
      uOpacity: { value: opacity },
    },
    transparent: true,
    depthWrite: false,
  });
  const mesh = new THREE.LineSegments(geom, mat);
  mesh.frustumCulled = false; // vertices travel outside the sphere's bounds while morphing
  return { mesh, geom, mat };
}

// ─── Three.js scene ───
function createGlobeScene(canvas: HTMLCanvasElement, outline: number[] = COLOR_OUTLINE) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  const pixelRatio = Math.min(window.devicePixelRatio, 2);
  renderer.setPixelRatio(pixelRatio);

  const scene = new THREE.Scene();
  const frustumSize = 4.2;
  const camera = new THREE.OrthographicCamera(
    -frustumSize / 2, frustumSize / 2,
    frustumSize / 2, -frustumSize / 2,
    0.1, 100
  );
  camera.position.z = 5.5;

  const group = new THREE.Group();
  scene.add(group);

  // ── Coastlines (morph from a line into the globe) ──
  const coast = morphingLines(generateCoastlines(outline), true, 1);
  group.add(coast.mesh);

  // ── Graticule (fades in once the globe has formed) ──
  const grid = morphingLines(generateGraticule(outline), false, 0);
  group.add(grid.mesh);

  // ── Globe edge (screen-facing circle, not rotated with the globe) ──
  const limbPts: THREE.Vector3[] = [];
  for (let i = 0; i <= 160; i++) {
    const a = (i / 160) * Math.PI * 2;
    limbPts.push(new THREE.Vector3(Math.cos(a) * GLOBE_RADIUS, Math.sin(a) * GLOBE_RADIUS, 0));
  }
  const limbGeom = new THREE.BufferGeometry().setFromPoints(limbPts);
  const limbMat = new THREE.LineBasicMaterial({
    color: new THREE.Color(outline[0], outline[1], outline[2]),
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  scene.add(new THREE.Line(limbGeom, limbMat));

  // ── Location markers (dots) ──
  const markerCount = LOCATIONS.length;
  const markerSphere = new Float32Array(markerCount * 3);
  const markerLine = new Float32Array(markerCount * 3);
  const markerColors = new Float32Array(markerCount * 3);
  const markerAlphas = new Float32Array(markerCount).fill(1);
  const markerSizes = new Float32Array(markerCount).fill(3);
  // Evenly spaced across the page, ordered west → east as seen when the globe
  // forms (Americas in the middle), so each dot drops roughly straight to its place.
  const ordered = [...LOCATIONS].sort(
    (a, b) => ((a.lng + 270) % 360) - ((b.lng + 270) % 360)
  );
  ordered.forEach((l, i) => {
    const [x, y, z] = latLngToXYZ(l.lat, l.lng, GLOBE_RADIUS * 1.002);
    markerSphere.set([x, y, z], i * 3);
    markerLine[i * 3] = i / Math.max(markerCount - 1, 1) - 0.5;
    markerColors.set(COLOR_MARKER, i * 3);
  });
  const markerGeom = new THREE.BufferGeometry();
  markerGeom.setAttribute("position", new THREE.BufferAttribute(markerSphere, 3));
  markerGeom.setAttribute("aLine", new THREE.BufferAttribute(markerLine, 3));
  markerGeom.setAttribute("aColor", new THREE.BufferAttribute(markerColors, 3));
  markerGeom.setAttribute("aAlpha", new THREE.BufferAttribute(markerAlphas, 1));
  markerGeom.setAttribute("aSize", new THREE.BufferAttribute(markerSizes, 1));
  const markerMat = new THREE.ShaderMaterial({
    vertexShader: POINT_VERT,
    fragmentShader: POINT_FRAG,
    uniforms: {
      uT: { value: 0 },
      uRotY: { value: 0 },
      uSpread: { value: 1 },
      uPixelRatio: { value: pixelRatio },
      uLineSize: { value: 10.5 },
    },
    transparent: true,
    depthWrite: false,
  });
  const markers = new THREE.Points(markerGeom, markerMat);
  markers.frustumCulled = false;
  group.add(markers);

  let rotation = 0; // Americas face the viewer first
  let paused = false; // held still while a place's film is open
  let viewW = 1;
  let viewH = 1;
  const v = new THREE.Vector3();

  function resize(w: number, h: number) {
    viewW = w;
    viewH = h;
    renderer.setSize(w, h, false);
    const aspect = w / h;
    // On narrow (phone) screens, zoom out so the whole globe fits the width
    const size = Math.max(frustumSize, (GLOBE_RADIUS * 2 * 1.1) / aspect);
    camera.left = (-size * aspect) / 2;
    camera.right = (size * aspect) / 2;
    camera.top = size / 2;
    camera.bottom = -size / 2;
    camera.updateProjectionMatrix();

    // Line state: coastline runs edge to edge, dots spread across ~90% of the page
    const viewWidth = size * aspect;
    coast.mat.uniforms.uSpread.value = viewWidth * 1.02;
    markerMat.uniforms.uSpread.value = viewWidth * LINE_DOT_SPAN;
    const gapPx = (w * LINE_DOT_SPAN) / Math.max(markerCount - 1, 1);
    markerMat.uniforms.uLineSize.value = Math.min(10.5, gapPx * 0.6);
  }

  function update(progress: number, delta: number) {
    const t = easeInOutQuart(progress);
    const formed = Math.min(1, Math.max(0, (t - 0.65) / 0.35)); // 0 → 1 over the last stretch

    coast.mat.uniforms.uT.value = t;
    grid.mat.uniforms.uT.value = t;
    grid.mat.uniforms.uOpacity.value = 0.13 * formed;
    markerMat.uniforms.uT.value = t;
    limbMat.opacity = 0.45 * formed;

    // Tilt grows with progress
    group.rotation.x = 0.2 * t;
    group.rotation.z = -0.08 * t;

    // Spin on its own axis once the globe is mostly formed
    if (t > 0.4 && !paused) {
      const speed = 0.12 * Math.min(1, (t - 0.4) * 2.5);
      rotation = (rotation + delta * speed) % (Math.PI * 2);
    }
    coast.mat.uniforms.uRotY.value = rotation;
    grid.mat.uniforms.uRotY.value = rotation;
    markerMat.uniforms.uRotY.value = rotation;

    renderer.render(scene, camera);
  }

  /* Where a place on the formed globe sits on screen (CSS px within the
     canvas), and how squarely it faces the viewer (1 = dead centre, ≤ 0 =
     round the back). Follows the same spin as the shader. */
  function project(lat: number, lng: number) {
    const [x, y, z] = latLngToXYZ(lat, lng, GLOBE_RADIUS * 1.002);
    const c = Math.cos(rotation);
    const s = Math.sin(rotation);
    v.set(c * x + s * z, y, -s * x + c * z);
    group.updateMatrixWorld();
    v.applyMatrix4(group.matrixWorld);
    const facing = v.z / GLOBE_RADIUS;
    v.project(camera);
    return { x: ((v.x + 1) / 2) * viewW, y: ((1 - v.y) / 2) * viewH, facing };
  }

  function setPaused(p: boolean) {
    paused = p;
  }

  function dispose() {
    coast.geom.dispose();
    coast.mat.dispose();
    grid.geom.dispose();
    grid.mat.dispose();
    limbGeom.dispose();
    limbMat.dispose();
    markerGeom.dispose();
    markerMat.dispose();
    renderer.dispose();
  }

  return { resize, update, dispose, project, setPaused };
}

// ─── React component ───
export default function GlobeSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<ReturnType<typeof createGlobeScene> | null>(null);
  const progressRef = useRef(0);
  const rafRef = useRef(0);
  const lastTimeRef = useRef(0);
  const [labelsVisible, setLabelsVisible] = useState(false);

  const inViewRef = useRef(false);
  const kickRef = useRef<() => void>(() => {});
  const dark = useTheme() === "dark";

  // The places that open a film: their dots follow the spinning globe
  const dotRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const overlayRef = useRef<HTMLDivElement>(null);
  const [openStory, setOpenStory] = useState<number | null>(null);
  const [cardAt, setCardAt] = useState<{ x: number; y: number; left: boolean } | null>(null);
  const placeStories = useCallback(() => {
    const globe = sceneRef.current;
    if (!globe) return;
    const formed = progressRef.current > 0.72;
    GLOBE_STORIES.forEach((st, i) => {
      const el = dotRefs.current[i];
      if (!el) return;
      const { x, y, facing } = globe.project(st.lat, st.lng);
      const o = formed ? Math.max(0, Math.min(1, (facing - 0.3) / 0.2)) : 0;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      el.style.opacity = String(o);
      el.style.pointerEvents = o > 0.5 ? "auto" : "none";
      el.tabIndex = o > 0.5 ? 0 : -1;
    });
  }, []);

  const openAt = useCallback((i: number) => {
    const globe = sceneRef.current;
    const box = overlayRef.current;
    if (!globe || !box) return;
    const { x, y } = globe.project(GLOBE_STORIES[i].lat, GLOBE_STORIES[i].lng);
    setCardAt({ x, y, left: x > box.clientWidth - 300 });
    setOpenStory(i);
  }, []);

  // Hold the globe still while a film is open; close on Escape or a tap elsewhere
  useEffect(() => {
    sceneRef.current?.setPaused(openStory !== null);
    if (openStory === null) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenStory(null);
    const away = (e: PointerEvent) => {
      if (!(e.target as Element).closest?.("[data-globe-story]")) setOpenStory(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", away);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", away);
    };
  }, [openStory]);

  const handleScroll = useCallback(() => {
    if (!sectionRef.current || !inViewRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const vh = window.innerHeight;
    const range = rect.height - vh;
    if (range <= 0) return;
    const p = Math.max(0, Math.min(1, -rect.top / range));
    if (p === progressRef.current) return;
    progressRef.current = p;
    setLabelsVisible(p > 0.7);
    if (p <= 0.7) setOpenStory(null); // scrolled back off the globe: close any open film
    kickRef.current();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    /* Building the globe (WebGL setup + every coastline) is heavy, so it waits
       until the section is about a screen away and the phone has a spare
       moment, rather than landing in the middle of the page transition. */
    let globe: ReturnType<typeof createGlobeScene> | null = null;
    let disposed = false;

    const container = canvas.parentElement!;
    let size = "";
    const onResize = () => {
      if (!globe) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      /* Phones fire resize whenever the address bar slides in or out while
         scrolling; the section's size doesn't change then, so skip the
         (expensive) canvas reallocation */
      if (`${w}x${h}` === size) return;
      size = `${w}x${h}`;
      canvas.width = w * Math.min(window.devicePixelRatio, 2);
      canvas.height = h * Math.min(window.devicePixelRatio, 2);
      globe.resize(w, h);
      globe.update(progressRef.current, 0);
      placeStories();
    };
    window.addEventListener("resize", onResize);

    // Draw only while the section is on screen. While the globe is spinning it
    // needs every frame; before it forms, only when the scroll position moves.
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lastDrawn = -1;
    const loop = (now: number) => {
      rafRef.current = 0;
      if (!inViewRef.current || !globe) return;
      const delta = Math.min((now - lastTimeRef.current) / 1000, 0.1);
      lastTimeRef.current = now;
      const p = progressRef.current;
      const spinning = !reduced && easeInOutQuart(p) > 0.4; // the spin threshold in update()
      if (spinning || p !== lastDrawn) {
        globe.update(p, reduced ? 0 : delta);
        lastDrawn = p;
        placeStories();
      }
      if (spinning) rafRef.current = requestAnimationFrame(loop);
    };
    const kick = () => {
      if (rafRef.current || !inViewRef.current || !globe) return;
      lastTimeRef.current = performance.now();
      rafRef.current = requestAnimationFrame(loop);
    };
    kickRef.current = kick;

    const build = () => {
      if (globe || disposed) return;
      globe = createGlobeScene(canvas, dark ? COLOR_OUTLINE_DARK : COLOR_OUTLINE);
      sceneRef.current = globe;
      onResize();
      lastDrawn = -1;
      kick();
    };
    const idle = (cb: () => void) => {
      if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(cb, { timeout: 400 });
      else setTimeout(cb, 60); // Safari has no idle callback
    };
    const near = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        near.disconnect();
        idle(build);
      },
      { rootMargin: "100% 0px" },
    );
    near.observe(section);

    const io = new IntersectionObserver(
      ([e]) => {
        inViewRef.current = e.isIntersecting;
        if (e.isIntersecting) {
          build(); // scrolled straight to it before the idle build ran
          handleScroll();
          lastDrawn = -1;
          kick();
        }
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(section);

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      disposed = true;
      near.disconnect();
      io.disconnect();
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", handleScroll);
      globe?.dispose();
      sceneRef.current = null;
    };
  }, [handleScroll, dark, placeStories]);

  return (
    <section
      ref={sectionRef}
      className="relative bg-brand-bg"
      style={{ height: "250vh" }}
    >
      <div className="sticky top-0 h-svh flex flex-col items-center justify-center overflow-hidden">
        {/* Title */}
        <div
          className="absolute top-24 left-0 right-0 text-center z-10 transition-opacity duration-700"
          style={{ opacity: labelsVisible ? 1 : 0 }}
        >
          <p className="text-[12px] uppercase tracking-[0.14em] text-brand-text-muted">
            Explore our filming locations
          </p>
        </div>

        {/* Canvas */}
        <div className="w-full h-full relative">
          <canvas
            ref={canvasRef}
            className="w-full h-full block"
            style={{ background: "transparent" }}
          />

          {/* The places that open a film, riding on the globe */}
          <div ref={overlayRef} className="pointer-events-none absolute inset-0 z-10" aria-hidden={!labelsVisible}>
            {GLOBE_STORIES.map((st, i) => (
              <button
                key={st.title}
                ref={(el) => {
                  dotRefs.current[i] = el;
                }}
                type="button"
                data-globe-story
                aria-label={`${st.title}, ${st.place}`}
                aria-expanded={openStory === i}
                tabIndex={-1}
                onPointerEnter={(e) => e.pointerType === "mouse" && openAt(i)}
                onClick={() => (openStory === i ? setOpenStory(null) : openAt(i))}
                onFocus={() => openAt(i)}
                className="group absolute left-0 top-0 -ml-4 -mt-4 grid h-8 w-8 place-items-center opacity-0"
                style={{ pointerEvents: "none" }}
              >
                <span
                  aria-hidden
                  className={`absolute h-7 w-7 rounded-full border border-[#bc6c25]/60 transition-transform duration-300 ${
                    openStory === i ? "scale-100" : "scale-50 group-hover:scale-100"
                  }`}
                />
                {/* A slow ping marks the places that open a film */}
                <span aria-hidden className="absolute h-3 w-3 rounded-full bg-[#bc6c25]/50 motion-safe:animate-[ping_2.4s_cubic-bezier(0,0,0.2,1)_infinite]" />
                <span aria-hidden className="relative h-2.5 w-2.5 rounded-full bg-[#bc6c25] ring-2 ring-brand-bg" />
              </button>
            ))}

            {/* The film for the chosen place: beside its dot, or across the top on phones */}
            {openStory !== null && cardAt && (
              <div
                data-globe-story
                role="dialog"
                aria-label={GLOBE_STORIES[openStory].title}
                className={`pointer-events-auto absolute left-1/2 top-24 w-[min(20rem,calc(100vw-3rem))] -translate-x-1/2 bg-brand-bg shadow-[0_18px_50px_-20px_rgba(0,0,0,0.45)] ring-1 ring-brand-green/10 sm:w-64 sm:translate-x-0 sm:[left:var(--x)] sm:[top:var(--y)] ${
                  cardAt.left ? "sm:-ml-[17rem]" : "sm:ml-5"
                } sm:-mt-24`}
                style={{ ["--x" as string]: `${cardAt.x}px`, ["--y" as string]: `${cardAt.y}px` }}
                onPointerLeave={(e) => e.pointerType === "mouse" && setOpenStory(null)}
              >
                <div className="relative aspect-video overflow-hidden bg-brand-card">
                  <Image
                    src={GLOBE_STORIES[openStory].image}
                    alt=""
                    fill
                    sizes="320px"
                    className="object-cover"
                  />
                </div>
                <div className="px-4 pb-4 pt-3">
                  <p className="text-[10px] uppercase tracking-[0.14em] text-brand-text-muted">
                    {GLOBE_STORIES[openStory].place}
                  </p>
                  <p className="mt-1 text-[17px] font-medium leading-snug tracking-[-0.01em] text-brand-green">
                    {GLOBE_STORIES[openStory].title}
                  </p>
                  <Link
                    href={GLOBE_STORIES[openStory].href}
                    className="mt-3 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-brand-green"
                  >
                    Watch the film <span aria-hidden>&rarr;</span>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* The same films as a plain list, for keyboards and screen readers */}
        <ul className="sr-only">
          {GLOBE_STORIES.map((st) => (
            <li key={st.title}>
              <Link href={st.href}>
                {st.title}, {st.place}
              </Link>
            </li>
          ))}
        </ul>

        {/* Stats */}
        <div
          className="absolute bottom-12 md:bottom-16 left-0 right-0 px-6 z-10 transition-all duration-1000 ease-out"
          style={{
            opacity: labelsVisible ? 1 : 0,
            transform: labelsVisible ? "translateY(0)" : "translateY(24px)",
          }}
        >
          <div className="max-w-3xl mx-auto flex justify-center gap-x-10 md:gap-x-16">
            {[
              { value: "7", label: "Continents" },
              { value: "150+", label: "Countries" },
              { value: "75+", label: "Languages" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl md:text-4xl font-bold text-brand-green font-[family-name:var(--font-anzeigen)]">
                  <NumberTicker value={stat.value} />
                </p>
                <p className="text-[11px] uppercase tracking-[0.2em] text-brand-text-muted mt-1 font-[family-name:var(--font-anzeigen)]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
