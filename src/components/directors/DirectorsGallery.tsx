"use client";

import { motion } from "framer-motion";
import type { Director } from "@/types";
import DirectorSlide from "./DirectorSlide";

interface DirectorsGalleryProps {
  directors: Director[];
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export default function DirectorsGallery({
  directors,
}: DirectorsGalleryProps) {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      className="border-t border-brand-green/10"
    >
      {directors.map((director) => (
        <motion.div key={director.id} variants={itemVariants}>
          <DirectorSlide director={director} />
        </motion.div>
      ))}
    </motion.div>
  );
}
