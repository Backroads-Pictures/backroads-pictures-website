import { CtaLink, Reveal } from "@/components/work-with-us/parts";

/*
 * 09 — The founder's story, condensed. It follows the "Born in Alaska" glacier
 * as a cream editorial panel; each paragraph comes in as it's reached. The
 * full essay lives at /our-story (Peter's professional bio is /peter-goetz).
 */

const paragraphs = [
  "I was a junior at UC Berkeley, working as a photojournalist for The Daily Californian, when a chance encounter with a National Geographic producer on a flight changed the course of my life.",
  "Within months, I'd traded the streets of Berkeley for a remote island in Thailand, working as a camera assistant on Survivor. The Brazilian Amazon followed, then a career in adventure television that would take me around the world.",
  "Years later, while showrunning a National Geographic series in the Alaskan Arctic, I found myself on an expedition searching for a rare hybrid between a polar bear and a grizzly.",
  "We'd gone looking for a bear. What stayed with me was the changing Arctic and the implications for the people and wildlife that called it home.",
  "I wanted to slow down. To pursue stories with greater depth, spend more time with the people I filmed and build an independent home for filmmakers who shared that ambition.",
];

/* Titles set in italics where they appear */
function withTitles(text: string) {
  const parts = text.split(/(The Daily Californian|Survivor)/);
  return parts.map((p, i) => (i % 2 === 1 ? <em key={i}>{p}</em> : p));
}

export default function FounderStory() {
  return (
    <section className="bg-brand-bg px-6 md:px-10 pt-20 pb-24 lg:pt-28 lg:pb-32" aria-label="The founder's story, in brief">
      <div className="mx-auto max-w-[44rem]">
        <Reveal>
          <p className="text-[clamp(1.5rem,2.4vw,2.1rem)] leading-[1.35] text-brand-green">
            I have my grandmother&rsquo;s birthday to thank for a career in filmmaking.
          </p>
        </Reveal>
        <div className="mt-10 space-y-7 text-[17px] md:text-[19px] leading-[1.75] font-light text-brand-text">
          {paragraphs.map((p, i) => (
            <Reveal key={i} delay={0.04}>
              <p>{withTitles(p)}</p>
            </Reveal>
          ))}
          <Reveal>
            <p className="text-brand-green">In 2016, Backroads Pictures was born.</p>
          </Reveal>
          <Reveal>
            <p className="text-[clamp(1.25rem,1.8vw,1.6rem)] leading-[1.4] text-brand-green">
              We&rsquo;ve been taking the long way ever since.
            </p>
          </Reveal>
        </div>
        <Reveal className="mt-12 flex flex-wrap items-end justify-between gap-6 border-t border-brand-green/15 pt-8">
          <div>
            <p className="text-[13px] uppercase tracking-[0.08em] font-medium text-brand-green">Peter Goetz</p>
            <p className="mt-1 text-[11px] uppercase tracking-[0.08em] font-light text-brand-text-muted">
              Founder, Director &amp; Executive Producer
            </p>
          </div>
          <CtaLink href="/our-story">Read the full story</CtaLink>
        </Reveal>
      </div>
    </section>
  );
}
