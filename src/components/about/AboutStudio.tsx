import { Eyebrow, Heading, Lede, Reveal } from "@/components/work-with-us/parts";

export default function AboutStudio() {
  return (
    <section className="bg-brand-bg px-6 md:px-10 py-24 lg:py-32">
      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-10 md:grid-cols-12 md:gap-12">
        <Reveal className="md:col-span-6">
          <Eyebrow>Our story</Eyebrow>
          <Heading>Born in Alaska</Heading>
        </Reveal>
        <Reveal delay={0.1} className="md:col-span-5 md:col-start-8 self-end space-y-5">
          <Lede>
            Backroads began on National Geographic expeditions through Alaska&apos;s fishing villages and
            retreating glaciers. Seeing a changing planet up close gave us our purpose.
          </Lede>
          <p className="text-[16px] md:text-[17px] leading-[1.7] font-light text-brand-text-muted">
            For more than a decade since, we&apos;ve followed the road to the far corners of the globe to
            bring unheard voices to the world. Our work has screened from Tribeca to festivals around the
            world, and our feature <em>Searching for Amani</em> earned a 2026 News &amp; Documentary Emmy
            nomination.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
