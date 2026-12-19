import { getImageProps } from "next/image";

const ALT = "Community filmmaking on location";

/*
 * Opening photo with the title set in the open sky at its top left.
 * Desktop shows the whole frame (3:2) so the sky stays where the words sit;
 * phones crop to a taller frame and put the words over a shade at the bottom.
 *
 * Phones get their own 4:5 file, cut from the photo exactly where the phone
 * frame used to crop it (30% across), so they download only the part they
 * show: about a third of the bytes of the full landscape photo at that size.
 */
export default function AboutHero() {
  const {
    props: { srcSet: wideSrcSet },
  } = getImageProps({ src: "/images/about-hero.jpg", alt: ALT, fill: true, sizes: "100vw", quality: 80 });
  const {
    props: { srcSet: tallSrcSet, ...img },
  } = getImageProps({
    src: "/images/about-hero-portrait.jpg",
    alt: ALT,
    fill: true,
    sizes: "100vw",
    quality: 80,
    loading: "eager",
    fetchPriority: "high",
  });

  return (
    <section className="relative overflow-hidden bg-brand-card aspect-[4/5] md:aspect-[3/2]">
      {/* Visible from the first paint (no fade waiting on scripts); it just settles in */}
      <div className="absolute inset-0 animate-[settle_1.4s_cubic-bezier(0.16,1,0.3,1)_both] motion-reduce:animate-none">
        <picture>
          <source media="(min-width: 768px)" srcSet={wideSrcSet} sizes="100vw" />
          {/* eslint-disable-next-line jsx-a11y/alt-text -- alt comes from getImageProps */}
          <img {...img} srcSet={tallSrcSet} className="object-cover object-center" />
        </picture>
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent md:hidden" />

      <h1
        className="animate-[rise_1.1s_cubic-bezier(0.16,1,0.3,1)_0.3s_both] motion-reduce:animate-none absolute left-6 bottom-8 md:bottom-auto md:left-10 md:top-[3.5vw] text-[clamp(3rem,14vw,5rem)] md:text-[4.6vw] leading-[0.84] uppercase text-brand-cream md:text-brand-green font-[family-name:var(--font-anzeigen)]"
      >
        {/* The page's main heading for search and screen readers; the photo carries the rest */}
        <span className="sr-only">About Backroads Pictures: </span>
        Stay
        <br />
        curious.
      </h1>
    </section>
  );
}
