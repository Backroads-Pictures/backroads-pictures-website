import Image from "next/image";
import { getFounders, getTeamMembers } from "@/lib/team";
import { Eyebrow, Heading, Reveal } from "@/components/work-with-us/parts";
import TeamGrid from "./TeamGrid";

/*
 * 08 — Our team: the company we keep. The core team's portraits, then the
 * wider community, then (kept visually apart from the team) the independent
 * directors we work with most: "Friends in the field".
 *
 * Before this goes live: confirm with each collaborator that they're happy
 * to be featured (Nicole first).
 */

const body = "text-[16px] md:text-[18px] leading-[1.7] font-light text-brand-text";

export default function AboutTeam() {
  const members = [...getFounders(), ...getTeamMembers()];
  return (
    <>
      <section id="team" className="scroll-mt-20 bg-brand-bg px-6 md:px-10 pt-24 pb-20 lg:pt-32 lg:pb-24" aria-labelledby="team-heading">
        <div className="mx-auto max-w-[1600px]">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-16">
            <Reveal className="md:col-span-5">
              <Eyebrow>Our team</Eyebrow>
              <Heading size="md">
                <span id="team-heading">The company we keep.</span>
              </Heading>
            </Reveal>
            <Reveal className="md:col-span-6 md:col-start-7 space-y-6" delay={0.1}>
              <p className="text-[19px] md:text-[22px] leading-[1.55] text-brand-green">
                Filmmakers, photographers, writers, musicians, surfers, skiers, divers and the occasional obsessive
                researcher.
              </p>
              <p className={body}>
                We come from different corners of the world, brought together by a shared fascination with people, a
                love of adventure and a willingness to go to considerable lengths for a good story.
              </p>
              <p className={body}>These are the people behind Backroads Pictures.</p>
            </Reveal>
          </div>

          <div className="mt-16 md:mt-20">
            <TeamGrid members={members} variant="row" />
          </div>

          <Reveal className="mt-16 grid grid-cols-1 md:mt-20 md:grid-cols-12">
            <div className={`space-y-6 md:col-span-6 md:col-start-7 ${body}`}>
              <p>
                Beyond our core team is an international community of directors, cinematographers, producers,
                editors, composers and journalists, many of whom have worked alongside us for years.
              </p>
              <p>
                We build each creative team around the story, bringing together the experience, cultural perspective
                and individual talents that make every production its own.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Friends in the field: independent collaborators, set apart from the team */}
      <section className="bg-brand-bg-alt px-6 md:px-10 py-20 lg:py-28" aria-labelledby="collaborators-heading">
        <div className="mx-auto max-w-[1600px]">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-16">
            <Reveal className="md:col-span-5">
              <Eyebrow>Creative collaborators</Eyebrow>
              <Heading size="md">
                <span id="collaborators-heading">Friends in the field.</span>
              </Heading>
              <p className={`mt-8 max-w-md ${body}`}>
                Some of our most enduring creative relationships began on location. Over the years, these
                collaborations have grown into friendships and a shared body of work that continues to shape Backroads.
              </p>
            </Reveal>

            <Reveal className="md:col-span-6 md:col-start-7" delay={0.1}>
              <article className="grid grid-cols-1 gap-7 sm:grid-cols-[minmax(0,11rem)_minmax(0,1fr)] sm:gap-8">
                <div className="relative aspect-[3/4] w-40 overflow-hidden bg-brand-card sm:w-full">
                  <Image
                    src="/images/directors/nicole-gormley.jpg"
                    alt="Portrait of Nicole Gormley"
                    fill
                    sizes="(max-width: 640px) 160px, 176px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-[13px] uppercase tracking-[0.08em] font-medium text-brand-green">Nicole Gormley</h3>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.08em] font-light text-brand-text-muted">
                    Director, Producer &amp; Photographer
                  </p>
                  <div className={`mt-5 space-y-4 ${body}`}>
                    <p>
                      Nicole Gormley is an Emmy-nominated documentary filmmaker, photographer and ocean advocate whose
                      work explores our relationship with the natural world. Trained in marine biology, Nicole has
                      produced projects in more than 50 countries.
                    </p>
                    <p>
                      Her creative collaboration with Peter Goetz dates back to an Arctic expedition for National
                      Geographic and has continued through projects including Patagonia&rsquo;s{" "}
                      <em>Daughter of the Sea</em> and the Emmy-nominated feature documentary{" "}
                      <em>Searching for Amani</em>.
                    </p>
                  </div>
                  <a
                    href="https://www.nicolegormley.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-1.5 text-[12px] font-medium uppercase tracking-[0.14em] text-brand-green"
                  >
                    Explore Nicole&rsquo;s work <span aria-hidden>&#8599;</span>
                  </a>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
