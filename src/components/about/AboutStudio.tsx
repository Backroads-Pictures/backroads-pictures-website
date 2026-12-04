export default function AboutStudio() {
  return (
    <section className="bg-brand-bg">
      <div className="px-6 md:px-10 py-24 lg:py-32">
        <div className="mx-auto max-w-[1600px] grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          <div>
            <h2 className="text-[11px] uppercase tracking-[0.3em] text-brand-text-muted mb-6 font-[family-name:var(--font-anzeigen)]">
              Our Story
            </h2>
            <p className="text-4xl md:text-5xl lg:text-6xl leading-[1.05] tracking-tight text-brand-green font-[family-name:var(--font-garamond)] font-bold">
              Born in Alaska.
            </p>
          </div>
          <div className="self-end max-w-xl">
            <p className="text-lg md:text-xl text-brand-text leading-relaxed mb-6 font-[family-name:var(--font-garamond)]">
              Backroads began on National Geographic expeditions through Alaska&apos;s
              fishing villages and retreating glaciers. Seeing a changing planet up
              close gave us our purpose. For more than a decade since, we&apos;ve
              followed the road to the far corners of the globe to bring unheard
              voices to the world.
            </p>
            <p className="text-base md:text-lg text-brand-text-muted leading-relaxed font-[family-name:var(--font-garamond)]">
              We partner with nonprofits, foundations and brands on films that move
              people to act. Our work has screened from Tribeca to festivals around the
              world, and our feature <em>Searching for Amani</em> earned a 2026 News
              &amp; Documentary Emmy nomination.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
