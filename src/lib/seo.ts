/*
 * Search and AI-visibility basics, following the "BRP Digital Authority, SEO & AI
 * Visibility" guide (items 11–14). Facts here should match the rest of the web
 * (LinkedIn, IMDb, festival pages): conflicting facts read as an unreliable source.
 */

import type { Metadata } from "next";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.backroadspictures.com").replace(/\/$/, "");
export const SITE_NAME = "Backroads Pictures";

/*
 * Where this build is actually served. Link previews (iMessage, Slack, social)
 * fetch the share image from an absolute URL, so it has to point at a host that
 * serves this site: the branch URL on a Vercel preview, the production domain
 * on production. (SITE_URL is the final domain, which until launch still
 * serves the old site, so a preview there came up with no image and the
 * phone picked a laurel off the page instead.)
 */
const servedHost =
  process.env.VERCEL_ENV === "preview"
    ? process.env.VERCEL_BRANCH_URL
    : process.env.VERCEL_ENV === "production" && !process.env.NEXT_PUBLIC_SITE_URL
      ? process.env.VERCEL_PROJECT_PRODUCTION_URL
      : undefined;
export const ASSET_URL = servedHost ? `https://${servedHost}` : SITE_URL;
const assetUrl = (url: string) => (url.startsWith("/") ? `${ASSET_URL}${url}` : url);

/* The card shown whenever a link to any page is shared: the logo on Mallard Green */
export const SHARE_IMAGE = { url: "/images/og-logo.jpg", width: 1200, height: 630, alt: SITE_NAME };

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


/*
 * Full metadata for a page: title, description, canonical URL, Open Graph and
 * Twitter tags. `title` gets " | Backroads Pictures" added unless `absoluteTitle`.
 */
export function pageMetadata({
  title,
  absoluteTitle = false,
  description,
  path,
  type = "website",
  noindex = false,
  shareTitle,
  shareDescription,
}: {
  title: string;
  absoluteTitle?: boolean;
  description: string;
  path: string;
  type?: "website" | "article" | "video.other";
  noindex?: boolean;
  /** A different title and description for link previews (social, messages) */
  shareTitle?: string;
  shareDescription?: string;
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;
  const desc = metaDescription(description);
  const ogTitle = shareTitle ?? fullTitle;
  const ogDesc = shareDescription ? metaDescription(shareDescription, 200) : desc;
  const img = { ...SHARE_IMAGE, url: assetUrl(SHARE_IMAGE.url) };
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description: desc,
    alternates: { canonical: path },
    openGraph: {
      siteName: SITE_NAME,
      locale: "en_US",
      type,
      url: path,
      title: ogTitle,
      description: ogDesc,
      images: [img],
    },
    twitter: { card: "summary_large_image", title: ogTitle, description: ogDesc, images: [img.url] },
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
  };
}
