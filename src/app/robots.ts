import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";

/*
 * /robots.txt (guide item 14).
 * Live site: everything is open, including AI search crawlers (OAI-SearchBot,
 * ChatGPT-User, PerplexityBot, Claude-SearchBot, Claude-User) so assistants can cite
 * the site, and AI training crawlers (GPTBot, ClaudeBot, Google-Extended, CCBot),
 * per the guide's recommendation unless Peter decides to opt out of training.
 * To opt out later, add rules like { userAgent: ["GPTBot", "Google-Extended"], disallow: "/" }.
 * Preview deployments are closed so test versions never get indexed.
 */
export default function robots(): MetadataRoute.Robots {
  const isLive = process.env.VERCEL_ENV ? process.env.VERCEL_ENV === "production" : true;

  if (!isLive) {
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }

  return {
    // The private dashboard and client deck links stay out of search
    rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/d/"] }],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
