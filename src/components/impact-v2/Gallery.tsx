"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import type { Img } from "@/data/impact-v2";

/*
 * A strip of pictures that drifts slowly to the left on its own, looping
 * without a seam (the set is drawn twice and the track moves by half its
 * width). Hovering pauses it. With reduced motion it stands still and
 * scrolls sideways by hand instead.
 */
export default function Gallery({ images, label }: { images: (Img & { ar?: number })[]; label: string }) {
  if (images.length === 0) return null;
  // About twenty seconds a picture keeps it slow whatever the count
  const style = { "--gallery-dur": `${Math.max(90, images.length * 20)}s` } as CSSProperties;
  const set = (copy: number) =>
    images.map((img, i) => (
      <div key={`${copy}-${img.src}`} className="shrink-0 pr-2 md:pr-3" aria-hidden={copy > 0 || undefined}>
        <div
          className="relative h-[clamp(14rem,30vw,28rem)] overflow-hidden bg-brand-card"
          style={{ aspectRatio: String(img.ar ?? 3 / 2) }}
        >
          <Image
            src={img.src}
            alt={copy > 0 ? "" : img.alt}
            fill
            sizes="(max-width: 767px) 80vw, 45vw"
            className="object-cover"
            style={img.position ? { objectPosition: img.position } : undefined}
            loading={i < 3 && copy === 0 ? "eager" : "lazy"}
          />
        </div>
      </div>
    ));
  return (
    <div className="gallery overflow-hidden" role="region" aria-label={label} style={style}>
      <div className="gallery-track flex w-max">
        {set(0)}
        {set(1)}
      </div>
    </div>
  );
}
