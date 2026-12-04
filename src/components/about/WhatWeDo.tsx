export default function WhatWeDo() {
  return (
    <section className="bg-brand-bg">
      <div className="px-6 md:px-10 py-24 lg:py-32">
        <div className="mx-auto max-w-[1600px]">
          <h2 className="text-[11px] uppercase tracking-[0.3em] text-brand-text-muted mb-14 text-center font-[family-name:var(--font-anzeigen)]">
            What We Do
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 max-w-5xl mx-auto text-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-brand-green mb-4 font-[family-name:var(--font-anzeigen)] uppercase tracking-wide">
                Documentaries
              </h3>
              <p className="text-base md:text-lg text-brand-text-muted leading-relaxed font-[family-name:var(--font-garamond)]">
                Character-driven films about people the world rarely hears
                from and the places they call home. From the Himalayas to the
                Amazon, we go where the story leads.
              </p>
            </div>
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-brand-green mb-4 font-[family-name:var(--font-anzeigen)] uppercase tracking-wide">
                Brand Films
              </h3>
              <p className="text-base md:text-lg text-brand-text-muted leading-relaxed font-[family-name:var(--font-garamond)]">
                Branded documentaries for brands brave enough to tell real
                stories. Cinematic in craft, honest in voice, global in reach.
              </p>
            </div>
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-brand-green mb-4 font-[family-name:var(--font-anzeigen)] uppercase tracking-wide">
                Impact
              </h3>
              <p className="text-base md:text-lg text-brand-text-muted leading-relaxed font-[family-name:var(--font-garamond)]">
                Campaigns that carry a film off the screen and into the world,
                built with the nonprofits, foundations and communities at its
                heart.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
