import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ourStory, storyLead, type StoryPhoto } from "@/data/our-story";
import { absoluteUrl, orgRef, pageMetadata } from "@/lib/seo";
import Fade from "@/components/impact-v2/Fade";
import { CtaLink } from "@/components/work-with-us/parts";

/*
 * /our-story — "Take the long way", Peter's founder's story, laid out like a
 * magazine feature (after Atmos): the lead picture on the left with its credit
 * up the edge, the title in huge capitals beside it, a small byline, then the text in
 * the site's sans with pictures and quotes in the side columns. Pictures
 * beside a chapter stay with you as you read it. Everything fades in.
 */

export const metadata = pageMetadata({
  title: "The Story Behind Backroads Pictures | Peter Goetz",
  absoluteTitle: true,
  description:
    "From Berkeley photojournalism and Survivor to Arctic expeditions for National Geographic, filmmaker Peter Goetz shares the origins of Backroads Pictures.",
  path: "/our-story",
  type: "article",
  shareTitle: "Take the Long Way | The Story Behind Backroads Pictures",
  shareDescription:
    "A chance encounter at 30,000 feet, a summer job on a remote island and an Arctic expedition that changed the course of a filmmaker's career.",
});

/* *italics* and [links](url) inside a paragraph */
function inline(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\*([^*]+)\*|\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1]) out.push(<em key={k++}>{m[1]}</em>);
    else {
      const href = m[3];
      const external = href.startsWith("http");
      out.push(
        external ? (
          <a key={k++} href={href} target="_blank" rel="noopener noreferrer" className="underline decoration-brand-green/30 underline-offset-[0.18em] hover:decoration-brand-green">
            {m[2]}
          </a>
        ) : (
          <Link key={k++} href={href} className="underline decoration-brand-green/30 underline-offset-[0.18em] hover:decoration-brand-green">
            {m[2]}
          </Link>
        ),
      );
    }
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

const serif = "font-[family-name:var(--font-garamond)]";

const label = "text-[11px] uppercase tracking-[0.14em] text-brand-text-muted";
const display = "uppercase text-brand-green [word-spacing:-0.06em] font-[family-name:var(--font-anzeigen)]";

/* A picture with its credit running up the outside edge (beneath it on phones) */
function Photo({ photo, sizes, priority = false, edge = "right" }: { photo: StoryPhoto; sizes: string; priority?: boolean; edge?: "left" | "right" }) {
  return (
    <figure className="relative">
      <div className="relative w-full overflow-hidden bg-brand-card" style={{ aspectRatio: photo.ratio }}>
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover"
          style={photo.position ? { objectPosition: photo.position } : undefined}
        />
      </div>
      {photo.credit && (
        <figcaption
          className={`${label} mt-2.5 md:absolute md:bottom-0 md:mt-0 md:rotate-180 md:whitespace-nowrap md:text-[10px] md:[writing-mode:vertical-rl] ${
            edge === "right" ? "md:left-full md:ml-2" : "md:right-full md:mr-2"
          }`}
        >
          {photo.credit}
        </figcaption>
      )}
    </figure>
  );
}

