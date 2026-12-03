export default function AboutStudio() {
  return (
    <section className="bg-brand-bg">
      <div className="px-6 md:px-10 py-24 lg:py-32">
        <div className="mx-auto max-w-[1600px]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 max-w-5xl mx-auto">
            <div>
              <h2 className="text-[11px] uppercase tracking-[0.3em] text-brand-text-muted mb-8 font-[family-name:var(--font-anzeigen)]">
                Our Story
              </h2>
              <p className="text-lg md:text-xl text-brand-text leading-relaxed mb-6 font-[family-name:var(--font-garamond)]">
                Founded with the belief that storytelling can change the world,
                Backroads Pictures has spent over a decade traveling to the furthest
                corners of the globe to amplify voices that need to be heard.
              </p>
              <p className="text-base md:text-lg text-brand-text-muted leading-relaxed font-[family-name:var(--font-garamond)]">
                We partner with nonprofits, foundations, and forward-thinking brands
                to create films that don&apos;t just inform&mdash;they inspire
                action. Our work has screened at festivals worldwide and driven real
                impact in the communities we serve.
              </p>
            </div>
            <div>
              <h2 className="text-[11px] uppercase tracking-[0.3em] text-brand-text-muted mb-8 font-[family-name:var(--font-anzeigen)]">
                Our Approach
              </h2>
              <p className="text-lg md:text-xl text-brand-text leading-relaxed mb-6 font-[family-name:var(--font-garamond)]">
                Every project begins with deep immersion. We embed ourselves in the
                communities and environments we film, building trust and
                understanding before the camera ever rolls.
              </p>
              <p className="text-base md:text-lg text-brand-text-muted leading-relaxed font-[family-name:var(--font-garamond)]">
                The result is authentic, cinematic storytelling that resonates across
                cultures and borders&mdash;work that moves people to see the world
                differently and act on what they feel.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
