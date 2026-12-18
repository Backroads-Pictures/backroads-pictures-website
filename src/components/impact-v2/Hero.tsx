"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import type { Img } from "@/data/impact-v2";

/*
 * 01 — The opening: a slow sequence of stills that linger and drift, one
 * dissolving into the next (Simon on the plain, the haenyeo, the Amazon, the
 * lagoon at first light, a filmmaker and a subject). The headline arrives in
 * two beats with a pause between, and its second line sits on the photo's
 * bottom edge in the page's flour, its feet in the page below.
 * Footage can replace the stills later without changing the layout.
 */

const HOLD = 7000; // ms each shot stays before the next dissolves in

export default function Hero({ shots }: { shots: Img[] }) {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [seen, setSeen] = useState(1); // how many shots have been mounted
  const ref = useRef<HTMLElement>(null);
  const prev = (i - 1 + shots.length) % shots.length;

  useEffect(() => {
    if (reduce) return;
    let timer = 0;
    let visible = true;
    const tick = () => {
      if (visible && !document.hidden) {
        setI((n) => (n + 1) % shots.length);
        setSeen((s) => Math.min(shots.length, s + 1));
      }
      timer = window.setTimeout(tick, HOLD);
    };
    timer = window.setTimeout(tick, HOLD);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    if (ref.current) io.observe(ref.current);
    // Fetch the next shot early so it's ready when it dissolves in
    const pre = window.setTimeout(() => setSeen((s) => Math.max(s, 2)), 1500);
    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(pre);
      io.disconnect();
    };
  }, [reduce, shots.length]);

  return (
    <section
      ref={ref}
      className="relative h-svh min-h-[560px] supports-[height:100lvh]:h-lvh"
      aria-labelledby="impact-v2-heading"
    >
      <div className="absolute inset-0 overflow-hidden bg-[#171915]">
        {shots.slice(0, Math.max(seen, i + 1)).map((s, k) => (
          <motion.div
            key={s.src}
            className="absolute inset-0"
            initial={false}
            animate={{ opacity: k === i ? 1 : 0 }}
            transition={{ duration: reduce ? 0 : 2.4, ease: "easeInOut" }}
          >
            {/* A slow drift while it's on screen; the shot leaving keeps its
                drift until it has faded, then resets out of sight */}
            <motion.div
              className="absolute inset-0"
              animate={reduce ? undefined : { scale: k === i || k === prev ? 1.07 : 1 }}
              transition={{ duration: k === i ? (HOLD + 2400) / 1000 : 0, ease: "linear" }}
            >
              <Image
                src={s.src}
                alt={k === i ? s.alt : ""}
                fill
                priority={k === 0}
                sizes="100vw"
                className="object-cover"
                style={s.position ? { objectPosition: s.position } : undefined}
              />
            </motion.div>
          </motion.div>
        ))}
        {/* Darker toward the header and the words, for reading */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/45" aria-hidden />
      </div>

      <div className="absolute inset-x-6 top-32 flex items-baseline justify-between md:inset-x-10 md:top-36">
        <p className="text-[12px] uppercase tracking-[0.14em] text-[#ebe4d9]/90">Impact</p>
        <a
          href="#philosophy"
          className="tap-target text-[11px] uppercase tracking-[0.14em] text-[#ebe4d9]/90 md:hidden"
        >
          Explore our impact &darr;
        </a>
      </div>

      <div className="absolute inset-x-0 bottom-0 px-6 md:px-10">
        <div className="mx-auto flex max-w-[1600px] items-end justify-between gap-6">
          <h1
            id="impact-v2-heading"
            className="text-[clamp(2.5rem,6.6vw,7.25rem)] leading-[0.98] tracking-[-0.015em] text-brand-bg dark:text-[#ebe4d9] font-[family-name:var(--font-garamond)]"
          >
            <motion.span
              className="block"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.6, delay: 0.4, ease: "easeOut" }}
            >
              Beyond the final frame.
            </motion.span>
            {/* The pause between the two lines is the point */}
            <motion.span
              className="block translate-y-[0.2em]"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.8, delay: 2.4, ease: "easeOut" }}
            >
              Our work continues.
            </motion.span>
          </h1>
          <motion.a
            href="#philosophy"
            className="tap-target group mb-[clamp(3.5rem,9vw,8.5rem)] hidden shrink-0 items-center gap-2 text-[12px] uppercase tracking-[0.14em] text-[#ebe4d9] md:inline-flex"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 3.6 }}
          >
            Explore our impact
            <span aria-hidden className="transition-transform duration-500 group-hover:translate-y-1">
              &darr;
            </span>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
