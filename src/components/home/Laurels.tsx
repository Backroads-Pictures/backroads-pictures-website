import Image from "next/image";

const laurels = [
  { src: "/images/laurels/emmy-2026.png", greenSrc: "/images/laurels/green/emmy26_green.png", alt: "Emmy Nominee, Outstanding Social Issue Documentary", wide: true },
  { src: "/images/laurels/tribeca-2024.png", greenSrc: "/images/laurels/green/tribecaaward24_green.png", alt: "Tribeca Festival 2024" },
  { src: "/images/laurels/webby-award-2025.png", greenSrc: "/images/laurels/green/webby25_flour.png", alt: "Webby Award Winner 2025" },
  { src: "/images/laurels/raindance-2024.png", greenSrc: "/images/laurels/green/raindance24_green.png", alt: "Raindance Film Festival 2024" },
  { src: "/images/laurels/jackson-wild-finalist-2024.png", greenSrc: "/images/laurels/green/jacksonwildfinalist24_green.png", alt: "Jackson Wild Finalist 2024" },
  { src: "/images/laurels/kendal-2024.png", greenSrc: "/images/laurels/green/kendal24_green.png", alt: "Kendal Mountain Festival 2024" },
  { src: "/images/laurels/mountainfilm-2024.png", greenSrc: "/images/laurels/green/mountainfilm24_green.png", alt: "Mountainfilm 2024" },
  { src: "/images/laurels/5point-2024.png", greenSrc: "/images/laurels/green/5point_green.png", alt: "5 Point Adventure Film Festival 2024" },
  { src: "/images/laurels/uninterrupted-2024.png", greenSrc: "/images/laurels/green/uninterrupted24_green.png", alt: "Uninterrupted Film Festival 2024" },
  { src: "/images/laurels/jackson-wild-2023.png", greenSrc: "/images/laurels/green/jacksonwild23_green.png", alt: "Jackson Wild Awards 2023" },
  { src: "/images/laurels/mountainfilm-2023.png", greenSrc: "/images/laurels/green/mountainfilm23_green.png", alt: "Mountainfilm 2023" },
];

export default function Laurels({ variant = "default" }: { variant?: "default" | "green" }) {
  return (
    <div className="flex items-center justify-center gap-3 md:gap-5 lg:gap-5 w-full">
      {laurels.map((laurel) => (
        <div
          key={laurel.src}
          className={`relative h-10 md:h-12 lg:h-14 flex-shrink-0 ${
            "wide" in laurel && laurel.wide
              ? "w-28 md:w-36 lg:w-40"
              : "w-14 md:w-20 lg:w-24"
          }`}
        >
          <Image
            src={variant === "green" ? laurel.greenSrc : laurel.src}
            alt={laurel.alt}
            fill
            className="object-contain opacity-70"
            sizes={"wide" in laurel && laurel.wide ? "(max-width: 768px) 112px, (max-width: 1024px) 144px, 160px" : "(max-width: 768px) 64px, (max-width: 1024px) 96px, 112px"}
          />
        </div>
      ))}
    </div>
  );
}
