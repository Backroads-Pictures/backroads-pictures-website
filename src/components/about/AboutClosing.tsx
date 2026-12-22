import { CtaLink, Heading, Reveal } from "@/components/work-with-us/parts";
import Elsewhere from "./Elsewhere";

export default function AboutClosing() {
  return (
    <section className="bg-brand-bg px-6 md:px-10 sec-b">
      <div className="mx-auto max-w-[1600px] border-t border-brand-green/15 sec-t">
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
          <Elsewhere className="stack-t border-t border-brand-green/15 stack-pt" />
        </Reveal>
      </div>
    </section>
  );
}
