"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue } from "framer-motion";

/*
 * Site cursor. Follows the pointer exactly (no lag):
 *   default — small dot: green on light backgrounds, flour on dark ones
 *   link    — larger dot over links and buttons
 *   text    — large disc over body copy and multi-word headlines that inverts what's
 *             behind it (dark disc, flour letters). It only turns on over larger copy
 *             (not labels, single words, or type sitting on photos/video), and once
 *             on it holds while the pointer stays around that block, so moving
 *             between lines or paragraphs doesn't shrink and regrow it.
 */

type Mode = "default" | "link" | "text";

const FLOUR = "#ebe4d9";
const GREEN = "#2b3a1e";
// The text disc is kept small enough not to hide a headline
const SIZES: Record<Mode, number> = { default: 18, link: 40, text: 110 };

const INTERACTIVE = 'a, button, [role="button"], input, textarea, select, label, [data-cursor-hover]';
const MEDIA = new Set(["IMG", "VIDEO", "IFRAME", "PICTURE", "CANVAS"]);
const BLOCK = "p, h1, h2, h3, h4, h5, h6, blockquote, li, figcaption, dd";
const MIN_FONT_PX = 17; // smaller type (labels, captions, nav) never grows the cursor
const MIN_WORDS = 4; // single words and short titles don't either
const HOLD_PX = 56; // how far outside a block the large cursor holds on
const EXIT_DELAY_MS = 180;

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

/* Is there a photo or video under this point that isn't covered by a solid fill? */
function mediaUnder(stack: Element[]) {
  for (const el of stack.slice(0, 10)) {
    if (MEDIA.has(el.tagName)) return true;
    const cs = getComputedStyle(el);
    if (cs.backgroundImage.startsWith("url(")) return true;
    if (alphaOf(cs.backgroundColor) > 0.95) return false;
  }
  return false;
}

/* The text node under the pointer, if the pointer is on a line of it. */
function textNodeAt(x: number, y: number): Text | null {
  const doc = document as Document & {
    caretPositionFromPoint?: (x: number, y: number) => { offsetNode: Node } | null;
    caretRangeFromPoint?: (x: number, y: number) => Range | null;
  };
  const node = doc.caretPositionFromPoint
    ? doc.caretPositionFromPoint(x, y)?.offsetNode
    : doc.caretRangeFromPoint?.(x, y)?.startContainer;
  if (!node || node.nodeType !== Node.TEXT_NODE || !(node.textContent ?? "").trim()) return null;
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
    if (x >= r.left - 4 && x <= r.right + 4 && y >= r.top - pad && y <= r.bottom + pad) return node as Text;
  }
  return null;
}

/* The copy block for a text node, if it's large, multi-word copy. */
function copyBlock(node: Text): Element | null {
  const parent = node.parentElement;
  if (!parent) return null;
  if (parseFloat(getComputedStyle(parent).fontSize) < MIN_FONT_PX) return null;
  const block = parent.closest(BLOCK) ?? parent;
  const words = (block.textContent ?? "").trim().split(/\s+/).filter(Boolean).length;
  return words >= MIN_WORDS ? block : null;
}

function near(el: Element, x: number, y: number) {
  const r = el.getBoundingClientRect();
  return x >= r.left - HOLD_PX && x <= r.right + HOLD_PX && y >= r.top - HOLD_PX && y <= r.bottom + HOLD_PX;
}

export default function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<Mode>("default");
  const [onDark, setOnDark] = useState(false);
  const [clicking, setClicking] = useState(false);
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);

  useEffect(() => {
    // Touch screens keep their own behaviour; the cursor stays hidden (never visible)
    if (!window.matchMedia("(pointer: fine)").matches) return;

    let px = -200;
    let py = -200;
    let raf: number | null = null;
    let current: Mode = "default";
    let block: Element | null = null; // copy block the large cursor is holding on
    let exitTimer: ReturnType<typeof setTimeout> | null = null;
    let onDarkNow = false;

    const apply = (next: Mode) => {
      if (next === "text" || next === current) {
        if (exitTimer) clearTimeout(exitTimer);
        exitTimer = null;
      }
      if (next === current) return;
      if (current === "text" && next !== "text") {
        // Leave the large state only if the pointer stays away for a moment
        if (exitTimer) return;
        exitTimer = setTimeout(() => {
          exitTimer = null;
          block = null;
          current = next;
          setMode(next);
        }, EXIT_DELAY_MS);
        return;
      }
      current = next;
      setMode(next);
    };

    const inspect = () => {
      raf = null;
      const stack = document.elementsFromPoint(px, py);
      const top = stack[0] ?? null;
      const dark = isDarkBehind(top);
      if (dark !== onDarkNow) {
        onDarkNow = dark;
        setOnDark(dark);
      }
      if (!top) return apply("default");

      const interactive = top.closest(INTERACTIVE);
      if (interactive && !interactive.closest("[data-no-cursor-grow]")) return apply("link");

      const overMedia = mediaUnder(stack);
      if (!interactive && !overMedia) {
        const node = textNodeAt(px, py);
        const b = node ? copyBlock(node) : null;
        if (b) {
          block = b;
          return apply("text");
        }
        // Still around the block we were on (between lines or paragraphs): stay large
        if (current === "text" && block && near(block, px, py)) return apply("text");
      }
      apply("default");
    };
    const schedule = () => {
      if (raf === null) raf = requestAnimationFrame(inspect);
    };
    // Hit-testing forces a style and layout pass, so don't do it on every
    // scroll frame: check once the page has come to rest under the pointer.
    let scrollTimer: ReturnType<typeof setTimeout> | null = null;
    const onScroll = () => {
      if (scrollTimer) clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        scrollTimer = null;
        schedule();
      }, 90);
    };

    let shown = false;
    const onMove = (e: MouseEvent) => {
      px = e.clientX;
      py = e.clientY;
      x.set(px);
      y.set(py);
      if (!shown) {
        shown = true;
        setVisible(true);
      }
      schedule();
    };
    const onDown = () => setClicking(true);
    const onUp = () => setClicking(false);
    const onLeave = () => {
      shown = false;
      setVisible(false);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.documentElement.addEventListener("mouseleave", onLeave);

    const style = document.createElement("style");
    style.id = "custom-cursor-style";
    style.textContent = "*, *::before, *::after { cursor: none !important; }";
    document.head.appendChild(style);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("scroll", onScroll);
      if (scrollTimer) clearTimeout(scrollTimer);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      style.remove();
      if (raf !== null) cancelAnimationFrame(raf);
      if (exitTimer) clearTimeout(exitTimer);
    };
  }, [x, y]);

  const size = SIZES[mode] * (clicking ? 0.85 : 1);
  const isText = mode === "text";

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[9999]"
      style={{ x, y }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ opacity: { duration: 0.15 } }}
    >
      <motion.div
        className="-translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          // dark disc, warm flour letters
          backdropFilter: isText ? "invert(1) grayscale(1) sepia(0.3)" : "none",
          WebkitBackdropFilter: isText ? "invert(1) grayscale(1) sepia(0.3)" : "none",
        }}
        animate={{
          width: size,
          height: size,
          backgroundColor: isText ? "rgba(235, 228, 217, 0)" : onDark ? FLOUR : GREEN,
        }}
        transition={{
          width: { type: "spring", stiffness: 260, damping: 28, mass: 0.6 },
          height: { type: "spring", stiffness: 260, damping: 28, mass: 0.6 },
          backgroundColor: { duration: 0.2 },
        }}
      />
    </motion.div>
  );
}
