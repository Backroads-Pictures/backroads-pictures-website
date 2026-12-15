"use client";

import Image from "next/image";
import { motion } from "framer-motion";

/*
 * Home page award strip: one clean row of the top laurels on a flour band.
 * Uses the same artwork as the full About page set (src/components/home/Laurels.tsx).
 * Narrower screens drop laurels from the end so the row never wraps.
 */
const laurels = [
  { src: "/images/laurels/01-emmy-nominee-2026.png", alt: "Emmy Nominee 2026, Outstanding Social Issue Documentary", wide: true },
  { src: "/images/laurels/03-tribeca-maysles-award-2024.png", alt: "Tribeca Festival 2024, Albert Maysles Award" },
  { src: "/images/laurels/02-webby-winner-2025.png", alt: "Webby Award Winner 2025" },
  { src: "/images/laurels/04-raindance-best-doc-2024.png", alt: "Raindance Film Festival 2024, Best Documentary Feature" },
  { src: "/images/laurels/06-jackson-wild-finalist-2024.png", alt: "Jackson Wild Finalist 2024" },
  { src: "/images/laurels/07-kendal-best-environment-2024.png", alt: "Kendal Mountain Festival 2024, Best Environment Film" },
  { src: "/images/laurels/10-mountainfilm-2024.png", alt: "Mountainfilm 2024 Official Selection" },
  { src: "/images/laurels/09-5point-hayden-kennedy-2024.png", alt: "5Point Adventure Film Festival 2024" },
  { src: "/images/laurels/12-uninterrupted-2024.png", alt: "Uninterrupted Film Festival 2024" },
  { src: "/images/laurels/05-jackson-wild-2023.png", alt: "Jackson Wild Awards 2023" },
  { src: "/images/laurels/11-mountainfilm-2023.png", alt: "Mountainfilm 2023 Official Selection" },
];

// Which screen size each laurel first appears at (index-based)
function visibility(i: number) {
  if (i < 4) return "block";
  if (i < 6) return "hidden md:block";
  if (i < 7) return "hidden lg:block";
  if (i < 9) return "hidden xl:block";
  return "hidden 2xl:block";
}

export default function HomeLaurels() {
  return (
    <section className="bg-brand-bg overflow-hidden">
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="py-6 md:py-8"
      >
        <ul className="mx-auto max-w-[1400px] px-6 md:px-10 flex flex-nowrap items-center justify-center gap-3 md:gap-5">
          {laurels.map((l, i) => (
            <li
              key={l.src}
              className={`relative h-10 md:h-12 lg:h-14 flex-shrink-0 ${visibility(i)} ${
                l.wide ? "w-28 md:w-36 lg:w-40" : "w-14 md:w-20 lg:w-24"
              }`}
            >
              <Image
                src={l.src}
                alt={l.alt}
                title={l.alt}
                fill
                className="dark-art object-contain opacity-80"
                sizes={l.wide ? "160px" : "96px"}
              />
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}
