"use client";

import { motion } from "framer-motion";

export default function ScrollLaurels({ children }: { children: React.ReactNode }) {
  return (
    <section className="bg-[#ede5d5] overflow-hidden">
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="py-6 md:py-8"
      >
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          {children}
        </div>
      </motion.div>
    </section>
  );
}
