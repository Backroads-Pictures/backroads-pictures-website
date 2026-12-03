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
                Long-form storytelling that illuminates underrepresented
                communities and the environments they call home. From the
                Himalayas to the Amazon, we go where the story takes us.
              </p>
            </div>
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-brand-green mb-4 font-[family-name:var(--font-anzeigen)] uppercase tracking-wide">
                Brand Films
              </h3>
              <p className="text-base md:text-lg text-brand-text-muted leading-relaxed font-[family-name:var(--font-garamond)]">
                Strategic branded content that aligns purpose-driven narratives
                with the brands brave enough to tell them. Cinematic quality,
                authentic voice, global reach.
              </p>
            </div>
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-brand-green mb-4 font-[family-name:var(--font-anzeigen)] uppercase tracking-wide">
                Impact
              </h3>
              <p className="text-base md:text-lg text-brand-text-muted leading-relaxed font-[family-name:var(--font-garamond)]">
                Purpose-driven campaigns and impact initiatives that leverage the
                power of story to drive meaningful change in communities around
                the world.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
