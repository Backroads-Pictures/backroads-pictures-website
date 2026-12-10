"use client";

import { useCallback, useState } from "react";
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
  /* One bio open at a time */
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = useCallback((id: string, row: HTMLElement) => {
    setOpenId((cur) => (cur === id ? null : id));
    /* A bio closing above would shove the clicked name up the page; hold it
       where it was clicked until the rows settle */
    const start = row.getBoundingClientRect().top;
    const until = performance.now() + 650;
    const hold = () => {
      const drift = row.getBoundingClientRect().top - start;
      if (Math.abs(drift) > 0.5) window.scrollBy({ top: drift, behavior: "instant" as ScrollBehavior });
      if (performance.now() < until) requestAnimationFrame(hold);
    };
    requestAnimationFrame(hold);
  }, []);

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
          <DirectorSlide
            director={director}
            isExpanded={openId === director.id}
            onToggle={(row) => toggle(director.id, row)}
          />
        </motion.div>
      ))}
    </motion.div>
  );
}
