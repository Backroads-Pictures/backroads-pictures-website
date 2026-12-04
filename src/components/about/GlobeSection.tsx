"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import * as THREE from "three";
import coastlines from "@/data/coastlines.json";

// ─── Shooting locations ───
const LOCATIONS = [
  // ── US ──
  { name: "Alaska", lat: 64.2, lng: -152.5 },
  { name: "Hawaii", lat: 21.3, lng: -157.8 },
  { name: "Florida", lat: 25.8, lng: -80.2 },
  { name: "Tennessee", lat: 36.2, lng: -86.8 },
  { name: "California", lat: 34.1, lng: -118.2 },
  { name: "New York", lat: 40.7, lng: -74.0 },
  // ── Latin America (major countries, spaced out) ──
  { name: "Mexico", lat: 19.4, lng: -99.1 },
  { name: "Guatemala", lat: 14.6, lng: -90.5 },
  { name: "Costa Rica", lat: 9.9, lng: -84.1 },
  { name: "Panama", lat: 9.0, lng: -79.5 },
  { name: "Cuba", lat: 23.1, lng: -82.4 },
  { name: "Dominican Republic", lat: 18.5, lng: -69.9 },
  { name: "Colombia", lat: 4.7, lng: -74.1 },
  { name: "Venezuela", lat: 10.5, lng: -66.9 },
  { name: "Ecuador", lat: -0.2, lng: -78.5 },
  { name: "Peru", lat: -12.0, lng: -77.0 },
  { name: "Bolivia", lat: -16.5, lng: -68.1 },
  { name: "Brazil", lat: -15.8, lng: -47.9 },
  { name: "Chile", lat: -33.4, lng: -70.6 },
  { name: "Argentina", lat: -34.6, lng: -58.4 },
  { name: "Uruguay", lat: -34.9, lng: -56.2 },
  // ── Europe (well-spaced representatives) ──
  { name: "Iceland", lat: 64.1, lng: -21.9 },
  { name: "Ireland", lat: 53.3, lng: -6.3 },
  { name: "UK", lat: 51.5, lng: -0.1 },
  { name: "Portugal", lat: 38.7, lng: -9.1 },
  { name: "Spain", lat: 40.4, lng: -3.7 },
  { name: "France", lat: 48.9, lng: 2.3 },
  { name: "Germany", lat: 52.5, lng: 13.4 },
  { name: "Switzerland", lat: 46.9, lng: 7.4 },
  { name: "Italy", lat: 41.9, lng: 12.5 },
  { name: "Croatia", lat: 45.8, lng: 16.0 },
  { name: "Greece", lat: 37.9, lng: 23.7 },
  { name: "Turkey", lat: 41.0, lng: 28.9 },
  { name: "Romania", lat: 44.4, lng: 26.1 },
  { name: "Poland", lat: 52.2, lng: 21.0 },
  { name: "Ukraine", lat: 50.5, lng: 30.5 },
  { name: "Finland", lat: 60.2, lng: 24.9 },
  { name: "Sweden", lat: 59.3, lng: 18.1 },
  { name: "Norway", lat: 59.9, lng: 10.7 },
  { name: "Denmark", lat: 55.7, lng: 12.6 },
  // ── Africa ──
  { name: "Morocco", lat: 34.0, lng: -6.8 },
  { name: "Senegal", lat: 14.7, lng: -17.5 },
  { name: "Egypt", lat: 30.0, lng: 31.2 },
  { name: "Kenya", lat: -1.3, lng: 36.8 },
  { name: "Uganda", lat: 0.3, lng: 32.6 },
  { name: "Rwanda", lat: -1.9, lng: 29.9 },
  { name: "South Africa", lat: -33.9, lng: 18.4 },
  // ── South & Central Asia ──
  { name: "India", lat: 28.6, lng: 77.2 },
  { name: "Nepal", lat: 27.7, lng: 85.3 },
  { name: "Bhutan", lat: 27.5, lng: 89.6 },
  // ── Southeast Asia ──
  { name: "Vietnam", lat: 21.0, lng: 105.8 },
  { name: "Thailand", lat: 13.8, lng: 100.5 },
  { name: "Cambodia", lat: 11.6, lng: 104.9 },
  { name: "Indonesia", lat: -6.2, lng: 106.8 },
  // ── East Asia ──
  { name: "Japan", lat: 35.7, lng: 139.7 },
  { name: "Beijing", lat: 39.9, lng: 116.4 },
  { name: "Shanghai", lat: 31.2, lng: 121.5 },
  // ── Oceania ──
  { name: "Australia", lat: -33.9, lng: 151.2 },
  { name: "New Zealand", lat: -36.8, lng: 174.8 },
  // ── Pacific Islands ──
  { name: "Palau", lat: 7.5, lng: 134.6 },
  { name: "Vanuatu", lat: -17.7, lng: 168.3 },
  { name: "Fiji", lat: -18.1, lng: 178.0 },
  { name: "Cook Islands", lat: -21.2, lng: -159.8 },
  { name: "Tahiti", lat: -17.5, lng: -149.5 },
];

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
function createGlobeScene(canvas: HTMLCanvasElement) {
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
  const coast = morphingLines(generateCoastlines(COLOR_OUTLINE), true, 1);
  group.add(coast.mesh);

  // ── Graticule (fades in once the globe has formed) ──
  const grid = morphingLines(generateGraticule(COLOR_OUTLINE), false, 0);
  group.add(grid.mesh);

  // ── Globe edge (screen-facing circle, not rotated with the globe) ──
  const limbPts: THREE.Vector3[] = [];
  for (let i = 0; i <= 160; i++) {
    const a = (i / 160) * Math.PI * 2;
    limbPts.push(new THREE.Vector3(Math.cos(a) * GLOBE_RADIUS, Math.sin(a) * GLOBE_RADIUS, 0));
  }
  const limbGeom = new THREE.BufferGeometry().setFromPoints(limbPts);
  const limbMat = new THREE.LineBasicMaterial({
    color: new THREE.Color(COLOR_OUTLINE[0], COLOR_OUTLINE[1], COLOR_OUTLINE[2]),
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

  function resize(w: number, h: number) {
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
    if (t > 0.4) {
      const speed = 0.12 * Math.min(1, (t - 0.4) * 2.5);
      rotation = (rotation + delta * speed) % (Math.PI * 2);
    }
    coast.mat.uniforms.uRotY.value = rotation;
    grid.mat.uniforms.uRotY.value = rotation;
    markerMat.uniforms.uRotY.value = rotation;

    renderer.render(scene, camera);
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

  return { resize, update, dispose };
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

  const handleScroll = useCallback(() => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const vh = window.innerHeight;
    const range = rect.height - vh;
    if (range <= 0) return;
    const p = Math.max(0, Math.min(1, -rect.top / range));
    progressRef.current = p;
    setLabelsVisible(p > 0.7);
  }, []);

  useEffect(() => {
    if (!canvasRef.current) return;

    const globe = createGlobeScene(canvasRef.current);
    sceneRef.current = globe;

    const container = canvasRef.current.parentElement!;
    const onResize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      canvasRef.current!.width = w * Math.min(window.devicePixelRatio, 2);
      canvasRef.current!.height = h * Math.min(window.devicePixelRatio, 2);
      globe.resize(w, h);
    };
    onResize();
    window.addEventListener("resize", onResize);

    lastTimeRef.current = performance.now();
    const loop = (now: number) => {
      const delta = Math.min((now - lastTimeRef.current) / 1000, 0.1);
      lastTimeRef.current = now;
      globe.update(progressRef.current, delta);
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", handleScroll);
      globe.dispose();
    };
  }, [handleScroll]);

  return (
    <section
      ref={sectionRef}
      className="relative bg-brand-bg"
      style={{ height: "250vh" }}
    >
      <div className="sticky top-0 h-screen flex flex-col items-center justify-center overflow-hidden">
        {/* Title */}
        <div
          className="absolute top-24 left-0 right-0 text-center z-10 transition-opacity duration-700"
          style={{ opacity: labelsVisible ? 1 : 0 }}
        >
          <p className="text-[11px] uppercase tracking-[0.3em] text-brand-text-muted font-[family-name:var(--font-anzeigen)]">
            Where We&rsquo;ve Been
          </p>
        </div>

        {/* Canvas */}
        <div className="w-full h-full relative">
          <canvas
            ref={canvasRef}
            className="w-full h-full block"
            style={{ background: "transparent" }}
          />
        </div>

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
              { value: "+150", label: "Countries" },
              { value: "+75", label: "Languages" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl md:text-4xl font-bold text-brand-green font-[family-name:var(--font-anzeigen)]">
                  {stat.value}
                </p>
                <p className="text-[10px] md:text-[11px] uppercase tracking-[0.2em] text-brand-text-muted mt-1 font-[family-name:var(--font-anzeigen)]">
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
