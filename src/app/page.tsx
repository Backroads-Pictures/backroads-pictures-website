import Link from "next/link";
import { getFeaturedProjects } from "@/lib/projects";
import ProjectGrid from "@/components/portfolio/ProjectGrid";
import HeroVideo from "@/components/hero/HeroVideo";
import { pageMetadata } from "@/lib/seo";
import Laurels from "@/components/home/Laurels";
import ScrollLaurels from "@/components/about/ScrollLaurels";

export const metadata = pageMetadata({
  title: "Backroads Pictures | Award-Winning Documentary & Branded Film Studio",
  absoluteTitle: true,
  description:
    "An Emmy-nominated and Webby Award-winning creative studio bringing the craft of independent cinema to global brands, entertainment platforms and mission-driven organizations.",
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
            Stories that move the world.
          </h1>
          <p className="mt-6 max-w-3xl text-lg md:text-xl text-brand-cream/80 mx-auto leading-relaxed text-center text-balance font-[family-name:var(--font-anzeigen)]">
            An Emmy-nominated and Webby Award-winning creative studio bringing
            the craft of independent cinema to global brands, entertainment
            platforms and mission-driven organizations.
          </p>
        </div>

      </section>

      {/* Award Laurels (same section as the About page) */}
      <ScrollLaurels>
        <Laurels />
      </ScrollLaurels>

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

          <div className="-mt-4 mb-12 max-w-3xl">
            <p className="text-[12px] uppercase tracking-[0.14em] text-brand-text-muted mb-4">
              Selected work
            </p>
            <p className="text-lg md:text-xl leading-relaxed text-brand-green">
              From award-winning independent documentaries to global branded
              entertainment campaigns, our work explores the people, cultures,
              ideas and innovations shaping our world.
            </p>
          </div>

          <ProjectGrid projects={featuredProjects} />
        </div>
      </section>

    </main>
  );
}
