"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [onDark, setOnDark] = useState(false);
  const rafRef = useRef<number | null>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 30, stiffness: 800, mass: 0.15 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);

      // Detect background color under cursor
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        const el = document.elementFromPoint(e.clientX, e.clientY);
        if (!el) return;

        // Walk up the tree to find the nearest element with a meaningful bg
        let node: Element | null = el;
        while (node && node !== document.documentElement) {
          const bg = getComputedStyle(node).backgroundColor;
          // Skip transparent backgrounds
          if (bg && bg !== "rgba(0, 0, 0, 0)" && bg !== "transparent") {
            // Parse RGB values to determine lightness
            const match = bg.match(/\d+/g);
            if (match) {
              const r = parseInt(match[0]);
              const g = parseInt(match[1]);
              const b = parseInt(match[2]);
              // Relative luminance approximation
              const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
              setOnDark(luminance < 0.45);
            }
            break;
          }
          node = node.parentElement;
        }
      });
    },
    [mouseX, mouseY, isVisible]
  );

  const handleMouseEnterInteractive = useCallback(() => {
    setIsHovering(true);
  }, []);

  const handleMouseLeaveInteractive = useCallback(() => {
    setIsHovering(false);
  }, []);

  const handleMouseDown = useCallback(() => {
    setIsClicking(true);
  }, []);

  const handleMouseUp = useCallback(() => {
    setIsClicking(false);
  }, []);

  const handleMouseLeaveWindow = useCallback(() => {
    setIsVisible(false);
  }, []);

  useEffect(() => {
    const hasPointer = window.matchMedia("(pointer: fine)").matches;
    if (!hasPointer) return;

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    document.documentElement.addEventListener(
      "mouseleave",
      handleMouseLeaveWindow
    );

    const addListeners = () => {
      const interactiveElements = document.querySelectorAll(
        'a, button, [role="button"], input, textarea, select, [data-cursor-hover]'
      );
      interactiveElements.forEach((el) => {
        // Skip elements inside a [data-no-cursor-grow] container
        if (el.closest("[data-no-cursor-grow]")) return;
        el.addEventListener("mouseenter", handleMouseEnterInteractive);
        el.addEventListener("mouseleave", handleMouseLeaveInteractive);
      });
    };

    addListeners();
    const observer = new MutationObserver(() => {
      addListeners();
    });
    observer.observe(document.body, { childList: true, subtree: true });

    document.body.style.cursor = "none";

    const style = document.createElement("style");
    style.id = "custom-cursor-style";
    style.textContent = `
      *, *::before, *::after { cursor: none !important; }
    `;
    document.head.appendChild(style);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.documentElement.removeEventListener(
        "mouseleave",
        handleMouseLeaveWindow
      );
      observer.disconnect();
      document.body.style.cursor = "";
      const cursorStyle = document.getElementById("custom-cursor-style");
      if (cursorStyle) cursorStyle.remove();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [
    handleMouseMove,
    handleMouseDown,
    handleMouseUp,
    handleMouseLeaveWindow,
    handleMouseEnterInteractive,
    handleMouseLeaveInteractive,
  ]);

  if (typeof window !== "undefined" && !window.matchMedia?.("(pointer: fine)").matches) {
    return null;
  }

  const size = isHovering ? 40 : isClicking ? 14 : 18;
  // Flour on dark/green backgrounds, green on light/flour backgrounds
  const cursorColor = onDark ? "#f5f0e8" : "#2b3a1e";

  return (
    <motion.div
      className="pointer-events-none fixed top-0 left-0 z-[9999]"
      style={{
        x: cursorX,
        y: cursorY,
        translateX: "-50%",
        translateY: "-50%",
      }}
      animate={{
        opacity: isVisible ? 1 : 0,
      }}
      transition={{ opacity: { duration: 0.15 } }}
    >
      <motion.div
        className="rounded-full"
        animate={{
          width: size,
          height: size,
          backgroundColor: cursorColor,
        }}
        transition={{
          type: "spring",
          damping: 20,
          stiffness: 300,
          mass: 0.3,
          backgroundColor: { duration: 0.2 },
        }}
      />
    </motion.div>
  );
}
