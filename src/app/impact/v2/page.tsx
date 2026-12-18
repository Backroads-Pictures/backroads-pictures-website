import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { commitments } from "@/data/impact";
import {
  approach,
  archive,
  archivePlaces,
  capabilities,
  closingImage,
  features,
  focusAreas,
  heroSequence,
  partnerLogos,
  philosophyImage,
  signature,
  type Feature,
} from "@/data/impact-v2";
import ImpactGlobe from "@/components/impact/ImpactGlobe";
import ImpactIndex from "@/components/impact/ImpactIndex";
import Hero from "@/components/impact-v2/Hero";
import Signature from "@/components/impact-v2/Signature";
import Approach from "@/components/impact-v2/Approach";
import FocusTiles from "@/components/impact-v2/FocusTiles";
import Fade from "@/components/impact-v2/Fade";
import NumberTicker from "@/components/fancy/NumberTicker";
import LetterSwap from "@/components/fancy/LetterSwap";
import UnderlineCenter from "@/components/fancy/UnderlineCenter";

/*
 * /impact/v2 — DRAFT, a second take on the Impact page. It blends what we
 * built at /impact (left untouched) with Peter's brief, "Impact Section and
 * Brand Identity Reframing": his architecture and copy, carried by v1's
 * pieces (the line sinking into the page, the letter-by-letter fill, the
 * turning globe and the archive index, the counters, the giving section).
 *
 * Hidden like v1: noindex, not in the sitemap or the menu.
 *
 *  01 Beyond the final frame        06 Where our curiosity takes us
 *  02 Why we make films              07 Working together (+ giving back)
 *  03 The signature statement        08 In good company
 *  04 Stories in motion (+ archive)  09 We go where the story takes us
 *  05 A film is a starting point
 */

const base = pageMetadata({
  title: "Impact | Documentary Filmmaking & Impact Campaigns | Backroads Pictures",
  absoluteTitle: true,
  description:
    "Backroads Pictures creates character-driven documentaries and impact campaigns exploring climate, conservation, culture, science and social change worldwide.",
  path: "/impact/v2",
  noindex: true,
});
export const metadata: Metadata = {
  ...base,
  openGraph: {
    ...base.openGraph,
    title: "Beyond the final frame. Our work continues.",
    description:
      "Explore how Backroads Pictures brings filmmakers, communities and organizations together to extend the life and influence of documentary film.",
  },
};

const label = "text-[12px] uppercase tracking-[0.14em] text-brand-text-muted";
const garamond = "font-[family-name:var(--font-garamond)]";
const h2 = `text-[clamp(2.4rem,5.4vw,5rem)] leading-[1.02] tracking-[-0.012em] ${garamond}`;

/* Each feature's text sits on the page or on a deeper tone of its own world */
const TONE: Record<Feature["tone"], { bg: string; fg: string; muted: string; rule: string; btn: string }> = {
  page: {
    bg: "bg-brand-bg",
    fg: "text-brand-green",
    muted: "text-brand-text-muted",
    rule: "border-brand-green/15",
    btn: "bg-brand-green text-brand-bg hover:bg-[#606c38]",
  },
  forest: {
    bg: "bg-[#1f2a16]",
    fg: "text-[#ebe4d9]",
    muted: "text-[#ebe4d9]/70",
    rule: "border-[#ebe4d9]/15",
    btn: "bg-[#ebe4d9] text-[#1f2a16] hover:bg-[#dda15e]",
  },
  ocean: {
    bg: "bg-[#0d2433]",
    fg: "text-[#ebe4d9]",
    muted: "text-[#ebe4d9]/70",
    rule: "border-[#ebe4d9]/15",
    btn: "bg-[#ebe4d9] text-[#0d2433] hover:bg-[#dda15e]",
  },
  dusk: {
    bg: "bg-[#070e16]",
    fg: "text-[#ebe4d9]",
    muted: "text-[#ebe4d9]/70",
    rule: "border-[#ebe4d9]/15",
    btn: "bg-[#ebe4d9] text-[#070e16] hover:bg-[#dda15e]",
  },
};

