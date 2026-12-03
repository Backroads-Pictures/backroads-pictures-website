"use client";

import { useEffect } from "react";

export default function CapabilitiesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    document.documentElement.classList.add("deck-active");
    return () => {
      document.documentElement.classList.remove("deck-active");
    };
  }, []);

  return <div className="-mt-20">{children}</div>;
}
