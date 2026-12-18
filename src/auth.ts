import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import { redirect } from "next/navigation";

/*
 * Sign-in for the private dashboard at /admin.
 *
 * Google sign-in, open to anyone with a verified @backroadspictures.com
 * account. To narrow it to certain people, set ADMIN_EMAILS in Vercel to a
 * comma-separated list of addresses.
 *
 * Needs AUTH_SECRET, AUTH_GOOGLE_ID and AUTH_GOOGLE_SECRET in Vercel. Until
 * they're set, the dashboard shows a "not set up yet" message and nobody can
 * get in.
 */

const DOMAIN = (process.env.ADMIN_EMAIL_DOMAIN || "backroadspictures.com").toLowerCase();

function allowList(): string[] {
  return (process.env.ADMIN_EMAILS || "")
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
}

export function isAllowedEmail(email: string | null | undefined): boolean {
  if (!email) return false;
  const address = email.trim().toLowerCase();
  const list = allowList();
  if (list.length > 0) return list.includes(address);
  return address.endsWith(`@${DOMAIN}`);
}

export function authConfigured(): boolean {
  return Boolean(process.env.AUTH_SECRET && process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET);
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Google({
      // Show only BRP accounts in Google's picker
      authorization: { params: { hd: DOMAIN, prompt: "select_account" } },
    }),
  ],
  session: { strategy: "jwt", maxAge: 30 * 24 * 60 * 60 },
  pages: { signIn: "/admin/sign-in", error: "/admin/sign-in" },
  trustHost: true,
  callbacks: {
    signIn({ profile }) {
      return Boolean(profile?.email_verified) && isAllowedEmail(profile?.email);
    },
  },
});

export type Admin = { email: string; name: string };

/* Local testing only: `next dev` with DEV_ADMIN_EMAIL set skips Google.
   Never applies to a built site (previews and production run as "production"). */
function devAdmin(): Admin | null {
  if (process.env.NODE_ENV !== "development") return null;
  const email = process.env.DEV_ADMIN_EMAIL;
  return email ? { email, name: "Local test" } : null;
}

/** The signed-in team member, or null. */
export async function getAdmin(): Promise<Admin | null> {
  const dev = devAdmin();
  if (dev) return dev;
  if (!authConfigured()) return null;
  const session = await auth();
  const email = session?.user?.email;
  if (!email || !isAllowedEmail(email)) return null;
  return { email, name: session.user?.name || email };
}

/** For dashboard pages and actions: sends anyone else to the sign-in page. */
export async function requireAdmin(): Promise<Admin> {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/sign-in");
  return admin;
}

/** True when the person sending a tracking event is signed in to the dashboard,
    so the team's own views are left out of the numbers. */
export async function isTeamViewer(): Promise<boolean> {
  if (!authConfigured()) return false;
  try {
    const session = await auth();
    return isAllowedEmail(session?.user?.email);
  } catch {
    return false;
  }
}
