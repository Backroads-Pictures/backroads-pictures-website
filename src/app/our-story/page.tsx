import Image from "next/image";
import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { ourStory } from "@/data/our-story";
import { absoluteUrl, orgRef, pageMetadata } from "@/lib/seo";
import { CtaLink } from "@/components/work-with-us/parts";

/*
 * /our-story — "Take the long way", Peter's founder's story as a personal
 * essay: a narrow reading column in Garamond, chapter heads, a few
 * full-width pull quotes and full-bleed photographs breaking into the text.
 * No logo walls or sales copy here. Archival pictures (contact sheets, the
 * Daily Cal, Survivor, Sofia, Kaktovik…) go in as Peter gathers them.
 */

const title = "Take the long way.";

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

      {/* Opening */}
      <header className="px-6 pb-16 pt-32 md:px-10 md:pb-24 md:pt-44">
        <div className="mx-auto max-w-[1400px]">
          <p className="text-[12px] uppercase tracking-[0.14em] text-brand-text-muted">The founder&rsquo;s story</p>
          <h1 className="mt-6 text-[clamp(3.5rem,11vw,11rem)] leading-[0.84] uppercase text-brand-green font-[family-name:var(--font-anzeigen)]">
            {title}
          </h1>
          <p className={`mt-10 text-[clamp(1.2rem,1.6vw,1.5rem)] italic text-brand-text ${serif}`}>
            By Peter Goetz, Founder of Backroads Pictures
          </p>
        </div>
      </header>

      <article>
        {ourStory.map((c, ci) => (
          <Fragment key={c.heading}>
            <section className="px-6 md:px-10" aria-labelledby={`chapter-${ci}`}>
              <div className="mx-auto max-w-[38rem] border-t border-brand-green/15 pb-14 pt-12 md:pb-20 md:pt-16">
                <h2
                  id={`chapter-${ci}`}
                  className={`text-[clamp(1.6rem,2.4vw,2.15rem)] italic leading-[1.15] text-brand-green ${serif}`}
                >
                  {c.heading}
                </h2>
                <div className={`mt-8 space-y-6 text-[19px] leading-[1.65] text-brand-text md:text-[21px] ${serif}`}>
                  {c.paragraphs.map((p, i) => (
                    <p key={i}>{inline(p)}</p>
                  ))}
                </div>
              </div>
            </section>

            {c.pullQuote && (
              <aside aria-hidden className="px-6 py-10 md:px-10 md:py-16">
                <blockquote
                  className={`mx-auto max-w-[1100px] text-center text-[clamp(1.9rem,4vw,3.6rem)] italic leading-[1.12] text-brand-green ${serif}`}
                >
                  {c.pullQuote.map((line, i) => (
                    <span key={i} className="block">
                      {line}
                    </span>
                  ))}
                </blockquote>
              </aside>
            )}

            {c.photo && (
              <figure className="my-6 md:my-12">
                <div className="relative h-[70svh] min-h-[420px] w-full overflow-hidden bg-brand-card">
                  <Image
                    src={c.photo.src}
                    alt={c.photo.alt}
                    fill
                    sizes="100vw"
                    className="object-cover"
                    style={c.photo.position ? { objectPosition: c.photo.position } : undefined}
                  />
                </div>
                {c.photo.caption && (
                  <figcaption className="mx-auto mt-3 max-w-[1400px] px-6 text-right text-[11px] uppercase tracking-[0.14em] text-brand-text-muted md:px-10">
                    {c.photo.caption}
                  </figcaption>
                )}
              </figure>
            )}
          </Fragment>
        ))}

        {/* Coda */}
        <section className="px-6 pb-28 pt-10 md:px-10 md:pb-40 md:pt-16">
          <div className="mx-auto max-w-[1100px] border-t border-brand-green/15 pt-16 text-center md:pt-24">
            <p className={`text-[clamp(1.9rem,4vw,3.6rem)] leading-[1.12] text-brand-green ${serif}`}>
              We make films because we&rsquo;re curious about the world. We stay involved because we&rsquo;ve come to
              care deeply about the people we&rsquo;ve met along the way.
            </p>
            <div className="mt-14">
              <p className={`text-[clamp(1.5rem,2vw,1.9rem)] italic text-brand-green ${serif}`}>Peter Goetz</p>
              <p className="mt-2 text-[11px] uppercase tracking-[0.14em] text-brand-text-muted">
                Founder, Director &amp; Executive Producer · Backroads Pictures
              </p>
            </div>
            <div className="mt-12 flex justify-center">
              <CtaLink href="/work">Explore our films</CtaLink>
            </div>
          </div>
        </section>
      </article>
    </main>
  );
}
