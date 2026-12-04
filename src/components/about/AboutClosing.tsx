import Link from "next/link";

export default function AboutClosing() {
  return (
    <section className="bg-brand-bg px-6 md:px-10 py-24 lg:py-32 border-t border-brand-green/10">
      <div className="mx-auto max-w-[1600px] text-center">
        <p className="mx-auto max-w-4xl text-[clamp(2.25rem,5.5vw,4.75rem)] leading-[1.05] tracking-tight text-brand-green font-[family-name:var(--font-garamond)] font-bold">
          We believe storytelling has the power to change the world.
        </p>
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10">
          <Link
            href="/work-with-us"
            className="inline-flex items-center gap-2 rounded-full bg-brand-green px-8 py-3 text-sm font-semibold uppercase tracking-[0.15em] text-brand-bg transition-all duration-300 hover:bg-brand-green-light hover:scale-105 font-[family-name:var(--font-anzeigen)]"
          >
            Work with us <span aria-hidden>&rarr;</span>
          </Link>
          <a
            href="mailto:info@backroadspictures.com"
            className="text-lg md:text-xl text-brand-green underline underline-offset-8 decoration-brand-green/30 hover:decoration-brand-green transition-colors duration-300 font-[family-name:var(--font-garamond)]"
          >
            info@backroadspictures.com
          </a>
        </div>
      </div>
    </section>
  );
}
