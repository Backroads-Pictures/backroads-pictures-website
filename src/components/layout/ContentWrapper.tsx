"use client";

import { usePathname } from "next/navigation";

export default function ContentWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isDeck = pathname === "/capabilities";

  return <div className={isDeck ? "" : "pt-20"}>{children}</div>;
}
