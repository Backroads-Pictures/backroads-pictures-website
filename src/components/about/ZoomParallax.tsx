"use client";

import { useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, type MotionStyle, type MotionValue } from "framer-motion";

interface PictureConfig {
  src: string;
  /** The photo's width over its height */
  ar: number;
  scaleValue: number;
  /* Offsets of the picture's box from the centre of the screen, and its size */
  style: { top: string; left: string; width: string; height: string };
  /* On tall screens (phones, tablets upright): the box's centre from the
     screen's centre, x in vw and y in svh, and its width in vw. Its height
     follows the photo's shape, so nothing is cropped into a sliver, and the
     whole ring stays clear of the header and the section above. */
  mobile: { x: number; y: number; w: number };
}

/*
 * Centre picture: shown whole (landscape, never cropped) and sized to its
 * final full-screen box, then scaled DOWN to a quarter at the start. Scaling
 * down from the full size keeps it sharp at the end of the zoom; scaling a
 * small picture up (as the ring does) would blur it. Bars are fine where the
 * screen and picture shapes differ.
 */
const CENTER = { src: "/images/bts-hd/bts-hero.jpg", ratio: 2048 / 1168 };

const pictures: PictureConfig[] = [
  // ── Inner ring (scale 5) — closest to center ──
  // Top — Peru B&W courtyard
  {
    src: "/images/bts-hd/bts-9.jpg",
    ar: 1.51,
    mobile: { x: 0, y: -13, w: 30 },
    scaleValue: 5,
    style: { top: "-30vh", left: "5vw", width: "22vw", height: "16vh" },
  },
  // Top-left — glacier crew (portrait)
  {
    src: "/images/bts-hd/bts-7.jpg",
    ar: 0.67,
    mobile: { x: -30, y: -3, w: 20 },
    scaleValue: 5,
    style: { top: "-12vh", left: "-25vw", width: "14vw", height: "28vh" },
  },
  // Right — Africa red dirt road
  {
    src: "/images/bts-hd/bts-4.jpg",
    ar: 1.5,
    mobile: { x: 30, y: -4, w: 28 },
    scaleValue: 5,
    style: { top: "2vh", left: "25vw", width: "18vw", height: "14vh" },
  },
  // (Kenya school kids with camera now sits beside Our Philosophy)
  // Left — desert camera setup
  {
    src: "/images/bts-hd/bts-3.jpg",
    ar: 1.33,
    mobile: { x: -10, y: 12, w: 28 },
    scaleValue: 5,
    style: { top: "8vh", left: "-28vw", width: "18vw", height: "14vh" },
  },
  // Bottom-right — campfire mountains
  {
    src: "/images/bts-hd/bts-15.jpg",
    ar: 1.5,
    mobile: { x: 16, y: 11, w: 28 },
    scaleValue: 5,
    style: { top: "22vh", left: "22vw", width: "16vw", height: "12vh" },
  },

  // ── Middle ring (scale 7) ──
  // Far top-left — mountain dog
  {
    src: "/images/bts-hd/bts-5.jpg",
    ar: 1.78,
    mobile: { x: -4, y: -26, w: 32 },
    scaleValue: 7,
    style: { top: "-32vh", left: "-18vw", width: "16vw", height: "12vh" },
  },
  // Far top-right — Alaska snow cameraman (portrait)
  {
    src: "/images/bts-hd/bts-10.jpg",
    ar: 0.66,
    mobile: { x: 30, y: -22, w: 20 },
    scaleValue: 7,
    style: { top: "-25vh", left: "25vw", width: "12vw", height: "22vh" },
  },
  // Far right — boat on river
  {
    src: "/images/bts-hd/bts-12.jpg",
    ar: 1.51,
    mobile: { x: 34, y: 22, w: 26 },
    scaleValue: 7,
    style: { top: "10vh", left: "30vw", width: "16vw", height: "12vh" },
  },
  // Far bottom — night street crew
  {
    src: "/images/bts-hd/bts-13.jpg",
    ar: 1.5,
    mobile: { x: -6, y: 26, w: 30 },
    scaleValue: 7,
    style: { top: "30vh", left: "-5vw", width: "16vw", height: "12vh" },
  },
  // Far left — divers collage
  {
    src: "/images/bts-hd/bts-11.jpg",
    ar: 0.8,
    mobile: { x: -34, y: 13, w: 22 },
    scaleValue: 7,
    style: { top: "-5vh", left: "-32vw", width: "13vw", height: "18vh" },
  },
  // Far bottom-left — B&W ruins
  {
    src: "/images/bts-hd/bts-6.jpg",
    ar: 1.51,
    mobile: { x: -30, y: 30, w: 28 },
    scaleValue: 7,
    style: { top: "28vh", left: "-22vw", width: "18vw", height: "14vh" },
  },

  // ── Outer ring (scale 10) — zoom fastest ──
  // Corner top-left — beach camera crew (portrait)
  {
    src: "/images/bts-hd/bts-8.jpg",
    ar: 0.66,
    mobile: { x: -32, y: -29, w: 18 },
    scaleValue: 10,
    style: { top: "-31vh", left: "-30vw", width: "10vw", height: "18vh" }, // clear of the header
  },
  // Corner top-right — crew group photo
  {
    src: "/images/bts-hd/bts-1.jpg",
    ar: 1.5,
    mobile: { x: 26, y: -32, w: 26 },
    scaleValue: 10,
    style: { top: "-35vh", left: "20vw", width: "14vw", height: "10vh" },
  },
  // Corner bottom-right — sound person + group collage
  {
    src: "/images/bts-hd/bts-14.jpg",
    ar: 0.8,
    mobile: { x: 36, y: 33, w: 20 },
    scaleValue: 10,
    style: { top: "30vh", left: "28vw", width: "12vw", height: "16vh" },
  },
  // Corner bottom-left — Kenya dancing with kids
  {
    src: "/images/bts-hd/bts-18.jpg",
    ar: 1.5,
    mobile: { x: 6, y: 37, w: 28 },
    scaleValue: 10,
    style: { top: "32vh", left: "-28vw", width: "14vw", height: "10vh" },
  },
  // Far left — jungle boat cameraman
  {
    src: "/images/bts-hd/bts-16.jpg",
    ar: 1.33,
    mobile: { x: -34, y: -16, w: 20 },
    scaleValue: 10,
    style: { top: "15vh", left: "-35vw", width: "10vw", height: "14vh" },
  },
  // Far right — bts-2
  {
    src: "/images/bts-hd/bts-2.jpg",
    ar: 1.81,
    mobile: { x: 38, y: 9, w: 22 },
    scaleValue: 10,
    style: { top: "-15vh", left: "35vw", width: "14vw", height: "10vh" },
  },
];

