"use client";

import { motion } from "framer-motion";
import ReelPlayer from "@/components/about/ReelPlayer";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function WorkWithUsHero() {
  return (
    <section className="bg-brand-bg">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10 pt-10 md:pt-14 pb-16 md:pb-24">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 md:mb-14">
          <div className="overflow-hidden">
            <motion.h1
              initial={{ opacity: 0, y: 80, skewY: 3 }}
              animate={{ opacity: 1, y: 0, skewY: 0 }}
              transition={{ duration: 1, ease: EASE }}
              className="text-[clamp(3rem,8vw,7rem)] font-bold leading-[0.95] tracking-tight text-brand-green font-[family-name:var(--font-anzeigen)] uppercase"
            >
              Work With Us
            </motion.h1>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: EASE }}
            className="max-w-sm text-base md:text-lg text-brand-text-muted leading-relaxed font-[family-name:var(--font-garamond)] italic md:text-right md:pb-2"
          >
            A creative studio for branded documentary and impact storytelling.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.5, ease: EASE }}
        >
          <ReelPlayer />
        </motion.div>
      </div>
    </section>
  );
}
