import type { Metadata } from "next";

/* The private dashboard: never indexed, never in the sitemap. */
export const metadata: Metadata = {
  title: { default: "Dashboard", template: "%s · Dashboard | Backroads Pictures" },
  robots: { index: false, follow: false, nocache: true },
};

export default function AdminRoot({ children }: { children: React.ReactNode }) {
  return <div className="min-h-svh bg-brand-bg text-brand-green">{children}</div>;
}
