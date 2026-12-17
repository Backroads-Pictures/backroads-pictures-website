import Image from "next/image";
import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { campaigns, commitments, keyLines, places, upcoming } from "@/data/impact";
import ImpactGlobe from "@/components/impact/ImpactGlobe";
import RevealText from "@/components/impact/RevealText";

/*
 * /impact — DRAFT, hidden while we build it out: kept out of search (noindex),
 * the sitemap and the menu. Reach it by its address only.
 *
 * Films and the campaigns they joined, each with the partner's own call to
 * action; then how we give back and what we'll measure; then how we work.
 */

export const metadata = pageMetadata({
  title: "Impact",
  description:
    "How storytelling changes our world: the campaigns our films have joined, the partners we give to, and how you can act with us.",
  path: "/impact",
  noindex: true,
});

const label = "text-[12px] uppercase tracking-[0.14em] text-brand-text-muted";
const anzeigen = "font-[family-name:var(--font-anzeigen)]";
const garamond = "font-[family-name:var(--font-garamond)]";

export default function ImpactPage() {
  return (
    <main className="bg-brand-bg">
      {/* Draft notice, for the team only while the page is hidden */}
      <p className="relative z-10 bg-[#dda15e] px-6 py-2 text-center text-[11px] uppercase tracking-[0.14em] text-[#283618]">
        Draft · hidden from search and the menu
      </p>

      {/* Banner: haenyeo among the kelp off Jeju. The line sits on the photo's
          bottom edge in the page's flour, its feet on the page below, so it reads
          as part of the page itself */}
      <section className="relative" aria-labelledby="impact-heading">
        <div className="relative aspect-[4/5] overflow-hidden bg-brand-dark md:aspect-[2/1]">
          <Image
            src="/images/impact/banner-haenyeo.jpg"
            alt="Two haenyeo divers among the kelp off Jeju"
            fill
            priority
            sizes="(max-width: 767px) 170vw, 100vw"
            className="object-cover object-[52%_50%] md:object-[50%_38%]"
          />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/40 to-transparent" aria-hidden />
        </div>
        <div className="absolute inset-x-0 bottom-0 px-6 md:px-10">
          <div className="mx-auto max-w-[1600px]">
            <p className="text-[12px] uppercase tracking-[0.14em] text-brand-bg/85 dark:text-[#ebe4d9]/85">Impact</p>
            <h1
              id="impact-heading"
              className={`mt-3 translate-y-[var(--sink)] [--sink:0.2em] text-[clamp(2.75rem,11vw,4.5rem)] leading-[0.9] uppercase text-brand-bg dark:text-[#ebe4d9] md:whitespace-nowrap md:text-[min(calc((100vw-5rem)/13.9),7.2rem)] ${anzeigen} animate-[rise_1.1s_cubic-bezier(0.16,1,0.3,1)_both] motion-reduce:animate-none`}
            >
              How storytelling changes our world
            </h1>
          </div>
        </div>
      </section>

      {/* Key numbers, lighting up letter by letter as they scroll into view */}
      <section className="px-6 pt-24 md:px-10 md:pt-40" aria-labelledby="numbers-heading">
        <div className="mx-auto grid max-w-[1600px] gap-8 md:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] md:gap-10">
          <h2 id="numbers-heading" className={`${label} md:sticky md:top-28 md:self-start md:pt-3`}>
            Our impact so far
          </h2>
          <div className="space-y-12 md:space-y-20">
            {keyLines.map((line) => (
              <RevealText
                key={line.id}
                parts={line.parts}
                className="max-w-[24ch] text-[clamp(1.9rem,4vw,3.75rem)] leading-[1.08] font-medium tracking-[-0.025em] text-brand-green"
                emClassName={`${anzeigen} uppercase tracking-normal text-[#bc6c25] text-[1.1em] leading-none`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* The places our films have worked, turning slowly */}
      <section className="px-6 pt-20 md:px-10 md:pt-32">
        <div className="mx-auto max-w-[1600px]">
          <div className="mt-6 md:-mt-2">
            <ImpactGlobe places={places} />
          </div>
          <p className={`${label} -mt-2 pb-4 text-center`}>
            {places.length} places our films have worked, and counting
          </p>
        </div>
        {/* The page colour runs down into the night of the next film's images */}
        <div className="-mx-6 mt-10 h-32 bg-gradient-to-b from-brand-bg to-[#070e16] md:-mx-10 md:mt-14 md:h-48" aria-hidden />
      </section>

      {/* Next: Light in the Lagoon, announced in January */}
      <section className="relative bg-[#070e16] text-brand-cream" aria-labelledby="upcoming-heading">
        <div className="relative aspect-[4/5] overflow-hidden md:aspect-[21/9]">
          <Image
            src={upcoming.image}
            alt={upcoming.imageAlt}
            fill
            sizes="(max-width: 767px) 230vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          {/* No hard top edge: the image rises out of the dark above it */}
          <div className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-[#070e16] to-transparent" />
          <div className="absolute inset-x-0 bottom-0 px-6 pb-10 md:px-10 md:pb-14">
            <div className="mx-auto max-w-[1600px]">
              <span className="inline-flex rounded-full bg-[#dda15e] px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-[#283618]">
                {upcoming.label}
              </span>
              <h2
                id="upcoming-heading"
                className={`mt-5 text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.88] uppercase ${anzeigen}`}
              >
                {upcoming.film}
              </h2>
              <p className="mt-2 text-[14px] text-brand-cream/70">{upcoming.place}</p>
              <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-brand-cream/90">{upcoming.story}</p>
              <p className={`mt-4 text-[18px] italic text-brand-cream/80 ${garamond}`}>{upcoming.impact}</p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-1 bg-[#070e16] p-1">
          {upcoming.stills.map((s) => (
            <div key={s.src} className="relative aspect-video overflow-hidden">
              <Image src={s.src} alt={s.alt} fill sizes="50vw" className="object-cover" />
            </div>
          ))}
        </div>
      </section>


      {/* Intro */}
      <section className="px-6 py-16 md:px-10 md:py-24">
        <div className="mx-auto grid max-w-[1600px] gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-10">
          <p className={label}>Explore · Connect · Protect</p>
          <div>
            <p className={`text-[clamp(1.5rem,2.6vw,2.25rem)] leading-[1.25] italic text-brand-green ${garamond}`}>
              Every film we make begins with a place and the people who love it. With every one, we ask the same
              question: what can this story change? Whenever we can, we act.
            </p>
            <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-brand-text">
              These are the campaigns our films have joined, alongside the organizations doing the work on the ground.
              A film opens the door. What happens next is up to all of us.
            </p>
          </div>
        </div>
      </section>

      {/* Act with us: one row per film */}
      <section className="px-6 pb-20 md:px-10 md:pb-28" aria-labelledby="act-heading">
        <div className="mx-auto max-w-[1600px]">
          <div className="flex items-end justify-between gap-6">
            <h2
              id="act-heading"
              className={`text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.9] uppercase text-brand-green ${anzeigen}`}
            >
              Act with us
            </h2>
            <p className={`${label} hidden md:block pb-2`}>{campaigns.length} films</p>
          </div>

          <ol className="mt-10 border-t border-brand-green/15">
            {campaigns.map((c, i) => (
              <li key={c.film} className="border-b border-brand-green/15">
                <article className="grid grid-cols-1 gap-5 py-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-10 md:py-10">
                  <Link href={c.watch} className="group relative block aspect-video overflow-hidden bg-brand-card">
                    <Image
                      src={c.image}
                      alt={c.imageAlt}
                      fill
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      sizes="(max-width: 768px) 100vw, 42vw"
                    />
                  </Link>

                  <div className="flex flex-col">
                    <p className={label}>
                      {String(i + 1).padStart(2, "0")} · {c.issue}
                    </p>
                    <h3 className="mt-4 text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[0.95] tracking-[-0.035em] text-brand-green">
                      {c.film}
                    </h3>
                    <p className="mt-2 text-[14px] text-brand-text-muted">
                      {c.place}
                      {c.partner && <> · with {c.partner}</>}
                    </p>
                    <p className="mt-4 max-w-2xl text-[16px] md:text-[17px] leading-relaxed text-brand-text">{c.story}</p>
                    {c.outcome && (
                      <p className={`mt-3 max-w-2xl text-[18px] leading-snug italic text-brand-green ${garamond}`}>
                        {c.outcome}
                      </p>
                    )}

                    {c.numbers && (
                      <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-4">
                        {c.numbers.map((n) => (
                          <div key={n.label} className="flex max-w-[16rem] flex-col-reverse">
                            <dt className="mt-1.5 text-[13px] leading-snug text-brand-text-muted">{n.label}</dt>
                            <dd className="text-3xl font-semibold leading-none tracking-[-0.035em] text-brand-green">
                              {n.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    )}

                    <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3 md:mt-auto md:pt-6">
                      {c.act ? (
                        <a
                          href={c.act.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="tap-target group inline-flex items-center gap-3 rounded-full bg-brand-green px-5 py-2.5 text-[12px] uppercase tracking-[0.14em] font-medium text-brand-cream transition-colors duration-300 hover:bg-[#606c38]"
                        >
                          {c.act.label}
                          <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                            &rarr;
                          </span>
                        </a>
                      ) : (
                        <span className="inline-flex items-center rounded-full border border-dashed border-brand-green/35 px-5 py-2.5 text-[12px] uppercase tracking-[0.14em] text-brand-text-muted">
                          Campaign partner to come
                        </span>
                      )}
                      <Link
                        href={c.watch}
                        className="tap-target group inline-flex items-center gap-3 text-[12px] uppercase tracking-[0.14em] font-medium text-brand-green transition-colors duration-300 hover:text-[#606c38]"
                      >
                        {c.watch.startsWith("/case-studies") ? "Read the case study" : "Watch the film"}
                        <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                          &rarr;
                        </span>
                      </Link>
                    </div>
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Giving back: partners, not percentages */}
      <section className="bg-brand-green px-6 py-20 text-brand-cream md:px-10 md:py-28" aria-labelledby="give-heading">
        <div className="mx-auto max-w-[1600px]">
          <div className="grid gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-10">
            <div>
              <p className="text-[12px] uppercase tracking-[0.14em] text-brand-cream/60">Giving back</p>
              <h2
                id="give-heading"
                className={`mt-4 text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.9] uppercase ${anzeigen}`}
              >
                We give where we film
              </h2>
            </div>
            <div className="md:pt-10">
              <p className={`text-[clamp(1.35rem,2.2vw,1.9rem)] leading-[1.3] italic ${garamond}`}>
                For years we gave through 1% for the Planet. Now we give straight to the people we&rsquo;ve stood beside:
                the guardians, divers, scientists and communities in our films.
              </p>
              <p className="mt-6 max-w-2xl text-[17px] leading-relaxed text-brand-cream/80">
                A share of every production goes to an organization we&rsquo;ve filmed with and seen at work. We measure
                what our own shoots cost the planet, cut what we can, and report what we give, once a year, in plain
                numbers.
              </p>
            </div>
          </div>

          <ul className="mt-14 grid gap-4 md:mt-20 md:grid-cols-3 md:gap-6">
            {commitments.map((c) => (
              <li key={c.label} className="flex flex-col rounded-sm bg-brand-cream/[0.06] p-6 md:p-8">
                <p
                  className={`text-[clamp(2.5rem,4vw,3.5rem)] leading-none ${
                    c.value ? "text-brand-cream" : "text-brand-cream/40"
                  } ${anzeigen} uppercase`}
                >
                  {c.value ?? "In progress"}
                </p>
                <p className="mt-4 text-[15px] font-medium">{c.label}</p>
                <p className="mt-3 text-[15px] leading-relaxed text-brand-cream/70">{c.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How we work */}
      <section className="px-6 py-20 md:px-10 md:py-28" aria-labelledby="ethos-heading">
        <div className="mx-auto max-w-[1600px]">
          <p className={label}>How we work</p>
          <h2
            id="ethos-heading"
            className={`mt-4 text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.9] uppercase text-brand-green ${anzeigen}`}
          >
            Never extract
          </h2>
          <dl className="mt-12 grid gap-10 md:grid-cols-4 md:gap-8">
            {[
              ["Empathy", "We start by listening. The people in our films are experts in their own lives and lands."],
              ["Collaboration", "We show subjects the footage, take their lead and build the story with them."],
              ["Respect", "Nature and culture don't thrive in sameness. We frame people with dignity, never as props."],
              ["Trust", "We go back. The partnerships behind these films run for years, not a single shoot."],
            ].map(([t, d]) => (
              <div key={t} className="border-t border-brand-green/20 pt-5">
                <dt className={`text-2xl uppercase text-brand-green ${anzeigen}`}>{t}</dt>
                <dd className="mt-3 text-[16px] leading-relaxed text-brand-text">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Close */}
      <section className="border-t border-brand-green/15 px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p className={`max-w-4xl text-[clamp(2rem,4.5vw,4rem)] leading-[0.95] uppercase text-brand-green ${anzeigen}`}>
            Have a story that could change something? Let&rsquo;s tell it together.
          </p>
          <Link
            href="/work-with-us"
            className="tap-target group inline-flex shrink-0 items-center gap-3 text-[12px] uppercase tracking-[0.14em] font-medium text-brand-green hover:text-[#606c38] transition-colors duration-300"
          >
            Work with us
            <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
              &rarr;
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
}
