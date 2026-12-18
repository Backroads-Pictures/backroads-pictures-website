import { requireAdmin } from "@/auth";
import { hasDatabase } from "@/lib/analytics/db";
import AdminNav from "@/components/admin/AdminNav";
import { Notice } from "@/components/admin/ui";
import { signOutOfDashboard } from "../actions";

/* Every dashboard page sits behind sign-in. Pages check again themselves,
   since a layout isn't re-run on every move between pages. */
export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const admin = await requireAdmin();

  return (
    <>
      <div className="sticky top-0 z-20 border-b border-brand-green/[0.08] bg-brand-bg/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center gap-6 px-6 py-4 md:px-10">
          <span className="hidden text-[11px] uppercase tracking-[0.22em] text-brand-green sm:block font-[family-name:var(--font-mono)]">
            Backroads Pictures
          </span>
          <AdminNav />
          <form action={signOutOfDashboard} className="ml-auto flex items-center gap-4">
            <span className="hidden text-[13px] text-brand-text-muted md:block">{admin.email}</span>
            <button type="submit" className="text-[13px] font-medium text-brand-green hover:opacity-70">
              Sign out
            </button>
          </form>
        </div>
      </div>
      <main className="mx-auto max-w-6xl px-6 pb-24 pt-12 md:px-10">
        {!hasDatabase() && (
          <Notice title="The database isn't connected yet">
            Tracking starts once a database is added to the site in Vercel (Storage → Neon). Until then nothing is
            recorded and new links can&rsquo;t be saved.
          </Notice>
        )}
        {children}
      </main>
    </>
  );
}
