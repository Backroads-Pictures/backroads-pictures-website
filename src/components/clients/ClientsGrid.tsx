"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { Client } from "@/types";

interface ClientsGridProps {
  clients: Client[];
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
  },
};

// Logos that need less padding to appear visually balanced
const largerLogos = new Set(["genesis", "red-bull", "discovery-channel", "patagonia", "monocle"]);

export default function ClientsGrid({ clients }: ClientsGridProps) {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-0"
    >
      {clients.map((client) => (
        <motion.div
          key={client.id}
          variants={itemVariants}
          className="group relative aspect-[3/2] overflow-hidden"
        >
          <div className={`absolute inset-0 flex items-center justify-center ${largerLogos.has(client.id) ? "p-3 md:p-6" : "p-5 sm:p-8 md:p-12"}`}>
            <div className="relative w-full h-full">
              <Image
                src={client.logoUrl}
                alt={client.name}
                fill
                quality={90}
                className="object-contain grayscale brightness-0 opacity-50 md:opacity-40 dark:invert-[0.92] dark:opacity-55 dark:group-hover:invert-0 group-hover:grayscale-0 group-hover:brightness-100 group-hover:opacity-90 transition-all duration-500 group-hover:scale-105"
                sizes="(max-width: 640px) 33vw, (max-width: 1024px) 25vw, 16vw"
              />
            </div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}
