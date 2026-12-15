"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { COUNTRIES_WORKED } from "@/data/locations";
import { Eyebrow, Heading } from "@/components/work-with-us/parts";

/*
 * "Born in Alaska" as a word stream: while the section is pinned, scrolling reads
 * through every country we've worked in. The words are driven every frame from a
 * smoothed scroll position (no stepping): upcoming words wait dim and soft, the
 * last few read stay lit, older ones drift up into a blur. The list ends on Alaska,
 * which slides into the title.
 */

const WORDS = [...COUNTRIES_WORKED, "Alaska"];
const LAST = WORDS.length - 1;
const BASE_VH = 60 + WORDS.length * 5; // pinned scroll for the stream and the title
const HOLD_VH = 30; // extra pinned scroll so the glacier rests before it fades
const PINNED_VH = BASE_VH + HOLD_VH;
const STREAM_END = (0.8 * BASE_VH) / PINNED_VH; // share of the pinned scroll spent reading the list
const CLEAR_END = (0.85 * BASE_VH) / PINNED_VH; // everything but Alaska has faded by here
const TITLE_AT = (0.88 * BASE_VH) / PINNED_VH; // when Alaska becomes the title
// The glacier fades out as the section leaves: fully shown while the section's
// bottom edge is 1.3 screens down, gone once it reaches 0.4 of the way up the screen.
const FADE_FROM = 1.3;
const FADE_TO = 0.4;
const LIT = 4; // words that stay lit behind the newest one
const FADE = 3; // words over which an old word blurs away
const AHEAD = 7; // how far ahead words are visible at all
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const WORD_CLASS =
  "text-[clamp(2.25rem,4.2vw,4.75rem)] leading-[1.02] [word-spacing:-0.12em] uppercase font-[family-name:var(--font-anzeigen)]";

const FLOUR = "#ebe4d9";

/*
 * Peter's glacier photo, full bleed: "Born in Alaska" sits in the blue sky at
 * the top left, in flour; the story sits on the snow at the bottom. On phones
 * Peter's square edit takes the top of the frame and fades into snow-coloured
 * ground (background colours sampled from each photo's snow), so the copy has
 * room without covering the plane.
 */
function GlacierScene({ alaska, animate }: { alaska: React.ReactNode; animate: boolean }) {
  const show = (delay: number, y = 20) =>
    animate
      ? {
          initial: { opacity: 0, y },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease: EASE },
        }
      : {};
  return (
    <div className="absolute inset-0 bg-[#eddcf6] md:bg-[#ebe1ea]">
      {/* The photo wipes down from the top, so the sky is behind the title first */}
      {/* Phones: the photo starts under the header; this strip continues the dark top edge of its sky */}
      <div aria-hidden className="absolute inset-x-0 top-0 h-20 bg-[#0e1b0e] md:hidden" />
      <motion.div
        className="absolute inset-x-0 top-16 h-[62%] overflow-hidden md:top-0 md:h-full [mask-image:linear-gradient(to_bottom,black_74%,transparent)] md:[mask-image:none]"
        initial={animate ? { clipPath: "inset(0% 0% 100% 0%)" } : false}
        animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
        transition={{ duration: 1.2, delay: 0.1, ease: EASE }}
      >
        <motion.div
          className="absolute inset-0"
          initial={animate ? { scale: 1.08 } : false}
          animate={{ scale: 1 }}
          transition={{ duration: 1.8, delay: 0.1, ease: EASE }}
        >
          {/* Phones: Peter's square edit, which has more sky above the peaks for the title */}
          <Image
            src="/images/about/glacier-landing-peter-goetz-square.jpg"
            alt="A ski plane landed on a glacier in Alaska, with three people standing beside it"
            fill
            priority
            quality={90}
            sizes="(min-width: 768px) 1px, 140vw"
            className="object-cover object-[70%_50%] md:hidden"
          />
          <Image
            src="/images/about/glacier-landing-peter-goetz-hd.jpg"
            alt="A ski plane landed on a glacier in Alaska, with three people standing beside it"
            fill
            priority
            quality={90}
            sizes="(min-width: 768px) 100vw, 1px"
            className="hidden object-cover object-[50%_72%] md:block"
          />
        </motion.div>
      </motion.div>

      {/* Title in the sky */}
      <div className="relative mx-auto h-full max-w-[1600px] px-6 md:px-10">
        <motion.p
          className="absolute top-24 md:top-28 text-[12px] uppercase tracking-[0.14em]"
          initial={animate ? { color: "#7a7262" } : false}
          animate={{ color: FLOUR }}
          transition={{ duration: 0.5, delay: 0.25 }}
        >
          Our story
        </motion.p>
        <div className="absolute top-[8.5rem] md:top-[10.5rem]">
          <Heading tone="cream">
            <motion.span
              initial={animate ? { opacity: 0 } : false}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              style={{ color: FLOUR }}
            >
              Born in{" "}
            </motion.span>
            {alaska}
          </Heading>
        </div>

        {/* Story on the snow */}
        <motion.div
          {...show(0.7)}
          className="absolute inset-x-6 bottom-14 space-y-4 md:inset-x-auto md:left-10 md:bottom-12 md:max-w-[min(34rem,44vw)] md:space-y-5"
        >
          <p className="text-[17px] md:text-[20px] leading-[1.5] md:leading-[1.55] text-[#2b3a1e]">
            Backroads began on National Geographic expeditions through Alaska&apos;s fishing villages and
            retreating glaciers. Seeing a changing planet up close gave us our purpose.
          </p>
          <p className="text-[14px] md:text-[16px] leading-[1.65] font-light text-[#2b3a1e]/85">
            For more than a decade since, we&apos;ve followed the road to the far corners of the globe to
            bring unheard voices to the world. Our work has screened from Tribeca to festivals around the
            world, and our feature <em>Searching for Amani</em> earned a 2026 News &amp; Documentary Emmy
            nomination.
          </p>
        </motion.div>

        <motion.p
          {...show(0.9, 0)}
          className="absolute right-6 bottom-5 md:right-10 md:bottom-12 text-[11px] uppercase tracking-[0.14em] text-[#2b3a1e]/70"
        >
          Glacier landing, Alaska · Photo by Peter Goetz
        </motion.p>
      </div>
    </div>
  );
}

