import { getFounders, getTeamMembers } from "@/lib/team";
import TeamGrid from "@/components/about/TeamGrid";

export const metadata = {
  title: "About | Backroads Pictures",
  description:
    "Backroads Pictures is an award-winning, global production studio giving voice to stories that connect, empower, and impact.",
};

export default function AboutPage() {
  const founders = getFounders();
  const team = getTeamMembers();
  const allMembers = [...founders, ...team];

  return (
    <main className="min-h-screen">
      {/* Hero Statement */}
      <section className="px-6 pt-16 pb-20 md:px-10 lg:pt-24 lg:pb-28">
        <div className="mx-auto max-w-[1600px]">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.15] tracking-tight text-brand-green max-w-5xl font-[family-name:var(--font-garamond)]">
            Backroads is an award-winning, global production studio. We give a
            voice to stories that aim to connect, empower and impact.
          </h1>
          <p className="mt-8 text-lg md:text-xl text-brand-text-muted max-w-3xl leading-relaxed font-[family-name:var(--font-anzeigen)]">
            Seeking narratives that focus on community and our planet, we
            believe that storytelling has the capacity to change the world.
          </p>
        </div>
      </section>

      {/* Team */}
      <section className="px-6 pb-20 md:px-10 lg:pb-28">
        <div className="mx-auto max-w-[1600px]">
          <h2 className="text-xs uppercase tracking-[0.2em] text-brand-text-muted mb-10 font-[family-name:var(--font-anzeigen)]">
            Team
          </h2>
          <TeamGrid members={allMembers} variant="row" />
        </div>
      </section>
    </main>
  );
}
