import { CtaLink, Eyebrow, Heading, Lede, Reveal } from "@/components/work-with-us/parts";
import { labelClass } from "@/components/work-with-us/styles";

/* Selected recognition, newest first. Every row links to an outside source. */
const SONY = "https://sony-cinematography.com/articles/the-sony-fx6-and-fx9-bring-heroic-imagery-to-the-documentary-searching-for-amani/";
const recognitions = [
  {
    year: 2026,
    title: "Emmy nomination",
    film: "Searching for Amani",
    body: "Outstanding Social Issue Documentary",
    outlet: "Variety",
    href: "https://variety.com/2026/tv/news/news-documentary-emmy-awards-2026-nominations-list-1236709986/",
  },
  {
    year: 2025,
    title: "Webby Award winner",
    film: "The Passport Sessions",
    body: "Spotify × Delta Air Lines",
    outlet: "The Webby Awards",
    href: "https://winners.webbyawards.com/2025/social/social-content-series/arts-culture-lifestyle/334798/the-passport-sessions--a-video-series-with-delta-and-spotify",
  },
  {
    year: 2024,
    title: "Tribeca Festival",
    film: "Searching for Amani",
    body: "Albert Maysles Award for Best New Documentary Director",
    outlet: "Sony Cinematography",
    href: SONY,
  },
  {
    year: 2024,
    title: "Raindance Film Festival",
    film: "Searching for Amani",
    body: "Best Documentary Feature",
    outlet: "Sony Cinematography",
    href: SONY,
  },
];

export default function Recognitions() {
  return (
    <section className="bg-brand-bg px-6 md:px-10 sec-y">
      <div className="mx-auto max-w-[1600px]">
        <Reveal>
          <Eyebrow>Selected recognition</Eyebrow>
          <Heading size="md">Work that travels.</Heading>
          <Lede className="mt-6 max-w-2xl">
            Our films have premiered at international festivals, reached audiences through broadcast and streaming
            platforms and earned recognition across documentary cinema and branded entertainment.
          </Lede>
        </Reveal>

        <Reveal className="stack-t">
          <ol className="border-t border-brand-green/15">
            {recognitions.map((r) => (
              <li key={r.title} className="border-b border-brand-green/15">
                <a
                  href={r.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid grid-cols-[4rem_1fr] md:grid-cols-[9rem_minmax(0,1fr)_auto] gap-x-6 md:gap-x-10 gap-y-2 py-6 md:py-7 items-baseline"
                >
                  <time dateTime={String(r.year)} className={labelClass}>
                    {r.year}
                  </time>
                  <div>
                    <p className="text-[17px] md:text-[19px] leading-snug text-brand-green transition-colors duration-300 group-hover:text-[#606c38]">
                      {r.title} <span aria-hidden>·</span> <em>{r.film}</em>
                    </p>
                    <p className="mt-1 text-[15px] leading-relaxed font-light text-brand-text-muted max-w-2xl">{r.body}</p>
                  </div>
                  <span className={`${labelClass} col-start-2 md:col-start-auto md:text-right whitespace-nowrap transition-colors duration-300 group-hover:text-brand-green`}>
                    {r.outlet} <span aria-hidden>&#8599;</span>
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </Reveal>

        <Reveal className="stack-t flex md:justify-end">
          <CtaLink href="/about#recognition">View all recognition</CtaLink>
        </Reveal>
      </div>
    </section>
  );
}
