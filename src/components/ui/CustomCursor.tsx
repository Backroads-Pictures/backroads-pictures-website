"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue } from "framer-motion";

/*
 * Site cursor. Follows the pointer exactly (no lag) and changes with what is under it:
 *   default — small dot: green on light backgrounds, flour on dark ones
 *   link    — larger dot over links and buttons
 *   image   — frosted glass disc over photos and video (blurs what is behind it, like the header)
 *   text    — large disc that inverts what's behind it: dark disc, flour-toned letters
 */

type Mode = "default" | "link" | "image" | "text";

const FLOUR = "#ebe4d9";
const GREEN = "#2b3a1e";
const SIZES: Record<Mode, number> = { default: 18, link: 40, image: 64, text: 200 };
const BACKDROP: Record<Mode, string> = {
  default: "none",
  link: "none",
  image: "blur(12px)", // frosted, like the header over the hero
  text: "invert(1) grayscale(1) sepia(0.3)", // dark disc, warm flour letters
};

const INTERACTIVE = 'a, button, [role="button"], input, textarea, select, label, [data-cursor-hover]';
const MEDIA = new Set(["IMG", "VIDEO", "IFRAME", "PICTURE"]);

function alphaOf(bg: string) {
  const m = bg.match(/[\d.]+/g);
  if (!m) return 0;
  return m.length >= 4 ? parseFloat(m[3]) : 1;
}

function isDarkBehind(el: Element | null) {
  let node: Element | null = el;
  while (node && node !== document.documentElement) {
    const bg = getComputedStyle(node).backgroundColor;
    if (bg && alphaOf(bg) > 0.5) {
      const [r, g, b] = (bg.match(/\d+/g) ?? []).map(Number);
      return (0.299 * r + 0.587 * g + 0.114 * b) / 255 < 0.45;
    }
    node = node.parentElement;
  }
  return false;
}

/* A photo or video under the pointer, not hidden behind something opaque. */
function mediaUnder(stack: Element[]) {
  for (const el of stack.slice(0, 8)) {
    if (MEDIA.has(el.tagName)) return true;
    const cs = getComputedStyle(el);
    if (cs.backgroundImage.startsWith("url(")) return true; // photo set as a background
    if (alphaOf(cs.backgroundColor) > 0.95) return false; // solid fill hides anything beneath
  }
  return false;
}

/* True only when the pointer is over actual letters, not the empty part of a text block. */
function overText(x: number, y: number) {
  const doc = document as Document & {
    caretPositionFromPoint?: (x: number, y: number) => { offsetNode: Node; offset: number } | null;
    caretRangeFromPoint?: (x: number, y: number) => Range | null;
  };
  let node: Node | null = null;
  if (doc.caretPositionFromPoint) {
    const p = doc.caretPositionFromPoint(x, y);
    if (p) {
      node = p.offsetNode;
    }
  } else if (doc.caretRangeFromPoint) {
    const r = doc.caretRangeFromPoint(x, y);
    if (r) {
      node = r.startContainer;
    }
  }
  if (!node || node.nodeType !== Node.TEXT_NODE || !(node.textContent ?? "").trim()) return false;
  // Each line of the text node, padded to its full line height so the gaps between
  // lines and the spaces between words don't flicker the cursor back to a dot
  const parent = node.parentElement;
  let pad = 2;
  if (parent) {
    const cs = getComputedStyle(parent);
    const fs = parseFloat(cs.fontSize) || 16;
    const lh = cs.lineHeight === "normal" ? fs * 1.2 : parseFloat(cs.lineHeight) || fs * 1.2;
    pad = Math.max(2, (lh - fs) / 2 + 2);
  }
  const range = document.createRange();
  range.selectNodeContents(node);
  for (const r of Array.from(range.getClientRects())) {
    if (x >= r.left - 4 && x <= r.right + 4 && y >= r.top - pad && y <= r.bottom + pad) return true;
  }
  return false;
}

export default function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<Mode>("default");
  const [onDark, setOnDark] = useState(false);
  const [clicking, setClicking] = useState(false);
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const pos = useRef({ x: -200, y: -200 });
  const raf = useRef<number | null>(null);

  useEffect(() => {
    // Touch screens keep their own behaviour; the cursor stays hidden (never visible)
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const inspect = () => {
      raf.current = null;
      const { x: px, y: py } = pos.current;
      const stack = document.elementsFromPoint(px, py);
      const top = stack[0] ?? null;
      setOnDark(isDarkBehind(top));
      if (!top) return setMode("default");

      const interactive = top.closest(INTERACTIVE);
      const media = mediaUnder(stack);
      if (interactive && !interactive.closest("[data-no-cursor-grow]")) {
        setMode(media ? "image" : "link");
      } else if (!interactive && overText(px, py)) {
        setMode("text");
      } else if (media) {
        setMode("image");
      } else {
        setMode("default");
      }
    };
    const schedule = () => {
      if (raf.current === null) raf.current = requestAnimationFrame(inspect);
    };

    const onMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      schedule();
    };
    const onDown = () => setClicking(true);
    const onUp = () => setClicking(false);
    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.documentElement.addEventListener("mouseleave", onLeave);

    const style = document.createElement("style");
    style.id = "custom-cursor-style";
    style.textContent = "*, *::before, *::after { cursor: none !important; }";
    document.head.appendChild(style);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      style.remove();
      if (raf.current !== null) cancelAnimationFrame(raf.current);
    };
  }, [x, y]);

  const size = SIZES[mode] * (clicking ? 0.85 : 1);
  const solid = onDark ? FLOUR : GREEN;
  const look =
    mode === "image"
      ? { backgroundColor: "rgba(235, 228, 217, 0.14)", borderColor: "rgba(235, 228, 217, 0.55)" }
      : mode === "text"
        ? { backgroundColor: "rgba(235, 228, 217, 0)", borderColor: "rgba(235, 228, 217, 0)" }
        : { backgroundColor: solid, borderColor: "rgba(235, 228, 217, 0)" };

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[9999]"
      style={{ x, y }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ opacity: { duration: 0.15 } }}
    >
      <motion.div
        className="-translate-x-1/2 -translate-y-1/2 rounded-full border"
        style={{ backdropFilter: BACKDROP[mode], WebkitBackdropFilter: BACKDROP[mode] }}
        animate={{ width: size, height: size, ...look }}
        transition={{ type: "tween", ease: [0.16, 1, 0.3, 1], duration: 0.35 }}
      />
    </motion.div>
  );
}