function FeatureStory({ f, n }: { f: Feature; n: number }) {
  const t = TONE[f.tone];
  return (
    <article id={f.id} className={`scroll-mt-20 ${t.bg}`} aria-labelledby={`${f.id}-title`}>
      {/* The world of the film, full bleed, its title laid over it */}
      <div className="relative h-[78svh] min-h-[480px] overflow-hidden md:h-[90svh]">
        <Image
          src={f.image.src}
          alt={f.image.alt}
          fill
          sizes="100vw"
          className="object-cover"
          style={f.image.position ? { objectPosition: f.image.position } : undefined}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-black/20" aria-hidden />
        <div className="absolute inset-x-0 bottom-0 px-6 pb-10 md:px-10 md:pb-16">
          <div className="mx-auto max-w-[1600px]">
            <p className="text-[12px] uppercase tracking-[0.14em] text-[#ebe4d9]/90">
              {String(n).padStart(2, "0")} · {f.location}
            </p>
            <h3
              id={`${f.id}-title`}
              className={`mt-4 text-[clamp(2.75rem,8vw,7.5rem)] leading-[0.95] tracking-[-0.015em] text-[#ebe4d9] ${garamond}`}
            >
              {f.title}
            </h3>
            {f.partner && <p className="mt-3 text-[15px] text-[#ebe4d9]/85 md:text-[17px]">With {f.partner}</p>}
          </div>
        </div>
      </div>

      <div className={`px-6 py-16 md:px-10 md:py-24 ${t.fg}`}>
        <div className="mx-auto grid max-w-[1600px] gap-12 md:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] md:gap-16">
          {/* The facts: focus, outcomes, where to go next */}
          <div className="md:order-1">
            <Fade>
              <p className={`text-[15px] leading-relaxed ${t.muted}`}>{f.focus.join(" / ")}</p>
            </Fade>

            <Fade className="mt-10" delay={0.1}>
              <p className={`text-[12px] uppercase tracking-[0.14em] ${t.muted}`}>{f.highlightsLabel}</p>
              {f.figures && (
                <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-7">
                  {f.figures.map((fig) => (
                    <div key={fig.label} className="flex flex-col-reverse">
                      <dt className={`mt-1.5 text-[14px] leading-snug ${t.muted}`}>{fig.label}</dt>
                      <dd className={`text-[clamp(2.25rem,3.6vw,3.25rem)] leading-none ${garamond}`}>
                        <NumberTicker value={fig.value} />
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
              {f.highlights && (
                <ul className={`mt-4 border-t ${t.rule}`}>
                  {f.highlights.map((h) => (
                    <li key={h} className={`border-b py-3 text-[16px] leading-snug ${t.rule}`}>
                      {h}
                    </li>
                  ))}
                </ul>
              )}
              {f.attribution && <p className={`mt-5 text-[13px] leading-relaxed ${t.muted}`}>{f.attribution}</p>}
            </Fade>

            {f.links.length > 0 && (
              <Fade className="mt-10 flex flex-wrap gap-3" delay={0.2}>
                {f.links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`tap-target group inline-flex items-center gap-3 rounded-full px-5 py-2.5 text-[12px] uppercase tracking-[0.14em] font-medium transition-colors duration-300 ${t.btn}`}
                  >
                    <LetterSwap label={l.label} />
                    <span aria-hidden>&#8599;</span>
                  </a>
                ))}
              </Fade>
            )}
          </div>

          {/* The story */}
          <div className="md:order-2">
            <Fade>
              <p className={`text-[clamp(1.75rem,3.2vw,2.75rem)] leading-[1.12] italic ${garamond}`}>{f.kicker}</p>
            </Fade>
            <div className="mt-8 max-w-[62ch] space-y-5">
              {f.body.map((para, k) => (
                <Fade key={k} as="p" className="text-[17px] leading-[1.7] md:text-[18px]" delay={0.05 * k}>
                  {para}
                </Fade>
              ))}
            </div>
            <div className="mt-12 grid grid-cols-2 gap-2 md:gap-3">
              {f.secondary.map((s, k) => (
                <Fade
                  key={s.src}
                  className={`relative overflow-hidden ${k === 0 ? "aspect-[4/5]" : "mt-12 aspect-[4/5] md:mt-24"}`}
                  delay={0.1 * k}
                >
                  <Image
                    src={s.src}
                    alt={s.alt}
                    fill
                    sizes="(max-width: 767px) 50vw, 30vw"
                    className="object-cover"
                    style={s.position ? { objectPosition: s.position } : undefined}
                  />
                </Fade>
              ))}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function ImpactV2Page() {
  return (
    <main className="bg-brand-bg">
      {/* 01 — Beyond the final frame. Our work continues. (The draft notice
          floats over it, so the opening still fills the screen.) */}
      <div className="relative -mt-20">
        <p className="absolute inset-x-0 top-20 z-10 bg-[#dda15e]/95 px-6 py-1.5 text-center text-[10px] uppercase tracking-[0.14em] text-[#283618] md:text-[11px]">
          Draft v2 · hidden
          <span className="hidden md:inline">
            {" "}
            from search and the menu · Light in the Lagoon unpublished until cleared with Common Pictures
          </span>
        </p>
        <Hero shots={heroSequence} />
      </div>

      {/* 02 — Our philosophy: the opening of a personal essay */}
      <section id="philosophy" className="scroll-mt-20 px-6 pb-24 pt-28 md:px-10 md:pb-36 md:pt-44" aria-labelledby="philosophy-heading">
        <div className="mx-auto grid max-w-[1600px] gap-12 md:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] md:gap-20">
          <div>
            <Fade>
              <p className={label}>Our philosophy</p>
              <h2 id="philosophy-heading" className={`mt-5 text-brand-green ${h2}`}>
                Why we make films.
              </h2>
            </Fade>
            <div className="mt-10 max-w-[60ch] space-y-6 text-[18px] leading-[1.75] text-brand-text md:text-[19px]">
              <Fade as="p">
                We&rsquo;ve spent the better part of two decades traveling the world, following our curiosity down
                unfamiliar roads, into people&rsquo;s homes and across landscapes undergoing profound change.
              </Fade>
              <Fade as="p">
                Along the way, we&rsquo;ve come to understand that some of the most consequential stories of our time
                are deeply personal.
              </Fade>
              <Fade as="p" className={`text-[clamp(1.4rem,2.2vw,1.85rem)] leading-[1.35] italic text-brand-green ${garamond}`}>
                The future of a forest is bound to the people who call it home. The health of an ocean is inseparable
                from the livelihoods it sustains. A changing climate can be understood through the eyes of a single
                child.
              </Fade>
              <Fade as="p">These are the stories that keep us in the field.</Fade>
              <Fade as="p">
                At Backroads Pictures, we believe the privilege of telling someone&rsquo;s story comes with a
                responsibility to see it through. That responsibility informs how we research, how we listen, how we
                make our films and what we do with them once the cameras stop rolling.
              </Fade>
            </div>
          </div>
          <Fade className="relative aspect-[3/4] overflow-hidden md:sticky md:top-28 md:mt-24 md:aspect-[2/3] md:self-start">
            <Image
              src={philosophyImage.src}
              alt={philosophyImage.alt}
              fill
              sizes="(max-width: 767px) 100vw, 34vw"
              className="object-cover"
              style={philosophyImage.position ? { objectPosition: philosophyImage.position } : undefined}
            />
          </Fade>
        </div>
      </section>

      {/* 03 — The signature statement */}
      <Signature lines={signature} />

      {/* 04 — Stories in motion */}
      <section aria-labelledby="work-heading">
        <div className="px-6 pb-16 pt-24 md:px-10 md:pb-24 md:pt-36">
          <div className="mx-auto grid max-w-[1600px] gap-6 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:items-end md:gap-16">
            <Fade>
              <p className={label}>Selected work</p>
              <h2 id="work-heading" className={`mt-5 text-brand-green ${h2}`}>
                Stories in motion.
              </h2>
            </Fade>
            <Fade as="p" className="max-w-md text-[18px] leading-relaxed text-brand-text md:pb-3" delay={0.15}>
              A collection of films and partnerships that have taken our work beyond the screen.
            </Fade>
          </div>
        </div>
        {features.map((f, k) => (
          <FeatureStory key={f.id} f={f} n={k + 1} />
        ))}
      </section>

      {/* 04, continued — every campaign, on the globe and in the archive */}
      <section className="px-6 pb-24 pt-24 md:px-10 md:pb-32 md:pt-36" aria-labelledby="archive-heading">
        <div className="mx-auto max-w-[1600px]">
          <div className="grid gap-6 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:items-end md:gap-16">
            <Fade>
              <p className={label}>The archive</p>
              <h2 id="archive-heading" className={`mt-5 text-brand-green ${h2}`}>
                Where the films have gone.
              </h2>
            </Fade>
            <Fade as="p" className="max-w-md text-[18px] leading-relaxed text-brand-text md:pb-3" delay={0.15}>
              Every film with a campaign behind it. Turn the globe and pick a place, or open a film below.
            </Fade>
          </div>
          <div className="mt-6 md:-mt-4">
            <ImpactGlobe places={archivePlaces} />
          </div>
          <div className="mt-10 md:mt-16">
            <ImpactIndex campaigns={archive} places={archivePlaces} />
          </div>
        </div>
      </section>

      {/* 05 — Our approach */}
      <section className="bg-brand-card px-6 py-24 md:px-10 md:py-36" aria-labelledby="approach-heading">
        <div className="mx-auto max-w-[1600px]">
          <div className="grid gap-6 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:gap-16">
            <Fade>
              <p className={label}>Our approach</p>
              <h2 id="approach-heading" className={`mt-5 text-brand-green ${h2}`}>
                A film is a starting point.
              </h2>
            </Fade>
            <div className="space-y-5 text-[18px] leading-relaxed text-brand-text md:pt-14">
              <Fade as="p">
                A great documentary can change the way we see the world. With the right partners, it can also
                influence what we choose to do about it.
              </Fade>
              <Fade as="p" delay={0.1}>
                We develop our impact strategies alongside our films, bringing together the people, organizations and
                audiences best positioned to advance the work.
              </Fade>
            </div>
          </div>
          <div className="mt-14 md:mt-20">
            <Approach steps={approach} />
          </div>
        </div>
      </section>

      {/* 06 — Areas of focus */}
      <section className="px-6 py-24 md:px-10 md:py-36" aria-labelledby="focus-heading">
        <div className="mx-auto max-w-[1600px]">
          <div className="grid gap-6 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:items-end md:gap-16">
            <Fade>
              <p className={label}>Areas of focus</p>
              <h2 id="focus-heading" className={`mt-5 text-brand-green ${h2}`}>
                Where our curiosity takes us.
              </h2>
            </Fade>
            <Fade as="p" className="max-w-md text-[18px] leading-relaxed text-brand-text md:pb-3" delay={0.15}>
              Our work explores the relationships between people, culture and the natural systems that sustain us.
            </Fade>
          </div>
          <div className="mt-12 md:mt-16">
            <FocusTiles areas={focusAreas} />
          </div>
        </div>
      </section>

      {/* 07 — Partnerships: what we bring, side by side with how we work */}
      <section className="border-t border-brand-green/15 px-6 py-24 md:px-10 md:py-36" aria-labelledby="partners-heading">
        <div className="mx-auto grid max-w-[1600px] gap-14 md:grid-cols-2 md:gap-20">
          <div>
            <Fade>
              <p className={label}>Partnerships</p>
              <h2 id="partners-heading" className={`mt-5 text-brand-green ${h2}`}>
                Working together.
              </h2>
            </Fade>
            <div className="mt-10 max-w-[56ch] space-y-5 text-[18px] leading-relaxed text-brand-text">
              <Fade as="p">
                Some of our most rewarding collaborations have begun with a shared concern for a place, a community or
                an idea worth pursuing.
              </Fade>
              <Fade as="p">
                We partner with foundations, nonprofits, research institutions, philanthropists and brands to develop
                original films and long-term storytelling initiatives.
              </Fade>
              <Fade as="p">
                Together, we identify the audiences that matter, the stories that will resonate and the opportunities
                to turn public interest into meaningful participation.
              </Fade>
              <Fade as="p">
                Our team brings creative development, research, global production, distribution and audience strategy
                to the same table.
              </Fade>
            </div>
          </div>
          <div className="md:pt-16">
            <Fade>
              <p className={`text-[clamp(1.5rem,2.4vw,2rem)] text-brand-green ${garamond}`}>What we do.</p>
            </Fade>
            <div className="mt-6 border-t border-brand-green/15">
              {capabilities.map((c) => (
                <details key={c.title} className="group border-b border-brand-green/15">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-[19px] text-brand-green marker:hidden [&::-webkit-details-marker]:hidden">
                    {c.title}
                    <span
                      aria-hidden
                      className="text-[22px] leading-none text-brand-text-muted transition-transform duration-500 group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <ul className="pb-6 text-[16px] leading-relaxed text-brand-text">
                    {c.items.map((it) => (
                      <li key={it} className="py-1">
                        {it}
                      </li>
                    ))}
                  </ul>
                </details>
              ))}
            </div>
            <Fade className="mt-10">
              <Link
                href="/capabilities"
                className="tap-target group inline-flex items-center gap-3 text-[12px] uppercase tracking-[0.14em] font-medium text-brand-green"
              >
                <UnderlineCenter>Explore our capabilities</UnderlineCenter>
                <span aria-hidden>&#8599;</span>
              </Link>
            </Fade>
          </div>
        </div>
      </section>

      {/* 07, continued — giving back, from the first Impact page */}
      <section className="bg-brand-green px-6 py-20 text-brand-cream md:px-10 md:py-28" aria-labelledby="give-heading">
        <div className="mx-auto max-w-[1600px]">
          <div className="grid gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-10">
            <Fade>
              <p className="text-[12px] uppercase tracking-[0.14em] text-brand-cream/60">Giving back</p>
              <h2 id="give-heading" className={`mt-5 ${h2}`}>
                We give where we film.
              </h2>
            </Fade>
            <div className="md:pt-12">
              <Fade as="p" className={`text-[clamp(1.35rem,2.2vw,1.9rem)] leading-[1.3] italic ${garamond}`}>
                For years we gave through 1% for the Planet. Now we give straight to the people we&rsquo;ve stood
                beside: the guardians, divers, scientists and communities in our films.
              </Fade>
              <Fade as="p" className="mt-6 max-w-2xl text-[17px] leading-relaxed text-brand-cream/80" delay={0.1}>
                A share of every production goes to an organization we&rsquo;ve filmed with and seen at work. We
                measure what our own shoots cost the planet, cut what we can, and report what we give, once a year, in
                plain numbers.
              </Fade>
            </div>
          </div>
          <ul className="mt-14 grid gap-4 md:mt-20 md:grid-cols-3 md:gap-6">
            {commitments.map((c) => (
              <li key={c.label} className="flex flex-col rounded-sm bg-brand-cream/[0.06] p-6 md:p-8">
                <p className={`text-[clamp(1.6rem,2.4vw,2.1rem)] leading-none ${c.value ? "" : "text-brand-cream/45"} ${garamond}`}>
                  {c.value ?? "In progress"}
                </p>
                <p className="mt-4 text-[15px] font-medium">{c.label}</p>
                <p className="mt-3 text-[15px] leading-relaxed text-brand-cream/70">{c.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 08 — In good company */}
      <section className="px-6 py-24 md:px-10 md:py-36" aria-labelledby="company-heading">
        <div className="mx-auto max-w-[1600px]">
          <div className="grid gap-6 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:items-end md:gap-16">
            <Fade>
              <p className={label}>Our partners</p>
              <h2 id="company-heading" className={`mt-5 text-brand-green ${h2}`}>
                In good company.
              </h2>
            </Fade>
            <Fade as="p" className="max-w-md text-[18px] leading-relaxed text-brand-text md:pb-3" delay={0.15}>
              We&rsquo;re proud to have worked alongside organizations dedicated to understanding, protecting and
              improving the world we share.
            </Fade>
          </div>
          <ul className="mt-16 grid grid-cols-2 items-center gap-x-10 gap-y-14 sm:grid-cols-3 md:mt-24 md:grid-cols-4 md:gap-x-16 md:gap-y-20">
            {partnerLogos.map((l) => (
              <li key={l.name} className="flex h-14 items-center justify-center md:h-16">
                <Image
                  src={l.src}
                  alt={l.name}
                  width={l.w}
                  height={l.h}
                  className={`w-auto max-w-[150px] object-contain opacity-70 grayscale brightness-0 transition-opacity duration-500 hover:opacity-100 dark:invert md:max-w-[180px] ${l.size}`}
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 09 — We go where the story takes us. We stay for what comes next. */}
      <section className="relative h-svh min-h-[620px] overflow-hidden supports-[height:100lvh]:h-lvh" aria-labelledby="closing-heading">
        <Image src={closingImage.src} alt={closingImage.alt} fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/25" aria-hidden />
        <div className="absolute inset-0 flex items-end px-6 pb-16 md:px-10 md:pb-24">
          <div className="mx-auto w-full max-w-[1600px] text-[#ebe4d9]">
            <Fade>
              <h2 id="closing-heading" className={`text-[clamp(2.4rem,5.6vw,6rem)] leading-[0.98] tracking-[-0.015em] ${garamond}`}>
                We go where the story takes us.
                <br />
                We stay for what comes next.
              </h2>
            </Fade>
            <div className="mt-10 grid gap-8 md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] md:items-end">
              <Fade as="p" className="max-w-[54ch] text-[17px] leading-relaxed text-[#ebe4d9]/85 md:text-[18px]" delay={0.2}>
                Whether you&rsquo;re protecting a landscape, advancing a scientific breakthrough, supporting a community
                or rethinking an industry, we&rsquo;d love to hear about the work you&rsquo;re doing. Let&rsquo;s
                explore what a film could accomplish together.
              </Fade>
              <Fade className="md:justify-self-end" delay={0.35}>
                <Link
                  href="/work-with-us#start"
                  className="tap-target group inline-flex items-center gap-3 rounded-full bg-[#ebe4d9] px-6 py-3 text-[12px] uppercase tracking-[0.14em] font-medium text-[#283618] transition-colors duration-300 hover:bg-[#dda15e]"
                >
                  <LetterSwap label="Start a conversation" />
                  <span aria-hidden>&#8599;</span>
                </Link>
              </Fade>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
