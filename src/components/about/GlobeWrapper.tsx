"use client";

import dynamic from "next/dynamic";

const GlobeSection = dynamic(() => import("./GlobeSection"), {
  ssr: false,
  loading: () => <div className="h-screen bg-brand-bg" />,
});

export default function GlobeWrapper() {
  return <GlobeSection />;
}
