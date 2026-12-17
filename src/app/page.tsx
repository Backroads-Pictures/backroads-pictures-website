import Link from "next/link";
import { getFeaturedProjects } from "@/lib/projects";
import ProjectGrid from "@/components/portfolio/ProjectGrid";
import HeroVideo from "@/components/hero/HeroVideo";
import { pageMetadata } from "@/lib/seo";
import HomeLaurels from "@/components/home/HomeLaurels";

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

        {/* The reel fades into the page colour, so the hero runs straight into the
            laurels and the films below instead of stopping at a hard edge */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-[34%] bg-gradient-to-b from-transparent via-brand-bg/55 to-brand-bg" />

        <div className="relative z-10 text-center max-w-5xl mx-auto px-6">
          <h1 className="text-3xl sm:text-4xl md:text-[min(4.5rem,calc((min(100vw,64rem)-3.5rem)/15.2))] md:whitespace-nowrap font-semibold tracking-[-0.035em] text-brand-cream leading-[1.1] text-balance">
            How storytelling changes our world
          </h1>
          <p className="mt-6 max-w-3xl text-lg md:text-xl text-brand-cream/80 mx-auto leading-relaxed text-center text-balance">
            An Emmy-nominated and Webby Award-winning creative studio bringing
            the craft of independent cinema to global brands, entertainment
            platforms and mission-driven organizations.
          </p>
        </div>

      </section>

      {/* Award laurels: one clean row */}
      <HomeLaurels />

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
