import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getFounders, getTeamMembers } from "@/lib/team";
import { absoluteUrl, metaDescription, orgRef, pageMetadata } from "@/lib/seo";
import { LinkedInIcon } from "@/components/ui/SocialIcons";

/*
 * A team member's biography on its own page (/peter-goetz, /alison-schweickert,
 * …), so each one can be found and linked to. Only the team's ids are pages;
 * every other top-level path still 404s.
 */

const people = () => [...getFounders(), ...getTeamMembers()].filter((m) => m.bio);

export const dynamicParams = false;
export function generateStaticParams() {
  return people().map((m) => ({ person: m.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ person: string }> }) {
  const { person } = await params;
  const m = people().find((p) => p.id === person);
  if (!m) return {};
  return pageMetadata({
    title: `${m.name}, ${m.role}`,
    description: metaDescription(m.bio ?? ""),
    path: `/${m.id}`,
    type: "website",
  });
}

export default async function PersonPage({ params }: { params: Promise<{ person: string }> }) {
  const { person } = await params;
  const m = people().find((p) => p.id === person);
  if (!m) notFound();
  const paragraphs = (m.bio ?? "").split(/\n\s*\n/);
  const isFounder = m.id === "peter-goetz";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: absoluteUrl(`/${m.id}`),
    mainEntity: {
      "@type": "Person",
      name: m.name,
      jobTitle: m.role,
      image: m.photoUrl ? absoluteUrl(m.photoUrl) : undefined,
      worksFor: orgRef,
      sameAs: m.linkedin ? [m.linkedin] : undefined,
      description: metaDescription(m.bio ?? "", 300),
    },
  };

  return (
    <main className="bg-brand-bg px-6 pb-28 pt-28 md:px-10 md:pt-36 lg:pb-40">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 md:grid-cols-12 md:gap-16">
        <div className="md:col-span-5">
          <div className="relative aspect-[3/4] overflow-hidden bg-brand-card md:sticky md:top-28">
            {m.photoUrl && (
              <Image
                src={m.photoUrl}
                alt={`Portrait of ${m.name}`}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover"
              />
            )}
          </div>
        </div>
        <article className="md:col-span-6 md:col-start-7">
          <Link
            href="/about#team"
            className="text-[11px] uppercase tracking-[0.14em] text-brand-text-muted transition-colors hover:text-brand-green"
          >
            &larr; The company we keep
          </Link>
          <h1 className="mt-8 text-[clamp(2.75rem,5vw,5rem)] leading-[0.88] uppercase text-brand-green font-[family-name:var(--font-anzeigen)]">
            {m.name}
          </h1>
          <p className="mt-4 text-[12px] uppercase tracking-[0.14em] text-brand-text-muted">{m.role}</p>
          <div className="mt-10 space-y-6 text-[17px] md:text-[19px] leading-[1.7] font-light text-brand-text">
            {paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-brand-green/15 pt-8">
            {m.linkedin && (
              <a
                href={m.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-[12px] uppercase tracking-[0.14em] text-brand-green"
              >
                <LinkedInIcon className="h-[18px] w-[18px]" />
                LinkedIn
              </a>
            )}
            {isFounder && (
              <Link href="/our-story" className="text-[12px] uppercase tracking-[0.14em] text-brand-green">
                The founder&rsquo;s story <span aria-hidden>&rarr;</span>
              </Link>
            )}
          </div>
        </article>
      </div>
    </main>
  );
}
