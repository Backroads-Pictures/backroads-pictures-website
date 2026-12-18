"use client";

import { useEffect } from "react";
import DeckTracker from "@/components/analytics/DeckTracker";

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

  return (
    <div className="-mt-20">
      {/* Records the visit when the deck was opened from a client link */}
      <DeckTracker />
      {children}
    </div>
  );
}
