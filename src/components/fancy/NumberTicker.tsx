"use client";

import { useEffect, useRef } from "react";
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from "framer-motion";

/*
 * A figure that counts up from zero the first time it scrolls into view:
 * "5M+" runs 0 → 5 with the "M+" held still, "3.1M" keeps its decimal, and
 * words like "Emmy" or "Webby" simply show. The server sends the final figure,
 * so it reads correctly without JavaScript or with reduced motion.
 * Adapted from Fancy Components' Basic Number Ticker (MIT, Daniel Petho).
 */

function parse(value: string) {
  if (/^(19|20)\d\d$/.test(value)) return null; // a year, not a count
  const m = value.match(/^([^\d]*)(\d[\d,]*(?:\.\d+)?)(.*)$/);
  if (!m) return null;
  const digits = m[2].replace(/,/g, "");
  return {
    prefix: m[1],
    target: parseFloat(digits),
    decimals: digits.includes(".") ? digits.split(".")[1].length : 0,
    commas: m[2].includes(","),
    suffix: m[3],
  };
}

export default function NumberTicker({
  value,
  className,
  duration = 1.8,
}: {
  value: string;
  className?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const parsed = parse(value);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const count = useMotionValue(parsed?.target ?? 0);
  const text = useTransform(count, (v) => {
    if (!parsed) return value;
    const n = parsed.decimals ? v.toFixed(parsed.decimals) : String(Math.round(v));
    return parsed.commas ? Number(n).toLocaleString("en-US", { minimumFractionDigits: parsed.decimals }) : n;
  });
  const armed = useRef(false);

  // Once on the page, hold at zero until the figure is seen
  useEffect(() => {
    if (!parsed || reduce) return;
    armed.current = true;
    if (!inView) count.set(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!parsed || !armed.current || !inView) return;
    count.set(0);
    const controls = animate(count, parsed.target, { duration, ease: [0.16, 1, 0.3, 1] });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  if (!parsed) return <span className={className}>{value}</span>;

  return (
    <span ref={ref} className={`tabular-nums ${className ?? ""}`}>
      <span className="sr-only">{value}</span>
      <span aria-hidden>
        {parsed.prefix}
        <motion.span>{text}</motion.span>
        {parsed.suffix}
      </span>
    </span>
  );
}
