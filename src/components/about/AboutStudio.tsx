"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { COUNTRIES_WORKED } from "@/data/locations";
import { Eyebrow, Heading, Lede } from "@/components/work-with-us/parts";

/*
 * "Born in Alaska" as a word stream: while the section is pinned, scrolling reads
 * through every country we've worked in. Each word lights up as it reaches the band,
 * then drifts up into a blur; the list ends on Alaska, which slides into the title.
 */

const WORDS = [...COUNTRIES_WORKED, "Alaska"];
const LAST = WORDS.length - 1;
const STREAM_END = 0.82; // share of the pinned scroll spent reading the list
const TITLE_AT = 0.87; // when Alaska becomes the title
const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const WORD_CLASS =
  "text-[clamp(2.75rem,5.4vw,6rem)] leading-[0.95] [word-spacing:-0.14em] uppercase font-[family-name:var(--font-anzeigen)]";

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
    <motion.div {...fade(0.25)} className="md:col-span-5 md:col-start-8 self-end space-y-5">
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

function Title({ alaska }: { alaska: React.ReactNode }) {
  return (
    <div className="md:col-span-6">
      <Heading>
        <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.2 }}>
          Born in{" "}
        </motion.span>
        {alaska}
      </Heading>
    </div>
  );
}

export default function AboutStudio() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [titled, setTitled] = useState(false);
  const [shift, setShift] = useState(0);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    setActive(Math.min(LAST, Math.max(0, Math.floor((p / STREAM_END) * WORDS.length))));
    setTitled(p >= TITLE_AT);
  });

  // Keep the lit word centred on the band
  const align = useCallback(() => {
    const el = wordRefs.current[active];
    if (el) setShift(-(el.offsetTop + el.offsetHeight / 2));
  }, [active]);
  useLayoutEffect(align, [align, titled]);
  useEffect(() => {
    window.addEventListener("resize", align);
    return () => window.removeEventListener("resize", align);
  }, [align]);

  if (reduce) {
    return (
      <section className="bg-brand-bg px-6 md:px-10 py-24 lg:py-32">
        <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-6">
            <Eyebrow>Our story</Eyebrow>
            <Heading>Born in Alaska</Heading>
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
            /* The stream */
            <>
            <h2 className="sr-only">Born in Alaska</h2>
            <div
              className="absolute inset-x-6 md:inset-x-10 top-[48%] mx-auto max-w-[1520px] flex flex-wrap gap-x-[0.55em] gap-y-[0.12em] text-brand-green transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{ transform: `translateY(${shift}px)` }}
              aria-hidden
            >
              {WORDS.map((word, i) => {
                const state = i < active ? "gone" : i === active ? "lit" : "waiting";
                return (
                  <motion.span
                    key={word}
                    ref={(el) => {
                      wordRefs.current[i] = el;
                    }}
                    layoutId={i === LAST ? "born-in-alaska" : undefined}
                    className={`${WORD_CLASS} inline-block whitespace-nowrap`}
                    initial={false}
                    animate={
                      state === "lit"
                        ? { opacity: 1, filter: "blur(0px)", y: 0 }
                        : state === "gone"
                          ? { opacity: 0, filter: "blur(10px)", y: -28 }
                          : { opacity: 0.16, filter: "blur(2.5px)", y: 0 }
                    }
                    transition={{ duration: 0.5, ease: EASE }}
                  >
                    {word}
                  </motion.span>
                );
              })}
            </div>
            </>
          ) : (
            /* Alaska lands in the title */
            <div className="grid h-full grid-cols-1 content-center gap-10 md:grid-cols-12 md:gap-12">
              <Title
                alaska={
                  <motion.span layoutId="born-in-alaska" className="inline-block" transition={{ duration: 0.7, ease: EASE }}>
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
