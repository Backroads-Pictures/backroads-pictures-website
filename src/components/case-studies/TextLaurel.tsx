import Image from "next/image";
import type { Laurel } from "@/data/caseStudies";

/* A drawn laurel badge (wreath + award text) in brand green, for awards we
   don't have official laurel artwork for. Falls back to the official image
   when one is provided. */

const W = 200;
const H = 120;
const CX = 100;
const CY = 60;
const RX = 92;
const RY = 54;

function branch(side: "left" | "right") {
  // Points along an ellipse; each branch grows from the bottom up its side
  const start = side === "left" ? 112 : 68;
  const end = side === "left" ? 236 : -56;
  const steps = 11;
  const dir = Math.sign(end - start);
  const nodes: { x: number; y: number; rot: number }[] = [];
  for (let i = 0; i <= steps; i++) {
    const deg = start + ((end - start) * i) / steps;
    const t = (deg * Math.PI) / 180;
    const x = CX + RX * Math.cos(t);
    const y = CY + RY * Math.sin(t);
    const dx = -RX * Math.sin(t) * dir;
    const dy = RY * Math.cos(t) * dir;
    nodes.push({ x, y, rot: (Math.atan2(dy, dx) * 180) / Math.PI });
  }
  const stem = nodes.map((n, i) => `${i === 0 ? "M" : "L"}${n.x.toFixed(1)},${n.y.toFixed(1)}`).join(" ");
  return { nodes, stem };
}

const LEFT = branch("left");
const RIGHT = branch("right");

export default function TextLaurel({ laurel }: { laurel: Laurel }) {
  if (laurel.image) {
    return (
      <div className="relative h-[92px] w-full" title={`${laurel.top} — ${laurel.name}${laurel.year ? ` ${laurel.year}` : ""}`}>
        <Image src={laurel.image} alt={`${laurel.top}, ${laurel.name}${laurel.year ? ` ${laurel.year}` : ""}`} fill className="dark-art object-contain opacity-85" sizes="220px" />
      </div>
    );
  }
  return (
    <div className="relative mx-auto aspect-[200/120] w-full max-w-[220px] text-brand-green">
      <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full opacity-80" aria-hidden>
        {[LEFT, RIGHT].map((b, bi) => (
          <g key={bi} fill="currentColor" stroke="currentColor">
            <path d={b.stem} fill="none" strokeWidth="1.2" strokeLinecap="round" />
            {b.nodes.slice(1).flatMap((n, i) =>
              [-38, 38].map((a) => (
                <ellipse
                  key={`${i}${a}`}
                  cx={n.x}
                  cy={n.y}
                  rx="6.2"
                  ry="2.4"
                  stroke="none"
                  // herringbone: each leaf grows forward from the stem at ±38°
                  transform={`rotate(${n.rot + a} ${n.x} ${n.y}) translate(5.6 0)`}
                />
              ))
            )}
          </g>
        ))}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center px-[24%] text-center leading-tight">
        <span className="text-[8px] md:text-[9px] uppercase tracking-[0.14em] font-[family-name:var(--font-anzeigen)]">
          {laurel.top}
        </span>
        <span
          className={`mt-0.5 font-bold font-[family-name:var(--font-garamond)] ${
            laurel.name.length > 22 ? "text-[11px]" : "text-[13px] md:text-[14px]"
          }`}
        >
          {laurel.name}
        </span>
        {laurel.detail && (
          <span className="mt-0.5 text-[8px] md:text-[9px] italic font-[family-name:var(--font-garamond)] opacity-80">
            {laurel.detail}
          </span>
        )}
        {laurel.year && (
          <span className="mt-0.5 text-[9px] md:text-[10px] tracking-[0.1em] font-[family-name:var(--font-mono)]">
            {laurel.year}
          </span>
        )}
      </div>
    </div>
  );
}
