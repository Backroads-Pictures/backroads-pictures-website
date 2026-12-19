import Link from "next/link";
import { CtaLink, Eyebrow, Heading, Reveal } from "@/components/work-with-us/parts";

/* 02 — Who we are: the studio today, directly under the About hero (Peter's final copy) */

const link =
  "underline decoration-brand-green/30 underline-offset-[0.2em] transition-colors duration-300 hover:decoration-brand-green";

export default function AboutIntro() {
  return (
    <section className="bg-brand-bg px-6 md:px-10 py-24 lg:py-32">
      <div className="mx-auto max-w-[1600px] grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-16">
        <Reveal className="md:col-span-5">
          <Eyebrow>Who we are</Eyebrow>
          <Heading size="md">The best stories are rarely found on the beaten path.</Heading>
        </Reveal>
        <Reveal className="md:col-span-6 md:col-start-7 space-y-7" delay={0.1}>
          <p className="text-[19px] md:text-[22px] leading-[1.55] text-brand-green">
            We&rsquo;re drawn to the edges of things. The far corners of the map. The places where cultures
            converge, traditions endure and new ideas take root. We&rsquo;re fascinated by humanity in all its
            forms and the wonderfully unpredictable business of getting to know one another.
          </p>
          <div className="space-y-6 text-[16px] md:text-[18px] leading-[1.7] font-light text-brand-text">
            <p>
              Backroads Pictures is an independent creative documentary studio and global production company
              specializing in feature documentaries, original series and premium branded entertainment.
            </p>
            <p>
              Founded by Emmy-nominated filmmaker{" "}
              <Link href="/peter-goetz" className={link}>
                Peter Goetz
              </Link>
              , Backroads brings together an international community of directors, producers, cinematographers,
              photographers, journalists and artists with a shared appetite for discovery and an obsession with
              the craft of filmmaking.
            </p>
            <p>
              Our work takes us from the open ocean to the factory floor, from recording studios and research
              laboratories to communities well beyond the reach of paved roads. We explore culture, adventure,
              science, innovation and our ever-evolving relationship with the natural world.
            </p>
            <p>
              We develop original films and creative campaigns for brands, agencies, entertainment platforms,
              foundations and nonprofit organizations. Our collaborators include Patagonia, National Geographic,
              Spotify, Delta Air Lines, Airbnb, Mastercard, Conservation International and Global Citizen.
            </p>
            <p>
              From our Emmy-nominated feature documentary{" "}
              <Link href="/work/searching-for-amani" className={link}>
                <em>Searching for Amani</em>
              </Link>{" "}
              to our Webby Award-winning series{" "}
              <Link href="/case-studies/spotify-delta" className={link}>
                <em>The Passport Sessions</em>
              </Link>
              , we approach each project with the instincts of a journalist, the imagination of a filmmaker and
              the curiosity of a traveler.
            </p>
            <p>We leave a little room for the unexpected.</p>
          </div>
          <p className="pt-4 text-[clamp(1.75rem,2.6vw,2.5rem)] leading-[1.05] uppercase text-brand-green font-[family-name:var(--font-anzeigen)]">
            That&apos;s why we take the backroads.
          </p>
          <div className="pt-2">
            <CtaLink href="/work">Explore our work</CtaLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
