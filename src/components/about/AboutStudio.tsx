"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { COUNTRIES_WORKED } from "@/data/locations";
import { Eyebrow, Heading, Lede } from "@/components/work-with-us/parts";

/*
 * "Born in Alaska" as a word stream: while the section is pinned, scrolling reads
 * through every country we've worked in. The words are driven every frame from a
 * smoothed scroll position (no stepping): upcoming words wait dim and soft, the
 * last few read stay lit, older ones drift up into a blur. The list ends on Alaska,
 * which slides into the title.
 */

const WORDS = [...COUNTRIES_WORKED, "Alaska"];
const LAST = WORDS.length - 1;
const STREAM_END = 0.8; // share of the pinned scroll spent reading the list
const CLEAR_END = 0.85; // everything but Alaska has faded by here
const TITLE_AT = 0.88; // when Alaska becomes the title
const LIT = 4; // words that stay lit behind the newest one
const FADE = 3; // words over which an old word blurs away
const AHEAD = 7; // how far ahead words are visible at all
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const WORD_CLASS =
  "text-[clamp(2.25rem,4.2vw,4.75rem)] leading-[1.02] [word-spacing:-0.12em] uppercase font-[family-name:var(--font-anzeigen)]";

function Story({ animate }: { animate: boolean }) {
  const fade = (delay: number) =>
    animate
      ? {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease: EASE },
        }
      : {};
  return (
    <motion.div {...fade(0.25)} className="md:col-span-5 md:col-start-8 md:self-center space-y-5">
      <Lede>
        Backroads began on National Geographic expeditions through Alaska&apos;s fishing villages and
        retreating glaciers. Seeing a changing planet up close gave us our purpose.
      </Lede>
      <p className="text-[16px] md:text-[17px] leading-[1.7] font-light text-brand-text-muted">
        For more than a decade since, we&apos;ve followed the road to the far corners of the globe to
        bring unheard voices to the world. Our work has screened from Tribeca to festivals around the
        world, and our feature <em>Searching for Amani</em> earned a 2026 News &amp; Documentary Emmy
        nomination.
      </p>
    </motion.div>
  );
}

/* Peter's photo of a ski plane on an Alaskan glacier, under the word Alaska. Wipes up once the title lands. */
function GlacierPhoto({ animate }: { animate: boolean }) {
  const reveal = animate
    ? {
        initial: { opacity: 0, clipPath: "inset(100% 0% 0% 0%)" },
        animate: { opacity: 1, clipPath: "inset(0% 0% 0% 0%)" },
        transition: { duration: 1.1, delay: 0.45, ease: EASE },
      }
    : {};
  return (
    <motion.figure {...reveal} className="mt-4 md:mt-8 ml-[calc(2px+1rem)] md:ml-[calc(2px+1.5rem)]">
      <div className="relative aspect-[1.6] max-h-[22vh] md:max-h-[44vh] w-full overflow-hidden bg-brand-card">
        <Image
          src="/images/about/glacier-landing-peter-goetz.jpg"
          alt="A ski plane landed on a glacier in Alaska, with three people standing beside it"
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 45vw"
        />
      </div>
      <figcaption className="mt-3 text-[12px] uppercase tracking-[0.14em] text-brand-text-muted">
        Glacier landing, Alaska · Photo by Peter Goetz
      </figcaption>
    </motion.figure>
  );
}

function Title({ alaska, animate = true }: { alaska: React.ReactNode; animate?: boolean }) {
  return (
    <div className="md:col-span-6">
      <Heading>
        <motion.span
          initial={animate ? { opacity: 0 } : false}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Born in{" "}
        </motion.span>
        {alaska}
      </Heading>
      <GlacierPhoto animate={animate} />
    </div>
  );
}

export default function AboutStudio() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [titled, setTitled] = useState(false);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (p) => setTitled(p >= TITLE_AT));

  // Drive the stream every frame from an eased copy of the scroll position
  useEffect(() => {
    if (reduce || titled) return;
    let raf = 0;
    let inView = false;
    let sp = scrollYProgress.get();
    let listY: number | null = null;
    const io = new IntersectionObserver(([e]) => (inView = e.isIntersecting));
    if (sectionRef.current) io.observe(sectionRef.current);

    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!inView) return;
      sp += (scrollYProgress.get() - sp) * 0.14;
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
        el.style.opacity = o.toFixed(3);
        el.style.filter = b > 0.05 ? `blur(${b.toFixed(2)}px)` : "none";
        el.style.transform = y !== 0 ? `translateY(${y.toFixed(1)}px)` : "none";
      });

      // Glide the line being read onto the band
      const i0 = Math.floor(t);
      const i1 = Math.min(LAST, i0 + 1);
      const e0 = wordRefs.current[i0];
      const e1 = wordRefs.current[i1];
      if (e0 && e1 && listRef.current) {
        const c0 = e0.offsetTop + e0.offsetHeight / 2;
        const c1 = e1.offsetTop + e1.offsetHeight / 2;
        const target = -(c0 + (c1 - c0) * (t - i0));
        listY = listY === null ? target : listY + (target - listY) * 0.1;
        listRef.current.style.transform = `translateY(${listY.toFixed(1)}px)`;
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [reduce, titled, scrollYProgress]);

  if (reduce) {
    return (
      <section className="bg-brand-bg px-6 md:px-10 py-24 lg:py-32">
        <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-6">
            <Eyebrow>Our story</Eyebrow>
            <Heading>Born in Alaska</Heading>
            <GlacierPhoto animate={false} />
          </div>
          <Story animate={false} />
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      className="relative bg-brand-bg"
      style={{ height: `${160 + WORDS.length * 5}vh` }}
      aria-label="Our story"
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        <div className="mx-auto h-full max-w-[1600px] px-6 md:px-10">
          <Eyebrow className="absolute top-24 md:top-28">Our story</Eyebrow>

          {!titled ? (
            <>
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
                      <motion.span
                        ref={(el) => {
                          wordRefs.current[i] = el;
                        }}
                        layoutId="born-in-alaska"
                        className={`${WORD_CLASS} inline-block whitespace-nowrap`}
                        style={{ opacity: 0.5 }}
                      >
                        {word}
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
          ) : (
            /* Alaska lands in the title */
            <div className="grid h-full grid-cols-1 content-start gap-6 pt-36 md:grid-cols-12 md:content-center md:gap-12 md:pt-0">
              <Title
                alaska={
                  <motion.span layoutId="born-in-alaska" className="inline-block" transition={{ duration: 0.8, ease: EASE }}>
                    Alaska
                  </motion.span>
                }
              />
              <Story animate />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
