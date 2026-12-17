import Image from "next/image";

/*
 * Opening photo with the title set in the open sky at its top left.
 * Desktop shows the whole frame (3:2) so the sky stays where the words sit;
 * phones crop to a taller frame and put the words over a shade at the bottom.
 */
export default function AboutHero() {
  return (
    <section className="relative overflow-hidden bg-brand-card aspect-[4/5] md:aspect-[3/2]">
      {/* Visible from the first paint (no fade waiting on scripts); it just settles in */}
      <div className="absolute inset-0 animate-[settle_1.4s_cubic-bezier(0.16,1,0.3,1)_both] motion-reduce:animate-none">
        <Image
          src="/images/about-hero.jpg"
          alt="Community filmmaking on location"
          fill
          priority
          className="object-cover object-[30%_center] md:object-center"
          // Phones crop this landscape photo into a 4:5 frame, so they need ~1.9x the screen width
          sizes="(max-width: 767px) 190vw, 100vw"
          quality={80}
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent md:hidden" />

      <h1
        className="animate-[rise_1.1s_cubic-bezier(0.16,1,0.3,1)_0.3s_both] motion-reduce:animate-none absolute left-6 bottom-8 md:bottom-auto md:left-10 md:top-[3.5vw] text-[clamp(3rem,14vw,5rem)] md:text-[4.6vw] leading-[0.84] uppercase text-brand-cream md:text-brand-green font-[family-name:var(--font-anzeigen)]"
      >
        Explore,{" "}
        <br />
        connect,{" "}
        <br />
        protect
      </h1>
    </section>
  );
}
