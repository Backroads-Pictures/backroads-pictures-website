"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/*
 * Opening photo with the title set in the open sky at its top left.
 * Desktop shows the whole frame (3:2) so the sky stays where the words sit;
 * phones crop to a taller frame and put the words over a shade at the bottom.
 */
export default function AboutHero() {
  return (
    <section className="relative overflow-hidden bg-brand-card aspect-[4/5] md:aspect-[3/2]">
      <motion.div
        initial={{ opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease: EASE }}
        className="absolute inset-0"
      >
        <Image
          src="/images/about-hero.jpg"
          alt="Community filmmaking on location"
          fill
          priority
          className="object-cover object-[30%_center] md:object-center"
          // Phones crop this landscape photo into a 4:5 frame, so they need ~1.9x the screen width
          sizes="(max-width: 767px) 190vw, 100vw"
          quality={90}
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent md:hidden" />

      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, delay: 0.3, ease: EASE }}
        className="absolute left-6 bottom-8 md:bottom-auto md:left-10 md:top-[3.5vw] text-[clamp(3rem,14vw,5rem)] md:text-[4.6vw] leading-[0.84] uppercase text-brand-cream md:text-brand-green font-[family-name:var(--font-anzeigen)]"
      >
        Explore,{" "}
        <br />
        connect,{" "}
        <br />
        protect
      </motion.h1>
    </section>
  );
}
