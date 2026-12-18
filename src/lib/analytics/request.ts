import { createHash, randomBytes } from "node:crypto";

/*
 * Small helpers for reading a tracking request: who sent it (as an anonymous
 * hash, never the raw address), roughly where from, and on what device.
 * Vercel adds the location headers; locally they're simply missing.
 */

export const TZ = "America/New_York";

export function clientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return headers.get("x-real-ip") ?? "";
}

function decode(value: string | null): string | null {
  if (!value) return null;
  try {
    return decodeURIComponent(value).slice(0, 80);
  } catch {
    return value.slice(0, 80);
  }
}

export function geo(headers: Headers) {
  return {
    city: decode(headers.get("x-vercel-ip-city")),
    region: decode(headers.get("x-vercel-ip-country-region")),
    country: decode(headers.get("x-vercel-ip-country"))?.toUpperCase().slice(0, 2) ?? null,
  };
}

export function deviceType(ua: string): "phone" | "tablet" | "desktop" {
  if (/iPad|Tablet|PlayBook|Silk|(Android(?!.*Mobile))/i.test(ua)) return "tablet";
  if (/Mobi|iPhone|iPod|Android|IEMobile|Opera Mini/i.test(ua)) return "phone";
  return "desktop";
}

export function browserName(ua: string): string {
  if (/Edg\//.test(ua)) return "Edge";
  if (/OPR\/|Opera/.test(ua)) return "Opera";
  if (/Firefox\//.test(ua)) return "Firefox";
  if (/CriOS|Chrome\//.test(ua)) return "Chrome";
  if (/Safari\//.test(ua)) return "Safari";
  return "Other";
}

/* Crawlers, link previewers and test tools: never counted */
const BOT =
  /bot|crawl|spider|slurp|preview|fetch|scan|monitor|headless|lighthouse|pingdom|curl|wget|python|axios|node-fetch|go-http|java\/|facebookexternalhit|embedly|quora link|whatsapp|vercel/i;

export function isBot(ua: string): boolean {
  return !ua || BOT.test(ua);
}

function salt(): string {
  return process.env.AUTH_SECRET || process.env.ANALYTICS_SALT || "backroads-analytics";
}

/** One-way hash; the parts can't be read back out of it. */
export function hash(...parts: string[]): string {
  return createHash("sha256").update([salt(), ...parts].join("|")).digest("base64url").slice(0, 16);
}

/** Today's date in New York, e.g. 2026-12-18 */
export function todayInNewYork(date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" }).format(date);
}

/* Link codes: lowercase letters and digits, minus look-alikes (0/o, 1/l/i) */
const CODE_ALPHABET = "abcdefghjkmnpqrstuvwxyz23456789";

export function newLinkCode(length = 7): string {
  const bytes = randomBytes(length);
  let out = "";
  for (let i = 0; i < length; i++) out += CODE_ALPHABET[bytes[i] % CODE_ALPHABET.length];
  return out;
}

export const LINK_CODE = /^[a-z0-9]{6,12}$/;
export const CLIENT_ID = /^[A-Za-z0-9_-]{8,40}$/;

/** The referring site's name (example.com), or null for none / our own site */
export function referrerHost(ref: unknown, ownHost: string | null): string | null {
  if (typeof ref !== "string" || !ref) return null;
  try {
    const host = new URL(ref).hostname.replace(/^www\./, "").toLowerCase();
    const own = (ownHost ?? "").split(":")[0].replace(/^www\./, "").toLowerCase();
    if (!host || host === own || host === "localhost") return null;
    return host.slice(0, 120);
  } catch {
    return null;
  }
}
