"use client";

import { useState } from "react";

export default function HeroVideo() {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className="absolute inset-0 z-0">
      {/* Fallback background color while video loads */}
      <div className="absolute inset-0 bg-brand-dark" />

      {/* Vimeo background video – object-fit:cover for iframes */}
      <iframe
        src="https://player.vimeo.com/video/985870393?background=1&autoplay=1&loop=1&muted=1&quality=auto"
        className={`absolute top-1/2 left-1/2 transition-opacity duration-1000 ${
          isLoaded ? "opacity-100" : "opacity-0"
        }`}
        style={{
          border: "none",
          /* Always cover the container regardless of viewport aspect ratio */
          width: "max(177.78vh, 100vw)",   /* 16/9 × 100vh = 177.78vh */
          height: "max(100vh, 56.25vw)",   /* 9/16 × 100vw = 56.25vw */
          transform: "translate(-50%, -50%)",
        }}
        allow="autoplay; fullscreen"
        title="Backroads Pictures showreel"
        onLoad={() => setIsLoaded(true)}
      />
    </div>
  );
}
