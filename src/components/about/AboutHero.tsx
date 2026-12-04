"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const words = ["Explore", "Connect", "Protect"];

const wordContainerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.2, delayChildren: 0.2 },
  },
};

const wordVariants = {
  hidden: { opacity: 0, y: 100, skewY: 4 },
  visible: {
    opacity: 1,
    y: 0,
    skewY: 0,
    transition: { duration: 1, ease: [0.16, 1, 0.3, 1] as const },
  },
};

const missionContainerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15, delayChildren: 1.0 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export default function AboutHero() {
  return (
    <section className="relative bg-brand-bg">
      <div className="mx-auto max-w-[1600px] w-full px-6 md:px-10 pt-24 md:pt-28 pb-6 md:pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="text-[11px] uppercase tracking-[0.3em] text-brand-text-muted mb-6 font-[family-name:var(--font-anzeigen)]"
            >
              About Backroads
            </motion.p>
            <motion.div
              variants={wordContainerVariants}
              initial="hidden"
              animate="visible"
              className="mb-8 md:mb-10"
            >
              {words.map((word, i) => (
                <motion.div key={word} variants={wordVariants} className="overflow-hidden">
                  <h1 className="text-[clamp(3.5rem,10vw,8rem)] font-bold leading-[0.9] tracking-tight text-brand-green font-[family-name:var(--font-anzeigen)] uppercase">
                    {word}
                    {i < words.length - 1 && (
                      <span className="text-[#dda15e] ml-1 md:ml-3 inline-block align-middle text-[0.5em] leading-none">
                        /
                      </span>
                    )}
                  </h1>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              variants={missionContainerVariants}
              initial="hidden"
              animate="visible"
              className="max-w-xl"
            >
              <motion.p
                variants={fadeUp}
                className="text-xl md:text-2xl lg:text-3xl text-brand-text leading-relaxed font-[family-name:var(--font-garamond)]"
              >
                Backroads Pictures is an award-winning creative studio for branded
                documentary and impact storytelling.
              </motion.p>
              <motion.p
                variants={fadeUp}
                className="mt-6 text-base md:text-lg text-brand-text-muted leading-relaxed font-[family-name:var(--font-garamond)]"
              >
                From Los Angeles, New York and Lisbon, we&apos;ve spent more than a
                decade making documentaries, brand films and impact campaigns with
                partners like Patagonia, National Geographic and Conservation
                International.
              </motion.p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.9, ease: [0.16, 1, 0.3, 1] as const }}
            className="relative aspect-[4/5] lg:aspect-[4/5] rounded-lg overflow-hidden"
          >
            <Image
              src="/images/about-hero.jpg"
              alt="Community filmmaking on location"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              unoptimized
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
