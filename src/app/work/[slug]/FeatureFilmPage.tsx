"use client";

import Link from "next/link";
import type { Project } from "@/types";
import type { FeatureFilm as Feature } from "@/data/features";
import FeatureFilm from "@/components/portfolio/FeatureFilm";

/* The film's own page (direct links and search); the Work grid opens the same
   story in a pop-up instead. */
export default function FeatureFilmPage({ project, feature }: { project: Project; feature: Feature }) {
  return (
    <main className="pb-24 md:pb-32">
      <div className="mx-auto max-w-[1400px] px-6 pb-8 pt-12 md:px-10">
        <Link
          href="/work"
          className="tap-target inline-flex items-center gap-2 text-sm uppercase tracking-[0.15em] text-brand-cream/50 transition-colors duration-300 hover:text-brand-cream"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4" aria-hidden>
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          Back to Work
        </Link>
      </div>
      <FeatureFilm project={project} feature={feature} />
    </main>
  );
}
