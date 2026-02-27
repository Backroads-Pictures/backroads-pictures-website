"use client";

import { useState } from "react";

export default function HeroVideo() {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className="absolute inset-0 z-0">
      {/* Fallback background color while video loads */}
      <div className="absolute inset-0 bg-brand-dark" />

      {/* Vimeo background video */}
      <iframe
        src="https://player.vimeo.com/video/985870393?background=1&autoplay=1&loop=1&muted=1&quality=auto"
        className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ${
          isLoaded ? "opacity-100" : "opacity-0"
        }`}
        style={{
          border: "none",
          // Scale up to cover the container and hide Vimeo letterboxing
          transform: "scale(1.2)",
          transformOrigin: "center center",
        }}
        allow="autoplay; fullscreen"
        title="Backroads Pictures showreel"
        onLoad={() => setIsLoaded(true)}
      />
    </div>
  );
}
