"use client";

import { useEffect } from "react";

/* Work section: black, cinematic backdrop.
   The `cinematic` class on <html> also turns the page background and
   footer black (see globals.css); the header switches to its dark style. */
export default function WorkLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  useEffect(() => {
    document.documentElement.classList.add("cinematic");
    return () => {
      document.documentElement.classList.remove("cinematic");
    };
  }, []);

  return (
    <div className="-mt-20 min-h-screen bg-black pt-20 text-brand-cream">
      {children}
    </div>
  );
}
