/*
 * Search and AI-visibility basics, following the "BRP Digital Authority, SEO & AI
 * Visibility" guide (items 11–14). Facts here should match the rest of the web
 * (LinkedIn, IMDb, festival pages): conflicting facts read as an unreliable source.
 */

import type { Metadata } from "next";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.backroadspictures.com").replace(/\/$/, "");
export const SITE_NAME = "Backroads Pictures";

export const absoluteUrl = (path = "/") => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

/* Trim a description to search-result length without cutting a word in half. */
export function metaDescription(text: string, max = 155) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

const ORG_ID = `${SITE_URL}/#organization`;

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORG_ID,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  logo: absoluteUrl("/images/logo-green.png"),
  description:
    "Award-winning independent studio for documentary filmmaking, premium branded entertainment and impact-driven storytelling.",
  // Guide uses 2016; Peter to confirm (the company document also says 2015)
  foundingDate: "2016",
  founder: [
    {
      "@type": "Person",
      name: "Peter Goetz",
      jobTitle: "Founder, Director and Executive Producer",
      sameAs: ["https://www.mountainfilm.org/people/peter-goetz/"],
    },
    { "@type": "Person", name: "Kevin Hoban" },
  ],
  sameAs: [
    "https://www.linkedin.com/company/backroads-pictures/",
    "https://www.instagram.com/backroadspictures/",
    "https://vimeo.com/backroadspictures",
    "https://www.youtube.com/@backroadspictures",
  ],
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  publisher: { "@id": ORG_ID },
  inLanguage: "en-US",
};

export const orgRef = { "@id": ORG_ID };

const DEFAULT_IMAGE = { url: "/images/reel-cover.jpg", width: 2048, height: 1368, alt: SITE_NAME };

/*
 * Full metadata for a page: title, description, canonical URL, Open Graph and
 * Twitter tags. `title` gets " | Backroads Pictures" added unless `absoluteTitle`.
 */
export function pageMetadata({
  title,
  absoluteTitle = false,
  description,
  path,
  image,
  type = "website",
  noindex = false,
}: {
  title: string;
  absoluteTitle?: boolean;
  description: string;
  path: string;
  image?: { url: string; width?: number; height?: number; alt?: string };
  type?: "website" | "article" | "video.other";
  noindex?: boolean;
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;
  const desc = metaDescription(description);
  const img = image ?? DEFAULT_IMAGE;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description: desc,
    alternates: { canonical: path },
    openGraph: {
      siteName: SITE_NAME,
      locale: "en_US",
      type,
      url: path,
      title: fullTitle,
      description: desc,
      images: [img],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description: desc, images: [img.url] },
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
  };
}
