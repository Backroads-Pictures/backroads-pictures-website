import { Eyebrow, Heading, Reveal } from "@/components/work-with-us/parts";

/* 05 — Global production: the copy that leads into the globe (Peter's final copy) */
export default function GlobalProduction() {
  return (
    <section className="bg-brand-bg px-6 md:px-10 pt-24 lg:pt-32" aria-labelledby="global-heading">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-12 md:grid-cols-12 md:gap-16">
        <Reveal className="md:col-span-5">
          <Eyebrow>Global production</Eyebrow>
          <Heading size="md">
            <span id="global-heading">At home in unfamiliar places.</span>
          </Heading>
        </Reveal>
        <Reveal className="md:col-span-6 md:col-start-7 space-y-6" delay={0.1}>
          <p className="text-[19px] md:text-[22px] leading-[1.55] text-brand-green">
            Working around the world has taught us that the most valuable thing you can bring to a new place is a
            good introduction.
          </p>
          <div className="space-y-6 text-[16px] md:text-[18px] leading-[1.7] font-light text-brand-text">
            <p>
              Over the years, we&rsquo;ve built lasting relationships with filmmakers, journalists, producers,
              researchers and local collaborators who know their corners of the world intimately.
            </p>
            <p>
              Together, we navigate languages, landscapes and cultural complexities, assembling the right team for
              each story, wherever it takes us.
            </p>
            <p>Returning to a place often means picking up a conversation with an old friend.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
