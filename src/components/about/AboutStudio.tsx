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
                Backroads was born in Alaska, on National Geographic expeditions
                through fishing villages and retreating glaciers. For more than a
                decade since, we&apos;ve followed the road to the far corners of the
                globe to bring unheard voices to the world.
              </p>
              <p className="text-base md:text-lg text-brand-text-muted leading-relaxed font-[family-name:var(--font-garamond)]">
                We partner with nonprofits, foundations and brands on films that move
                people to act. Our work has screened from Tribeca to festivals around
                the world, and our feature <em>Searching for Amani</em> earned a 2026
                News &amp; Documentary Emmy nomination.
              </p>
            </div>
            <div>
              <h2 className="text-[11px] uppercase tracking-[0.3em] text-brand-text-muted mb-8 font-[family-name:var(--font-anzeigen)]">
                Our Approach
              </h2>
              <p className="text-lg md:text-xl text-brand-text leading-relaxed mb-6 font-[family-name:var(--font-garamond)]">
                Every project begins with time on the ground. We get to know the
                people and places we film, and we earn their trust before the camera
                ever rolls.
              </p>
              <p className="text-base md:text-lg text-brand-text-muted leading-relaxed font-[family-name:var(--font-garamond)]">
                That trust shows on screen: cinematic stories that cross cultures and
                borders, and move people to see the world differently.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
