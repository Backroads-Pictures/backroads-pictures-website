import Image from "next/image";
import { CtaLink, Eyebrow } from "@/components/work-with-us/parts";

/*
 * 06 — Our philosophy, the emotional centre of the About page. The two
 * opening sentences carry the weight (about a third larger and heavier than
 * what follows) and the rest is left room to breathe. Deliberately still: no
 * scroll effects here. The behind-the-scenes photo from Kenya sits beside it.
 */
export default function Philosophy() {
  return (
    <section className="bg-brand-bg px-6 md:px-10 py-24 lg:py-36" aria-labelledby="philosophy-heading">
      <div className="mx-auto max-w-[1600px]">
        <Eyebrow>
          <span id="philosophy-heading">Our philosophy</span>
        </Eyebrow>
        <div className="mt-8 grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="max-w-[30ch] text-[clamp(1.9rem,2.9vw,2.75rem)] font-medium leading-[1.18] tracking-[-0.02em] text-brand-green">
              We make films because we&rsquo;re curious about the world. We stay involved because we&rsquo;ve come
              to care deeply about the people we&rsquo;ve met along the way.
            </p>
            <div className="mt-12 max-w-[40ch] space-y-7 text-[clamp(1.3rem,2vw,1.95rem)] font-light leading-[1.45] text-brand-text">
              <p>
                We&rsquo;ve been welcomed into homes, onto fishing boats, into laboratories, backstage at concerts
                and around countless kitchen tables.
              </p>
              <p>Each invitation comes with a degree of trust. We take that seriously.</p>
              <p>
                We believe the time we spend listening is as important as the time we spend filming. And that one
                of the greatest privileges of our profession is the opportunity to sit shoulder to shoulder with
                the people in our films, knowing we&rsquo;ve honored their stories.
              </p>
            </div>
            <p className="mt-14 text-[clamp(1.6rem,2.4vw,2.25rem)] leading-[1.02] uppercase text-brand-green font-[family-name:var(--font-anzeigen)]">
              Beyond the final frame.
              <br />
              Our work continues.
            </p>
            <div className="mt-7">
              <CtaLink href="/impact">Explore our impact</CtaLink>
            </div>
          </div>

          {/* On location in Kenya */}
          <figure className="lg:col-span-5 lg:pt-3">
            <div className="relative aspect-[4/5] overflow-hidden bg-brand-card lg:sticky lg:top-28">
              <Image
                src="/images/bts-hd/bts-17.jpg"
                alt="A Backroads filmmaker shows camera footage to a group of schoolchildren in Kenya"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
