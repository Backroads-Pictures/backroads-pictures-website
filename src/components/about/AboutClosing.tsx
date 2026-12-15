import { CtaLink, Heading, Reveal } from "@/components/work-with-us/parts";

export default function AboutClosing() {
  return (
    <section className="bg-brand-bg px-6 md:px-10 pt-8 pb-24 lg:pb-32">
      <div className="mx-auto max-w-[1600px] border-t border-brand-green/15 pt-14 md:pt-20">
        <Reveal className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-8">
            <Heading>We believe storytelling has the power to change the world</Heading>
          </div>
          <div className="md:col-span-4 md:col-start-9 flex flex-col items-start justify-end gap-5">
            <a
              href="mailto:info@backroadspictures.com"
              className="tap-target text-lg md:text-[20px] font-light text-brand-green underline decoration-brand-green/30 decoration-1 underline-offset-[6px] transition-colors duration-300 hover:decoration-brand-green"
            >
              info@backroadspictures.com
            </a>
            <CtaLink href="/work-with-us">Work with us</CtaLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
