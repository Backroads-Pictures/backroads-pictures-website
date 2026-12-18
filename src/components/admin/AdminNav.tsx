"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  { href: "/admin", label: "Decks", match: (p: string) => p === "/admin" || p.startsWith("/admin/links") || p.startsWith("/admin/decks") },
  { href: "/admin/website", label: "Website", match: (p: string) => p.startsWith("/admin/website") },
];

/* Two tabs in a pill, like a segmented control */
export default function AdminNav() {
  const pathname = usePathname() ?? "";
  return (
    <nav className="flex rounded-full bg-brand-green/[0.07] p-1">
      {TABS.map((t) => {
        const on = t.match(pathname);
        return (
          <Link
            key={t.href}
            href={t.href}
            className={`rounded-full px-4 py-1.5 text-[13px] font-medium transition-colors ${
              on ? "bg-brand-white text-brand-green shadow-[0_1px_2px_rgba(43,58,30,0.12)]" : "text-brand-text-muted hover:text-brand-green"
            }`}
          >
            {t.label}
          </Link>
        );
      })}
    </nav>
  );
}
