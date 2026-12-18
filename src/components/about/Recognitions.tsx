import { Eyebrow, Heading, Reveal } from "@/components/work-with-us/parts";
import { labelClass } from "@/components/work-with-us/styles";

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
    <section className="bg-brand-bg px-6 md:px-10 pt-24 pb-12 lg:pt-32 lg:pb-16">
      <div className="mx-auto max-w-[1600px]">
        <Reveal>
          <Eyebrow>Press &amp; awards</Eyebrow>
          <Heading size="md">In the news</Heading>
        </Reveal>

        <Reveal className="mt-12 md:mt-16">
          <ol className="border-t border-brand-green/15">
            {recognitions.map((r) => (
              <li key={r.href} className="border-b border-brand-green/15">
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
                      {r.title}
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
      </div>
    </section>
  );
}
