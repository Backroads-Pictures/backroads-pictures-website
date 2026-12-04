import { Reveal } from "@/components/work-with-us/parts";

/* Press and recognition, newest first. Every row links to an outside source;
   keep descriptions to what that source actually says. */
const recognitions = [
  {
    year: 2026,
    title: "Emmy Nomination — Searching for Amani",
    body: "Nominated for Outstanding Social Issue Documentary at the 2026 News & Documentary Emmy Awards.",
    outlet: "Variety",
    href: "https://variety.com/2026/tv/news/news-documentary-emmy-awards-2026-nominations-list-1236709986/",
  },
  {
    year: 2025,
    title: "Webby Award Winner — The Passport Sessions",
    body: "Our series with Spotify and Delta wins the Webby for Social Content Series: Arts, Culture & Lifestyle.",
    outlet: "The Webby Awards",
    href: "https://winners.webbyawards.com/2025/social/social-content-series/arts-culture-lifestyle/334798/the-passport-sessions--a-video-series-with-delta-and-spotify",
  },
  {
    year: 2024,
    title: "Tribeca Film Festival Winner — Searching for Amani",
    body: "Best New Documentary Director at Tribeca and Best Documentary at Raindance.",
    outlet: "Sony Cinematography",
    href: "https://sony-cinematography.com/articles/the-sony-fx6-and-fx9-bring-heroic-imagery-to-the-documentary-searching-for-amani/",
  },
  {
    year: 2023,
    title: "Patagonia Marine Protected Areas Campaign",
    body: "Films for Patagonia's campaign to protect more of the ocean through Marine Protected Areas.",
    outlet: "Patagonia",
    href: "https://www.patagonia.com/marine-protected-areas.html",
  },
  {
    year: 2020,
    title: "Biden Campaign's First Climate Ad",
    body: "The first climate-focused ad of Joe Biden's general election campaign, told through American farmers on the frontlines of climate change.",
    outlet: "Grist",
    href: "https://grist.org/politics/joe-bidens-new-climate-ad-addresses-the-plight-of-american-farmers/",
  },
];

export default function Recognitions() {
  return (
    <section data-header-dark className="bg-brand-green text-brand-cream px-6 md:px-10 py-24 lg:py-32">
      <div className="mx-auto max-w-[1600px]">
        <h2 className="text-[11px] uppercase tracking-[0.3em] text-brand-cream/60 mb-14 md:mb-20 font-[family-name:var(--font-anzeigen)]">
          Recognitions
        </h2>

        <Reveal>
        <ol className="border-t border-brand-cream/20">
          {recognitions.map((r) => (
            <li key={r.href} className="border-b border-brand-cream/20">
              <div>
                <a
                  href={r.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid grid-cols-[4.5rem_1fr] md:grid-cols-[8rem_1fr_minmax(0,0.9fr)] gap-x-6 md:gap-x-10 gap-y-3 py-8 md:py-10 items-baseline"
                >
                  <time
                    dateTime={String(r.year)}
                    className="text-sm md:text-base text-brand-cream/70 font-[family-name:var(--font-mono)]"
                  >
                    {r.year}
                  </time>
                  <h3 className="text-2xl md:text-3xl lg:text-4xl leading-tight font-bold font-[family-name:var(--font-garamond)] transition-colors duration-300 group-hover:text-brand-sand">
                    {r.title}
                  </h3>
                  <div className="col-start-2 md:col-start-3">
                    <p className="text-base md:text-lg text-brand-cream/75 leading-relaxed font-[family-name:var(--font-garamond)]">
                      {r.body}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-brand-cream border-b border-brand-cream/30 pb-1 group-hover:border-brand-cream transition-colors duration-300 font-[family-name:var(--font-anzeigen)]">
                      {r.outlet}
                      <span aria-hidden>&#8599;</span>
                    </span>
                  </div>
                </a>
              </div>
            </li>
          ))}
        </ol>
        </Reveal>
      </div>
    </section>
  );
}