/*
 * `closing` (optional) settles over the centre photo once it fills the
 * screen, so pushing into the mountain lands somewhere.
 */
export default function ZoomParallax({ closing }: { closing?: ReactNode } = {}) {
  const container = useRef<HTMLDivElement>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });

  /* Each unique scale factor needs its own useTransform hook */
  const centerScale = useTransform(scrollYProgress, [0, 1], [0.25, 1]);
  const centerRadius = useTransform(scrollYProgress, [0, 1], [24, 0]);
  const scale5 = useTransform(scrollYProgress, [0, 1], [1, 5]);
  const scale7 = useTransform(scrollYProgress, [0, 1], [1, 7]);
  const scale10 = useTransform(scrollYProgress, [0, 1], [1, 10]);
  const labelOpacity = useTransform(scrollYProgress, [0.75, 0.95], [1, 0]);
  const closingOpacity = useTransform(scrollYProgress, [0.82, 0.97], [0, 1]);
  const closingY = useTransform(scrollYProgress, [0.82, 1], ["translateY(24px)", "translateY(0px)"]);

  const scaleMap: Record<number, MotionValue<number>> = {
    5: scale5,
    7: scale7,
    10: scale10,
  };

  return (
    <section ref={container} className="relative h-[300vh]">
      {/* The stage is the large viewport tall (as if the phone's address bar
          were hidden), so when the bar slides away on scroll the collage still
          reaches the bottom of the screen instead of stopping short. */}
      <div className="sticky top-0 h-svh supports-[height:100lvh]:h-lvh overflow-hidden bg-brand-bg flex items-center justify-center">
        {/* Label stays through the zoom and fades as the photo reaches full size */}
        <motion.h2
          style={{ opacity: labelOpacity }}
          className="absolute z-10 text-[12px] uppercase tracking-[0.14em] text-[#ede5d5]"
        >
          On Location
        </motion.h2>

        <motion.div
          style={{ scale: centerScale, zIndex: hoveredIndex === -1 ? 50 : 0, willChange: "transform" }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
        >
          <motion.div
            className="relative overflow-hidden pointer-events-auto"
            style={{
              width: `min(100vw, calc(100svh * ${CENTER.ratio}))`,
              aspectRatio: CENTER.ratio,
              borderRadius: centerRadius,
            }}
            onMouseEnter={() => setHoveredIndex(-1)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <Image
              src={CENTER.src}
              fill
              alt="Backroads crew filming on a mountain ridge"
              className="object-contain"
              sizes="100vw"
              quality={80}
              priority
            />
            {closing && (
              <motion.div
                style={{ opacity: closingOpacity }}
                className="pointer-events-none absolute inset-0 flex items-center justify-center bg-gradient-to-t from-black/50 via-black/35 to-black/25 px-6 text-center"
              >
                <motion.div style={{ transform: closingY }}>{closing}</motion.div>
              </motion.div>
            )}
          </motion.div>
        </motion.div>

        {/* Each picture is its own small layer (not a full-screen one), zoomed
            about the centre of the screen so the ring flies outward as before. */}
        {pictures.map((pic, index) => {
          const { top, left, width, height } = pic.style;
          const m = pic.mobile;
          return (
            <motion.div
              key={index}
              className="zp-pic"
              style={
                {
                  "--w": width,
                  "--h": height,
                  "--t": top,
                  "--l": left,
                  "--mw": `${m.w}vw`,
                  "--mh": `${(m.w / pic.ar).toFixed(2)}vw`,
                  "--mt": `${m.y}svh`,
                  "--ml": `${m.x}vw`,
                  scale: scaleMap[pic.scaleValue],
                  zIndex: hoveredIndex === index ? 50 : index + 1,
                  willChange: "transform",
                  position: "absolute",
                  width: "var(--W)",
                  height: "var(--H)",
                  left: "calc(50% - var(--W) / 2 + var(--L))",
                  top: "calc(50% - var(--H) / 2 + var(--T))",
                  transformOrigin: "calc(var(--W) / 2 - var(--L)) calc(var(--H) / 2 - var(--T))",
                } as MotionStyle
              }
            >
              <div
                className="relative h-full w-full overflow-hidden rounded-md transition-transform duration-300 ease-out cursor-pointer"
                style={{
                  backfaceVisibility: "hidden",
                  outline: "1px solid transparent",
                  transform: hoveredIndex === index ? "scale(1.15)" : "scale(1)",
                  boxShadow: hoveredIndex === index ? "0 8px 30px rgba(0,0,0,0.25)" : "none",
                }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <Image
                  src={pic.src}
                  fill
                  alt="Behind the scenes"
                  className="object-cover scale-[1.02]"
                  sizes="(max-width: 768px) 60vw, 40vw"
                />
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
