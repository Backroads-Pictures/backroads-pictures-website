"use client";

import { usePathname } from "next/navigation";

export default function ContentWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isDeck = pathname === "/capabilities";
  /* The dashboard has no site header to clear */
  if (pathname?.startsWith("/admin")) return <>{children}</>;

  return <div className={isDeck ? "" : "pt-20"}>{children}</div>;
}