export default function AboutStudio() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const alaskaRef = useRef<HTMLSpanElement>(null); // Alaska's flying wrapper
  const [titled, setTitled] = useState(false);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (p) => setTitled(p >= TITLE_AT));

  // Fade the glacier away as you scroll past it (progress stops at 1 once the
  // section unpins, so read the page scroll instead)
  const sceneOpacity = useMotionValue(1);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", () => {
    const sec = sectionRef.current;
    if (!sec) return;
    const vh = window.innerHeight;
    const bottom = sec.getBoundingClientRect().bottom / vh;
    sceneOpacity.set(clamp01((bottom - FADE_TO) / (FADE_FROM - FADE_TO)));
  });

  // Drive the stream every frame from an eased copy of the scroll position
  useEffect(() => {
    if (reduce || titled) return;
    let raf = 0;
    let inView = false;
    let sp = scrollYProgress.get();
    let listY: number | null = null;
    let settled = false;
    // Word centres don't move (only transforms change), so measure them once
    // rather than forcing a layout pass every frame. Alaska is measured by its
    // wrapper: while it flies back from the title the wrapper carries a transform,
    // which would make the inner word's offsetTop read 0.
    let centres: number[] = [];
    const measure = () => {
      centres = wordRefs.current.map((w, i) => {
        const el = i === LAST ? alaskaRef.current ?? w : w;
        return el ? el.offsetTop + el.offsetHeight / 2 : 0;
      });
      settled = false;
    };
    measure();
    document.fonts?.ready.then(measure); // the display face can shift lines once it loads
    window.addEventListener("resize", measure);
    const io = new IntersectionObserver(([e]) => (inView = e.isIntersecting));
    if (sectionRef.current) io.observe(sectionRef.current);

    // Last values written to each word, so unchanged words aren't touched again
    const lastO: number[] = [];
    const lastB: number[] = [];
    const lastY: number[] = [];

    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!inView) return;
      const goal = scrollYProgress.get();
      // At rest: nothing to redraw
      if (Math.abs(goal - sp) < 0.00002 && listY !== null && settled) return;
      sp += (goal - sp) * 0.14;
      const t = clamp01(sp / STREAM_END) * LAST; // reading position, in words
      const clear = clamp01((sp - STREAM_END) / (CLEAR_END - STREAM_END));

      wordRefs.current.forEach((el, i) => {
        if (!el) return;
        const d = i - t; // > 0 still to come, < 0 already read
        let o: number, b: number, y: number;
        if (d > 0) {
          const k = clamp01(d / AHEAD);
          o = 0.5 - 0.5 * k;
          b = 3.5 * k;
          y = 0;
        } else if (d > -LIT) {
          o = 1;
          b = 0;
          y = 0;
        } else {
          const k = clamp01((-d - LIT) / FADE);
          o = 1 - k;
          b = 10 * k;
          y = -26 * k;
        }
        if (i !== LAST && clear > 0) {
          o *= 1 - clear;
          b = Math.max(b, 10 * clear);
          y = Math.min(y, -26 * clear);
        }
        // Round so tiny changes don't cause repaints, and skip words that haven't moved
        o = Math.round(o * 100) / 100;
        b = o === 0 ? 0 : Math.round(b * 4) / 4; // an invisible word needs no blur
        y = Math.round(y);
        if (o === lastO[i] && b === lastB[i] && y === lastY[i]) return;
        if (o !== lastO[i]) {
          el.style.opacity = String(o);
          el.style.visibility = o === 0 ? "hidden" : "visible";
        }
        if (b !== lastB[i]) el.style.filter = b > 0 ? `blur(${b}px)` : "none";
        if (y !== lastY[i]) el.style.transform = y !== 0 ? `translateY(${y}px)` : "none";
        lastO[i] = o;
        lastB[i] = b;
        lastY[i] = y;
      });

      // Glide the line being read onto the band
      const i0 = Math.floor(t);
      const i1 = Math.min(LAST, i0 + 1);
      if (listRef.current && centres.length) {
        const c0 = centres[i0];
        const c1 = centres[i1];
        const target = -(c0 + (c1 - c0) * (t - i0));
        listY = listY === null ? target : listY + (target - listY) * 0.1;
        settled = Math.abs(target - listY) < 0.3;
        listRef.current.style.transform = `translateY(${listY.toFixed(1)}px)`;
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", measure);
      io.disconnect();
    };
  }, [reduce, titled, scrollYProgress]);

  if (reduce) {
    return (
      <section className="relative h-[100svh] min-h-[640px] overflow-hidden" aria-label="Our story">
        <h2 className="sr-only">Born in Alaska</h2>
        <GlacierScene animate={false} alaska={<span style={{ color: FLOUR }}>Alaska</span>} />
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      className="relative bg-brand-bg"
      style={{ height: `${100 + PINNED_VH}vh` }}
      aria-label="Our story"
    >
      <div className="sticky top-0 h-svh overflow-hidden">
        <div className="mx-auto h-full max-w-[1600px] px-6 md:px-10">
          {!titled ? (
            <>
              <Eyebrow className="absolute top-24 md:top-28">Our story</Eyebrow>
              <h2 className="sr-only">Born in Alaska</h2>
              {/* The stream */}
              <div
                ref={listRef}
                className="absolute inset-x-6 md:inset-x-10 top-[50%] mx-auto max-w-[1300px] text-brand-green will-change-transform"
                aria-hidden
              >
                {WORDS.map((word, i) => (
                  <span key={word}>
                    {i === LAST ? (
                      /* The outer span flies to and from the title (Framer owns its
                         styles); the inner one fades with the stream (the tick owns it),
                         so the two never overwrite each other */
                      <motion.span ref={alaskaRef} layoutId="born-in-alaska" className={`${WORD_CLASS} inline-block`}>
                        <span
                          ref={(el) => {
                            wordRefs.current[i] = el;
                          }}
                          className="inline-block whitespace-nowrap"
                          style={{ opacity: 0, visibility: "hidden" }} /* always far ahead until the stream reaches it */
                        >
                          {word}
                        </span>
                      </motion.span>
                    ) : (
                      <span
                        ref={(el) => {
                          wordRefs.current[i] = el;
                        }}
                        className={`${WORD_CLASS} inline-block whitespace-nowrap`}
                        style={{ opacity: i === 0 ? 1 : 0.5 }}
                      >
                        {word},
                      </span>
                    )}{" "}
                  </span>
                ))}
              </div>
            </>
          ) : null}
        </div>
        {titled && (
          /* Alaska lands in the title, over Peter's glacier */
          <motion.div className="absolute inset-0" style={{ opacity: sceneOpacity }}>
            <GlacierScene
              animate
              alaska={
                <motion.span
                  layoutId="born-in-alaska"
                  className="inline-block"
                  initial={{ color: "var(--color-brand-green)" }}
                  animate={{ color: FLOUR }}
                  transition={{ duration: 0.8, ease: EASE, color: { duration: 0.5, delay: 0.25 } }}
                >
                  Alaska
                </motion.span>
              }
            />
          </motion.div>
        )}
      </div>
    </section>
  );
}
