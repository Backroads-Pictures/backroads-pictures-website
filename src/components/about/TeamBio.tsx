"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import type { TeamMember } from "@/types";
import { LinkedInIcon } from "@/components/ui/SocialIcons";

const noop = () => () => {};

/** The page's background colour (cream, or black in dark mode) at the given opacity */
function pageColour(alpha: number) {
  let hex = getComputedStyle(document.body).getPropertyValue("--color-brand-bg").trim();
  // The build may shorten #000000 to #000
  if (/^#[0-9a-f]{3}$/i.test(hex)) hex = "#" + [...hex.slice(1)].map((c) => c + c).join("");
  const n = /^#[0-9a-f]{6}$/i.test(hex) ? parseInt(hex.slice(1), 16) : 0xede5d5;
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
}

/*
 * A team member's bio, in a pop-up over the About page: photo, name, role,
 * bio, LinkedIn. Fades in like the film pop-ups. Escape, the close button or a
 * click outside closes it, and focus goes back to whatever opened it.
 */
export default function TeamBio({ member, onClose }: { member: TeamMember | null; onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null);
  // false on the server and during hydration, true once the page is live
  const mounted = useSyncExternalStore(noop, () => true, () => false);

  useEffect(() => {
    if (!member) return;
    const opener = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.classList.add("overflow-hidden");
    // Focus the panel itself, so opening it doesn't draw a focus ring round the close button
    panelRef.current?.focus({ preventScroll: true });
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("overflow-hidden");
      opener?.focus?.({ preventScroll: true });
    };
  }, [member, onClose]);

  // Rendered on <body>, so no animated or transformed section on the page can trap it
  if (!mounted) return null;
  return createPortal(
    <AnimatePresence>
      {member && (
        /* No fade on this wrapper: an ancestor mid-fade stops the blur below from
           drawing until the fade ends, so the veil and panel fade themselves */
        <motion.div
          key={member.id}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 md:p-10 short:p-3"
          role="dialog"
          aria-modal="true"
          aria-labelledby={`bio-${member.id}`}
          onClick={onClose}
        >
          {/* A frosted veil: the whole page blurred evenly and washed in the page's own
              cream, so dark photos behind the bio don't show through as dark patches */}
          {/* Colour, not opacity, fades in: Chrome holds a blur back until its layer is opaque */}
          <motion.div
            className="absolute inset-0"
            initial={{ backgroundColor: pageColour(0), backdropFilter: "blur(0px)" }}
            animate={{ backgroundColor: pageColour(0.6), backdropFilter: "blur(28px)" }}
            exit={{ backgroundColor: pageColour(0), backdropFilter: "blur(0px)" }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          />

          <motion.div
            ref={panelRef}
            tabIndex={-1}
            /* No fill or blur of its own: the text sits on the same blurred page as everything else */
            style={{ outline: "none" }}
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 8, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            /* Phones: one scrolling column. Larger screens: a fixed-height panel,
               photo filling its column, only the text scrolls. */
            className="relative z-10 w-full max-w-4xl max-h-[calc(100svh-1.5rem)] overflow-y-auto overscroll-contain rounded-sm text-brand-text md:grid md:h-[min(620px,calc(100svh-5rem))] md:max-h-none md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:grid-rows-[minmax(0,1fr)] md:overflow-hidden short:h-[calc(100svh-1.5rem)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              aria-label="Close bio"
              className="tap-target absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full text-brand-green transition-colors duration-200 hover:bg-brand-green/10 md:right-4 md:top-4"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4" aria-hidden>
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>

            {/* Photo: a band across the top on phones, a column on larger screens */}
            {member.photoUrl && (
              <div className="relative aspect-[4/3] w-full md:aspect-auto md:h-full">
                <Image
                  src={member.photoUrl}
                  alt={member.name}
                  fill
                  className="object-cover object-[50%_25%]"
                  // Same sizes as the team row, so the photo it already loaded shows at once
                  sizes="(max-width: 640px) 100vw, (max-width: 768px) 66vw, 40vw"
                  quality={80}
                />
              </div>
            )}

            <div className="px-6 py-7 md:min-h-0 md:overflow-y-auto md:overscroll-contain md:px-10 md:py-12 short:py-6">
              <h2
                id={`bio-${member.id}`}
                className="text-[clamp(1.75rem,4vw,2.5rem)] uppercase leading-[0.95] text-brand-green font-[family-name:var(--font-anzeigen)]"
              >
                {member.name}
              </h2>
              <p className="mt-3 mb-6 text-xs uppercase tracking-[0.2em] text-brand-text font-[family-name:var(--font-anzeigen)]">
                {member.role}
              </p>
              {member.bio?.split("\n\n").map((paragraph, i) => (
                <p key={i} className="mb-3 text-base leading-relaxed text-brand-text last:mb-0">
                  {paragraph}
                </p>
              ))}
              {member.linkedin && (
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tap-target mt-7 inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-brand-green/70 transition-colors duration-300 hover:text-brand-green font-[family-name:var(--font-anzeigen)]"
                >
                  <LinkedInIcon className="h-4 w-4" />
                  LinkedIn
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
