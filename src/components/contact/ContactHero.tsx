"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
};

const titleVariants = {
  hidden: { opacity: 0, y: 80, skewY: 3 },
  visible: {
    opacity: 1,
    y: 0,
    skewY: 0,
    transition: { duration: 1, ease: [0.16, 1, 0.3, 1] as const },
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

const socialLinks = [
  {
    label: "Instagram",
    href: "https://instagram.com/backroadspictures",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-6 w-6">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/company/backroads-pictures",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://youtube.com/@backroadspictures",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
];

export default function ContactHero() {
  return (
    <section className="bg-brand-bg">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10 pt-10 md:pt-14 pb-24 md:pb-32">
        {/* Title + subtitle row */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-24 md:mb-32">
          <div className="overflow-hidden">
            <motion.h1
              variants={titleVariants}
              initial="hidden"
              animate="visible"
              className="text-[clamp(3rem,8vw,7rem)] font-bold leading-[0.95] tracking-tight text-brand-green font-[family-name:var(--font-anzeigen)] uppercase"
            >
              Contact
            </motion.h1>
          </div>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="max-w-sm text-base md:text-lg text-brand-text-muted leading-relaxed font-[family-name:var(--font-garamond)] italic md:text-right md:pb-2"
          >
            Have a story to tell? We&apos;d love to hear from you.
          </motion.p>
        </div>

        {/* Contact details */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 max-w-4xl"
        >
          {/* Email */}
          <motion.div variants={fadeUp}>
            <h2 className="text-[11px] uppercase tracking-[0.3em] text-brand-text-muted mb-6 font-[family-name:var(--font-anzeigen)]">
              Email
            </h2>
            <a
              href="mailto:info@backroadspictures.com"
              className="text-2xl md:text-3xl lg:text-4xl text-brand-green font-[family-name:var(--font-garamond)] hover:underline underline-offset-8 decoration-brand-green/30 hover:decoration-brand-green transition-all duration-300"
            >
              info@backroadspictures.com
            </a>
          </motion.div>

          {/* Social */}
          <motion.div variants={fadeUp}>
            <h2 className="text-[11px] uppercase tracking-[0.3em] text-brand-text-muted mb-6 font-[family-name:var(--font-anzeigen)]">
              Follow Us
            </h2>
            <div className="flex items-center gap-6">
              {socialLinks.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="text-brand-text-muted hover:text-brand-green transition-colors duration-300"
                >
                  {social.icon}
                </Link>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
