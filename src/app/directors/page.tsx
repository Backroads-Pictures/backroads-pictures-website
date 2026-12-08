import { getAllDirectors } from "@/lib/directors";
import DirectorsHero from "@/components/directors/DirectorsHero";
import DirectorsGallery from "@/components/directors/DirectorsGallery";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Directors",
  description:
    "Meet the directors behind Backroads Pictures' documentaries and branded films, from climate and conservation stories to music and culture.",
  path: "/directors",
});

export default function DirectorsPage() {
  const directors = getAllDirectors();

  return (
    <main className="min-h-screen">
      <DirectorsHero />

      <section className="px-6 pb-24 md:px-10 lg:pb-32 bg-brand-bg">
        <div className="mx-auto max-w-[1600px]">
          <DirectorsGallery directors={directors} />
        </div>
      </section>
    </main>
  );
}
