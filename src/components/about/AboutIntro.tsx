import { Eyebrow, Heading, Reveal } from "@/components/work-with-us/parts";

/* Studio introduction, directly under the About hero. */
const paragraphs = [
  "We're drawn to the edges of things. The far corners of the map. The places where cultures collide, traditions endure and new ideas take root. We're fascinated by humanity in all its forms, by the things that make us different and the threads that connect us. We believe the best stories come from showing up, listening closely and leaving enough room for the unexpected.",
  "Founded by Emmy-nominated filmmaker Peter Goetz, Backroads Pictures is an independent creative studio and global production company built on a love of adventure and an obsession with the craft of filmmaking. With roots in documentary cinema and more than two decades of filmmaking experience across 100 countries, we bring a distinctly human perspective to feature documentaries, original series and premium branded entertainment.",
  "We're a global collective of filmmakers, photographers, journalists, artists and curious minds. We chase stories from the open ocean to the factory floor, from the world's busiest cities to communities well beyond the reach of paved roads. We're as comfortable sleeping under the stars as we are sitting in a boardroom developing creative with some of the world's most ambitious brands.",
  "Our work has earned Emmy recognition, a Webby Award and international festival honors, including Tribeca and Raindance. From our feature documentary Searching for Amani to collaborations with Patagonia, National Geographic, Spotify, Delta Air Lines, Airbnb, Mastercard, Conservation International and Global Citizen, we bring the same curiosity, conviction and attention to craft to every frame.",
  "From the first spark of an idea to the moment a film finds its audience, we bring together creative strategy, journalistic instinct, cinematic production and a deep understanding of the people and places we encounter.",
  "We believe good films should make you feel something. Great ones stay with you, change the way you see the world and perhaps even the way you move through it.",
];

export default function AboutIntro() {
  return (
    <section className="bg-brand-bg px-6 md:px-10 py-24 lg:py-32">
      <div className="mx-auto max-w-[1600px] grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-16">
        <Reveal className="md:col-span-5">
          <Eyebrow>Who we are</Eyebrow>
          <Heading size="md">The best stories are rarely found on the beaten path.</Heading>
        </Reveal>
        <Reveal className="md:col-span-6 md:col-start-7 space-y-6" delay={0.1}>
          {paragraphs.map((text, i) => (
            <p
              key={i}
              className={
                i === 0
                  ? "text-[19px] md:text-[22px] leading-[1.55] text-brand-green"
                  : "text-[16px] md:text-[18px] leading-[1.7] font-light text-brand-text"
              }
            >
              {i === 3 ? (
                <>
                  Our work has earned Emmy recognition, a Webby Award and international festival honors,
                  including Tribeca and Raindance. From our feature documentary <em>Searching for Amani</em> to
                  collaborations with Patagonia, National Geographic, Spotify, Delta Air Lines, Airbnb,
                  Mastercard, Conservation International and Global Citizen, we bring the same curiosity,
                  conviction and attention to craft to every frame.
                </>
              ) : (
                text
              )}
            </p>
          ))}
          <p className="pt-4 text-[clamp(1.75rem,2.6vw,2.5rem)] leading-[1.05] uppercase text-brand-green font-[family-name:var(--font-anzeigen)]">
            That&apos;s why we take the backroads.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
