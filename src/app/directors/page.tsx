import { getAllDirectors } from "@/lib/directors";
import DirectorsHero from "@/components/directors/DirectorsHero";
import DirectorsGallery from "@/components/directors/DirectorsGallery";

export const metadata = {
  title: "Directors | Backroads Pictures",
  description:
    "Meet the directors of Backroads Pictures — a collective of visionary filmmakers telling stories that connect, empower, and impact.",
};

export default function DirectorsPage() {
  const directors = getAllDirectors();

  return (
    <main className="min-h-screen">
      <DirectorsHero />

      <section className="px-6 pb-24 pt-8 md:px-10 lg:pb-32 bg-brand-bg">
        <div className="mx-auto max-w-[1600px]">
          <DirectorsGallery directors={directors} />
        </div>
      </section>
    </main>
  );
}
