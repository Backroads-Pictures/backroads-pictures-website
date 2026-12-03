"use client";

import { usePathname } from "next/navigation";

export default function FooterWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  /* Capabilities deck has its own footer inside the zoom gallery CTA */
  if (pathname === "/capabilities") return null;

  return <>{children}</>;
}
