"use client";

import { useState } from "react";
import Image from "next/image";
import type { Img } from "@/data/impact-v2";

/*
 * 06 — Areas of focus: six photographs, each with its name. Hover (or tap, on
 * a phone) and the photograph darkens and a line about it rises in, with the
 * projects behind it. Later each can link to its projects.
 */
export default function FocusTiles({
  areas,
}: {
  areas: { title: string; text: string; projects: string; image: Img }[];
}) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <ul className="grid grid-cols-2 gap-2 md:grid-cols-3 md:gap-3">
      {areas.map((a, k) => {
        const on = open === k;
        return (
          <li key={a.title}>
            <button
              type="button"
              aria-expanded={on}
              onClick={() => setOpen(on ? null : k)}
              className="group relative block aspect-[3/4] w-full overflow-hidden bg-brand-card text-left md:aspect-[4/5]"
            >
              <Image
                src={a.image.src}
                alt={a.image.alt}
                fill
                sizes="(max-width: 767px) 50vw, 33vw"
                className="object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-[1.04]"
                style={a.image.position ? { objectPosition: a.image.position } : undefined}
              />
              <span
                aria-hidden
                className={`absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent transition-opacity duration-700 ${
                  on ? "opacity-100" : "opacity-70 group-hover:opacity-100"
                }`}
              />
              <span className="absolute inset-x-0 bottom-0 p-4 md:p-6">
                <span className="block text-[clamp(1.15rem,2vw,1.75rem)] leading-tight text-[#ebe4d9] font-[family-name:var(--font-garamond)]">
                  {a.title}
                </span>
                <span
                  className={`grid transition-[grid-template-rows,opacity] duration-700 ease-out ${
                    on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0 group-hover:grid-rows-[1fr] group-hover:opacity-100"
                  }`}
                >
                  <span className="overflow-hidden">
                    <span className="mt-2 block text-[13px] leading-snug text-[#ebe4d9]/90 md:text-[15px]">{a.text}</span>
                    <span className="mt-3 block text-[10px] uppercase tracking-[0.12em] text-[#ebe4d9]/70 md:text-[11px]">
                      {a.projects}
                    </span>
                  </span>
                </span>
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
