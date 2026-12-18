"use client";

import { usePathname } from "next/navigation";

/* Site furniture (header, footer, intro, cursor, newsletter prompt) that the
   private dashboard at /admin leaves out. */
export default function SiteOnly({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;
  return <>{children}</>;
}
