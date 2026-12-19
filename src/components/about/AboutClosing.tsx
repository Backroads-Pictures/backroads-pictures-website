import { CtaLink, Heading, Reveal } from "@/components/work-with-us/parts";
import Elsewhere from "./Elsewhere";

export default function AboutClosing() {
  return (
    <section className="bg-brand-bg px-6 md:px-10 pt-8 pb-24 lg:pb-32">
      <div className="mx-auto max-w-[1600px] border-t border-brand-green/15 pt-14 md:pt-20">
        <Reveal className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-8">
            <Heading>
              Let&rsquo;s see where
              <br />
              this takes us.
            </Heading>
          </div>
          <div className="md:col-span-4 md:col-start-9 flex flex-col items-start justify-end gap-5">
            <CtaLink href="/work-with-us#start">Start a conversation</CtaLink>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <Elsewhere className="mt-14 border-t border-brand-green/15 pt-10 md:mt-20" />
        </Reveal>
      </div>
    </section>
  );
}
