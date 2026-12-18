import { redirect } from "next/navigation";
import { authConfigured, getAdmin } from "@/auth";
import { signInWithGoogle } from "../actions";

export const dynamic = "force-dynamic";
export const metadata = { title: "Sign in" };

const MESSAGES: Record<string, string> = {
  AccessDenied: "That account isn't on the BRP team. Sign in with your @backroadspictures.com Google account.",
  Configuration: "Sign-in isn't set up correctly yet. Check the Google sign-in settings in Vercel.",
};

export default async function SignInPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  if (await getAdmin()) redirect("/admin");
  const { error } = await searchParams;
  const ready = authConfigured();
  const message = error ? MESSAGES[error] ?? "Sign-in didn't work. Try again." : null;

  return (
    <main className="flex min-h-svh items-center justify-center px-6">
      <div className="w-full max-w-sm text-center">
        <p className="text-[11px] uppercase tracking-[0.22em] text-brand-text-muted font-[family-name:var(--font-mono)]">
          Backroads Pictures
        </p>
        <h1 className="mt-4 text-5xl text-brand-green font-[family-name:var(--font-garamond)]">Dashboard</h1>
        <p className="mt-3 text-[15px] text-brand-text-muted">Deck links and website traffic, for the BRP team.</p>

        {ready ? (
          <form action={signInWithGoogle} className="mt-10">
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-brand-green px-6 py-3.5 text-[15px] font-medium text-brand-bg transition-opacity hover:opacity-90"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3zM12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22zm-5.6-8c-.2-.6-.3-1.3-.3-2s.1-1.4.3-2V7.4H3.1a10 10 0 0 0 0 9.2L6.4 14zM12 5.9c1.5 0 2.8.5 3.8 1.5l2.9-2.9A10 10 0 0 0 3.1 7.4L6.4 10c.8-2.4 3-4.1 5.6-4.1z"
                />
              </svg>
              Sign in with Google
            </button>
          </form>
        ) : (
          <p className="mt-10 rounded-2xl bg-brand-white/60 px-6 py-5 text-[14px] text-brand-green ring-1 ring-brand-green/[0.07]">
            Sign-in isn&rsquo;t set up yet. Once Google sign-in is added in Vercel, this page will let the team in.
          </p>
        )}

        {message && <p className="mt-5 text-[14px] text-[#bc6c25]">{message}</p>}
      </div>
    </main>
  );
}
