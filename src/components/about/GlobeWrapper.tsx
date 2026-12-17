"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

/* Same height as the globe section (250vh), so nothing moves when it swaps in */
const Placeholder = () => <div className="bg-brand-bg" style={{ height: "250vh" }} />;

const GlobeSection = dynamic(() => import("./GlobeSection"), {
  ssr: false,
  loading: Placeholder,
});

/*
 * The globe needs three.js (the heaviest script on the site), so it's only
 * fetched once the reader is getting close to it, not while the top of the
 * About page is loading.
 */
export default function GlobeWrapper() {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "200% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  if (near) return <GlobeSection />;
  return (
    <div ref={ref}>
      <Placeholder />
    </div>
  );
}