export default function OurStoryPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Take the Long Way: The Story Behind Backroads Pictures",
    description:
      "From Berkeley photojournalism and Survivor to Arctic expeditions for National Geographic, filmmaker Peter Goetz shares the origins of Backroads Pictures.",
    url: absoluteUrl("/our-story"),
    mainEntityOfPage: absoluteUrl("/our-story"),
    author: {
      "@type": "Person",
      name: "Peter Goetz",
      jobTitle: "Founder, Director & Executive Producer",
      url: absoluteUrl("/peter-goetz"),
      worksFor: orgRef,
    },
    publisher: orgRef,
    about: orgRef,
    image: absoluteUrl("/images/about/glacier-landing-peter-goetz-hd.jpg"),
  };

  return (
    <main className="bg-brand-bg">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Opening: the lead picture on the left, the title beside it */}
      <header className="px-6 pt-6 md:px-10">
        <div className="mx-auto grid max-w-[1600px] gap-y-8 md:grid-cols-12 md:gap-x-10 lg:gap-x-16">
          <Fade className="md:col-span-7">
            <Photo photo={storyLead} sizes="(max-width: 767px) 88vw, 58vw" priority edge="left" />
          </Fade>
          <div className="flex flex-col justify-between gap-y-8 md:col-span-5">
            <Fade delay={0.15}>
              <h1 className={`text-[25vw] leading-[0.82] md:-mt-[0.06em] md:text-[clamp(4rem,10.2vw,11.5rem)] ${display}`}>
                Take the
                <br />
                long way.
              </h1>
            </Fade>
            <Fade delay={0.3} className={`flex flex-wrap gap-x-10 gap-y-2 ${label}`}>
              <span>The founder&rsquo;s story</span>
              <span>
                Words by{" "}
                <Link href="/peter-goetz" className="text-brand-green underline decoration-brand-green/30 underline-offset-4 hover:decoration-brand-green">
                  Peter Goetz
                </Link>
              </span>
            </Fade>
          </div>
        </div>
      </header>

      <article className="sec-t">
        {ourStory.map((c, ci) => {
          const heading = (
            <Fade>
              <h2 id={`chapter-${ci}`} className={`text-[clamp(2.25rem,3.8vw,3.9rem)] leading-[0.9] [text-wrap:balance] ${display}`}>
                {c.heading}
              </h2>
            </Fade>
          );
          const text = "text-[18px] leading-[1.55] text-brand-text md:text-[19px]";
          return (
            <section key={c.heading} className="px-6 sec-y md:px-10" aria-labelledby={`chapter-${ci}`}>
              <div className="mx-auto max-w-[1600px]">
                {c.wide && (
                  <Fade className="stack-b -mx-6 md:mx-0">
                    <Photo photo={c.wide} sizes="(max-width: 1600px) 100vw, 1600px" />
                  </Fade>
                )}
                {c.side ? (
                  <div className="grid gap-y-8 md:grid-cols-12 md:gap-x-10 lg:gap-x-16">
                    <div className={`md:row-start-1 ${c.side === "left" ? "md:col-span-6 md:col-start-7" : "md:col-span-6 md:col-start-1"}`}>
                      {heading}
                      <div className={`mt-7 space-y-5 ${text}`}>
                        {c.paragraphs.map((p, i) => (
                          <Fade as="p" key={i}>
                            {inline(p)}
                          </Fade>
                        ))}
                      </div>
                    </div>
                    <div className={`md:row-start-1 ${c.side === "left" ? "md:col-span-6 md:col-start-1" : "md:col-span-6 md:col-start-7"}`}>
                      <div className="space-y-8 md:sticky md:top-28">
                        {c.photo && (
                          <Fade>
                            <Photo photo={c.photo} sizes="(max-width: 767px) 100vw, 48vw" edge={c.side} />
                          </Fade>
                        )}
                        {c.pullQuote && (
                          <Fade>
                            <blockquote
                              aria-hidden
                              className={`text-[clamp(1.75rem,3vw,2.9rem)] italic leading-[1.12] text-brand-green ${serif}`}
                            >
                              {c.pullQuote.map((line) => (
                                <span key={line} className="block">
                                  {line}
                                </span>
                              ))}
                            </blockquote>
                          </Fade>
                        )}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="grid gap-y-7 md:grid-cols-12 md:gap-x-10 lg:gap-x-16">
                    <div className="md:col-span-4">{heading}</div>
                    <div className={`md:col-span-8 lg:columns-2 lg:gap-x-10 [&>p]:mb-5 [&>p]:break-inside-avoid ${text}`}>
                      {c.paragraphs.map((p, i) => (
                        <Fade as="p" key={i}>
                          {inline(p)}
                        </Fade>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </section>
          );
        })}

        {/* Coda */}
        <section className="px-6 sec-y md:px-10">
          <Fade className="mx-auto max-w-[1100px] text-center">
            <p className={`text-[clamp(1.9rem,4vw,3.6rem)] leading-[1.12] text-brand-green ${serif}`}>
              We make films because we&rsquo;re curious about the world. We stay involved because we&rsquo;ve come to
              care deeply about the people we&rsquo;ve met along the way.
            </p>
            <div className="stack-t">
              <p className={`text-[clamp(1.5rem,2vw,1.9rem)] italic text-brand-green ${serif}`}>Peter Goetz</p>
              <p className="mt-2 text-[11px] uppercase tracking-[0.14em] text-brand-text-muted">
                Founder, Director &amp; Executive Producer · Backroads Pictures
              </p>
            </div>
            <div className="stack-t flex justify-center">
              <CtaLink href="/work">Explore our films</CtaLink>
            </div>
          </Fade>
        </section>
      </article>
    </main>
  );
}
