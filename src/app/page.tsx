import Link from "next/link";
import { getFeaturedProjects } from "@/lib/projects";
import ProjectGrid from "@/components/portfolio/ProjectGrid";
import HeroVideo from "@/components/hero/HeroVideo";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Backroads Pictures | Award-Winning Documentary & Branded Film Studio",
  absoluteTitle: true,
  description:
    "An award-winning independent studio making documentaries, series and branded films about people, place and the planet. Emmy-nominated. Webby-winning.",
  path: "/",
});

export default function Home() {
  const featuredProjects = getFeaturedProjects().slice(0, 6);

  return (
    <main className="relative">
      {/* Hero Section */}
      <section data-hero className="relative flex min-h-svh items-center justify-center overflow-hidden -mt-20">
        {/* Background video */}
        <HeroVideo />

        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/40 z-[1]" />

        <div className="relative z-10 text-center max-w-5xl mx-auto px-6">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-semibold tracking-[-0.035em] text-brand-cream leading-[1.1] whitespace-nowrap">
            We tell stories that move.
          </h1>
          <p className="mt-6 text-lg md:text-xl text-brand-cream/80 mx-auto leading-relaxed text-center text-balance md:whitespace-nowrap font-[family-name:var(--font-anzeigen)]">
            A full-service production company and creative studio crafting
            compelling visual narratives.
          </p>
        </div>

      </section>

      {/* Featured Work */}
      <section className="min-h-svh px-6 pt-8 pb-20 md:px-10">
        <div className="mx-auto max-w-[1600px]">
          <div className="flex items-end justify-between mb-12">
            <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-brand-green">
              Featured Work
            </h2>
            <Link
              href="/work"
              className="tap-target text-sm uppercase tracking-[0.15em] text-brand-text-muted hover:text-brand-green transition-colors duration-300"
            >
              View All
            </Link>
          </div>

          <ProjectGrid projects={featuredProjects} />
        </div>
      </section>

    </main>
  );
}
