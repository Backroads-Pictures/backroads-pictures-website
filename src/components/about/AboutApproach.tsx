import Image from "next/image";
import { CtaLink, Eyebrow, Heading, Reveal } from "@/components/work-with-us/parts";

/*
 * 04 — Our approach: documentary at heart. Kept compact (the Capabilities
 * page has the full breakdown): the copy on one side and four contrasting
 * frames from our work on the other, a documentary, a music series, a piece
 * on science and innovation and an ocean film.
 *
 * TODO: the innovation frame is a stand-in (solar field); swap in a still
 * from Tesla, Canva or Artemyn when we have one.
 */

const frames = [
  {
    src: "/images/impact/headers/amani-camera.jpg",
    alt: "A boy in a white school shirt lifts a camera to his eye as wildfire smoke rises behind him",
    film: "Searching for Amani",
    theme: "Documentary cinema",
    position: "68% 50%",
  },
  {
    src: "/images/case-studies/frames/spotify/frame-15.jpg",
    alt: "An artist sings into a studio microphone, headphones on, under warm light",
    film: "The Passport Sessions",
    theme: "Music and culture",
  },
  {
    src: "/images/capabilities/work-hd/crusoe-ai.jpg",
    alt: "Rows of solar panels across a green field under a bright sky",
    theme: "Science and innovation",
  },
  {
    src: "/images/impact/headers/haenyeo-kelp.jpg",
    alt: "Two haenyeo divers work through a bed of golden kelp, the water blue above them",
    film: "Daughter of the Sea",
    theme: "Ocean and human connection",
  },
];

export default function AboutApproach() {
  return (
    <section className="bg-brand-bg px-6 md:px-10 py-24 lg:py-32" aria-labelledby="approach-heading">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <Eyebrow>Our approach</Eyebrow>
          <Heading size="md">
            <span id="approach-heading">Documentary at heart.</span>
          </Heading>
          <p className="mt-10 text-[19px] md:text-[22px] leading-[1.55] text-brand-green">
            We&rsquo;re interested in what happens when the curiosity of journalism meets the creative ambition of
            cinema.
          </p>
          <div className="mt-7 space-y-6 text-[16px] md:text-[18px] leading-[1.7] font-light text-brand-text">
            <p>
              Every project begins with discovery. We follow leads, speak with experts, spend time in communities
              and look for the people whose experiences can bring a larger story into focus.
            </p>
            <p>
              Sometimes that takes the form of a feature documentary developed over several years. Sometimes
              it&rsquo;s a two-minute brand film, a music series filmed across continents or a portrait of an
              engineer quietly rethinking the way we build things.
            </p>
            <p>The scale changes. Our commitment to the craft remains the same.</p>
            <p>
              We work alongside our partners from the earliest stages of creative development through production,
              post-production and distribution, building each project around its audience and the story we want to
              tell together.
            </p>
          </div>
          <div className="mt-10">
            <CtaLink href="/capabilities">Explore our capabilities</CtaLink>
          </div>
        </Reveal>

        {/* Four contrasting frames, staggered */}
        <div className="grid grid-cols-2 gap-3 self-center md:gap-4 lg:col-span-7">
          {frames.map((f, i) => (
            <Reveal key={f.src} delay={0.08 * i} className={i % 2 === 1 ? "mt-10 md:mt-16" : ""}>
              <figure>
                <div className={`relative overflow-hidden bg-brand-card ${i % 3 === 0 ? "aspect-[4/5]" : "aspect-[4/3]"}`}>
                  <Image
                    src={f.src}
                    alt={f.alt}
                    fill
                    sizes="(max-width: 1024px) 50vw, 30vw"
                    className="object-cover"
                    style={f.position ? { objectPosition: f.position } : undefined}
                  />
                </div>
                <figcaption className="mt-3 text-[11px] uppercase tracking-[0.12em] text-brand-text-muted">
                  {f.film && <span className="text-brand-green">{f.film} · </span>}
                  {f.theme}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
