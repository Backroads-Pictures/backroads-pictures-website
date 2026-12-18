import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { pageMetadata } from "@/lib/seo";
import { getAllCaseStudies } from "@/lib/caseStudies";
import NumberTicker from "@/components/fancy/NumberTicker";
import UnderlineCenter from "@/components/fancy/UnderlineCenter";

/*
 * /case-studies — every case study, one row each: picture, partner, title,
 * the one-line summary and the headline numbers.
 */

export const metadata = pageMetadata({
  title: "Case Studies",
  description:
    "How we've worked with Patagonia, Spotify & Delta, Rivers Are Life, Conservation International and Verra: what each partner asked for, how we made it, and what the films went on to do.",
  path: "/case-studies",
});

const label = "text-[12px] uppercase tracking-[0.14em] text-brand-text-muted";

export default function CaseStudiesPage() {
  const studies = getAllCaseStudies();

  return (
    <main className="min-h-svh bg-brand-bg px-6 md:px-10 pt-10 md:pt-14 pb-20">
      <div className="mx-auto max-w-[1600px]">
        <header className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h1 className="text-[clamp(3rem,8vw,7rem)] font-bold uppercase leading-[0.95] tracking-tight text-brand-green font-[family-name:var(--font-anzeigen)]">
            Case studies
          </h1>
          <p className="max-w-sm text-base md:text-lg leading-relaxed italic text-brand-text-muted font-[family-name:var(--font-garamond)] md:pb-2 md:text-right">
            From the seas around Mara Island to the source of the Amazon: what our partners asked for, how we made it, and
            what the films went on to do.
          </p>
        </header>

        <ol className="mt-10 md:mt-14 border-t border-brand-green/15">
          {studies.map((cs, i) => {
            // The headline numbers; the case-study page has the rest
            const shown = cs.metrics.filter((m) => m.feature);
            const films = shown.find((m) => m.label === "Films");
            const others = shown.filter((m) => m.label !== "Films");
            return (
              <li key={cs.slug} className="border-b border-brand-green/15">
                <Link
                  href={`/case-studies/${cs.slug}`}
                  className="group grid grid-cols-1 gap-5 py-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-10 md:py-10"
                >
                  <div className="relative aspect-video overflow-hidden bg-brand-card">
                    <Image
                      src={cs.imageSrc}
                      alt={cs.imageAlt}
                      fill
                      priority={i < 2}
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      sizes="(max-width: 768px) 100vw, 42vw"
                    />
                  </div>

                  <div className="flex flex-col">
                    <p className={label}>{String(i + 1).padStart(2, "0")}</p>
                    {cs.logos && cs.logos.length > 0 ? (
                      <h2 className="mt-4 flex items-center gap-x-4 md:gap-x-6">
                        <span className="sr-only">{cs.partner}</span>
                        {cs.logos.map((logo, j) => (
                          <span key={logo.src} className="flex shrink-0 items-center gap-x-4 md:gap-x-6" aria-hidden="true">
                            {j > 0 && <span className="text-xl md:text-2xl font-light text-brand-green/40">×</span>}
                            <Image
                              src={logo.src}
                              alt=""
                              width={logo.width}
                              height={logo.height}
                              className="dark-art w-auto h-[calc(var(--logo-h)*0.5)] md:h-[calc(var(--logo-h)*0.7)]"
                              style={{ "--logo-h": `${logo.displayHeight}px` } as CSSProperties}
                            />
                          </span>
                        ))}
                      </h2>
                    ) : (
                      <h2 className="mt-4 text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[0.95] tracking-[-0.035em] text-brand-green">
                        {cs.partner}
                      </h2>
                    )}
                    {cs.title !== cs.partner && <p className="mt-3 text-[16px] text-brand-green">{cs.title}</p>}
                    <p className="mt-3 max-w-2xl text-[16px] md:text-[17px] leading-relaxed text-brand-text">{cs.summary}</p>

                    <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-4">
                      {[...others, ...(films ? [films] : [])].map((m) => (
                        <div key={m.label} className="flex flex-col-reverse">
                          <dt className="mt-1.5 text-[13px] text-brand-text-muted">{m.label}</dt>
                          <dd className="text-3xl font-semibold leading-none tracking-[-0.035em] text-brand-green">
                            <NumberTicker value={m.value} />
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <span className="mt-6 md:mt-auto md:pt-6 inline-flex items-center gap-3 text-[12px] uppercase tracking-[0.14em] font-medium text-brand-green group-hover:text-[#606c38] transition-colors duration-300">
                      <UnderlineCenter>Read the case study</UnderlineCenter>
                      <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                        &rarr;
                      </span>
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ol>
      </div>
    </main>
  );
}
