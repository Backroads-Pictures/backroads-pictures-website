"use client";

import { motion } from "framer-motion";

const titleVariants = {
  hidden: { opacity: 0, y: 80, skewY: 3 },
  visible: {
    opacity: 1,
    y: 0,
    skewY: 0,
    transition: { duration: 1, ease: [0.16, 1, 0.3, 1] as const },
  },
};

const subtitleVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export default function ClientsHero() {
  return (
    <section className="bg-brand-bg">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10 pt-10 md:pt-14 pb-8 md:pb-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="overflow-hidden">
            <motion.h1
              variants={titleVariants}
              initial="hidden"
              animate="visible"
              className="text-[clamp(3rem,8vw,7rem)] font-bold leading-[0.95] tracking-tight text-brand-green font-[family-name:var(--font-anzeigen)] uppercase"
            >
              Clients
            </motion.h1>
          </div>
          <motion.p
            variants={subtitleVariants}
            initial="hidden"
            animate="visible"
            className="max-w-sm text-base md:text-lg text-brand-text-muted leading-relaxed font-[family-name:var(--font-garamond)] italic md:text-right md:pb-2"
          >
            For the brands that shape culture and move markets, we serve as a
            trusted creative partner crafting human-first films that earn views
            and leave their mark.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
