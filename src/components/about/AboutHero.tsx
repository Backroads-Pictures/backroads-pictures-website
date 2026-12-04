"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function AboutHero() {
  return (
    <section className="bg-brand-bg">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10 pt-28 md:pt-36">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-5 text-[12px] uppercase tracking-[0.14em] text-brand-text-muted"
        >
          About Backroads
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: EASE }}
          className="flex gap-4 md:gap-6"
        >
          <span aria-hidden className="w-[2px] shrink-0 bg-[#606c38]" />
          <h1 className="text-[clamp(3.5rem,9.5vw,10rem)] leading-[0.84] [word-spacing:-0.06em] uppercase text-brand-green font-[family-name:var(--font-anzeigen)]">
            Explore,
            <br />
            connect,
            <br />
            protect
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: EASE }}
          className="mt-12 md:mt-16 grid grid-cols-1 md:grid-cols-12"
        >
          <div className="md:col-span-6 md:col-start-7 space-y-5">
            <p className="text-lg md:text-[20px] leading-[1.6] font-light text-brand-text">
              Backroads Pictures is an award-winning creative studio for branded documentary and impact
              storytelling.
            </p>
            <p className="text-[16px] md:text-[17px] leading-[1.7] font-light text-brand-text-muted">
              From Los Angeles, New York and Lisbon, we&apos;ve spent more than a decade making
              documentaries, brand films and impact campaigns with partners like Patagonia, National
              Geographic and Conservation International.
            </p>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.6 }}
        className="mx-auto max-w-[1600px] px-6 md:px-10 pt-16 md:pt-20 pb-6"
      >
        <p className="mb-4 text-[12px] uppercase tracking-[0.14em] text-brand-text-muted">On location</p>
        <div className="relative aspect-[16/9] md:aspect-[21/9] overflow-hidden bg-brand-card">
          <Image
            src="/images/about-hero.jpg"
            alt="Community filmmaking on location"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        </div>
      </motion.div>
    </section>
  );
}
