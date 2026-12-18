import Image from "next/image";

/* Festival laurels and awards, in priority order (from the "Laurels" folder on the
   team Drive). Recolored to Mallard Green #283618 and trimmed; 192px tall at source. */
const laurels = [
  { src: "/images/laurels/01-emmy-nominee-2026.png", alt: "Emmy Nominee 2026, Outstanding Social Issue Documentary — Searching for Amani", width: 836, height: 192 },
  { src: "/images/laurels/02-webby-winner-2025.png", alt: "Webby Award Winner 2025 — The Passport Sessions", width: 192, height: 192 },
  { src: "/images/laurels/03-tribeca-maysles-award-2024.png", alt: "Tribeca Festival 2024, Albert Maysles Award for Best New Documentary Director — Searching for Amani", width: 317, height: 192 },
  { src: "/images/laurels/04-raindance-best-doc-2024.png", alt: "Raindance Film Festival 2024, Winner Best Documentary Feature — Searching for Amani", width: 298, height: 192 },
  { src: "/images/laurels/05-jackson-wild-2023.png", alt: "Jackson Wild Awards 2023", width: 262, height: 192 },
  { src: "/images/laurels/06-jackson-wild-finalist-2024.png", alt: "Jackson Wild Finalist 2024 — Searching for Amani", width: 262, height: 192 },
  { src: "/images/laurels/07-kendal-best-environment-2024.png", alt: "Kendal Mountain Festival 2024, Winner Best Environment Film", width: 309, height: 192 },
  { src: "/images/laurels/08-climate-film-fest-winner-2024.png", alt: "Climate Film Fest 2024 Award Winner", width: 859, height: 192 },
  { src: "/images/laurels/09-5point-hayden-kennedy-2024.png", alt: "5Point Adventure Film Festival 2024, Hayden Kennedy Award", width: 320, height: 192 },
  { src: "/images/laurels/29-telly-gold-2024.png", alt: "Telly Awards 2024, Gold Winner — Life Afloat", width: 354, height: 192 },
  { src: "/images/laurels/44-golden-state-best-cinematography-2025.png", alt: "Golden State Film Festival 2025, Best Cinematography — Life Afloat", width: 321, height: 192 },
  { src: "/images/laurels/45-dana-point-best-environmental-short-2024.png", alt: "Dana Point Film Festival 2024, Best Environmental Short — Mr. Trash Wheel", width: 321, height: 192 },
  { src: "/images/laurels/46-la-film-documentary-hm-cinematography-2025.png", alt: "LA Film & Documentary Awards 2025, Honorable Mention for Cinematography — Life Afloat", width: 321, height: 192 },
  { src: "/images/laurels/27-woods-hole-jury-award-2023.png", alt: "Woods Hole Film Festival 2023, Jury Award — Daughter of the Sea", width: 362, height: 192 },
  { src: "/images/laurels/28-woods-hole-directors-choice-2023.png", alt: "Woods Hole Film Festival 2023, Directors' Choice — Daughter of the Sea", width: 362, height: 192 },
  { src: "/images/laurels/10-mountainfilm-2024.png", alt: "Mountainfilm 2024 Official Selection", width: 254, height: 192 },
  { src: "/images/laurels/11-mountainfilm-2023.png", alt: "Mountainfilm 2023 Official Selection", width: 254, height: 192 },
  { src: "/images/laurels/36-banff-mountain-2023.png", alt: "Banff Centre Mountain Film and Book Festival 2023 Official Selection — Daughter of the Sea", width: 297, height: 192 },
  { src: "/images/laurels/12-uninterrupted-2024.png", alt: "Uninterrupted Film Festival 2024 Official Selection", width: 430, height: 192 },
  { src: "/images/laurels/13-tribeca-selection-2024.png", alt: "Tribeca Festival 2024 Official Selection — Searching for Amani", width: 338, height: 192 },
  { src: "/images/laurels/14-climate-film-fest-selection-2024.png", alt: "Climate Film Fest 2024 Official Selection", width: 1007, height: 192 },
  { src: "/images/laurels/15-kendal-selection-2024.png", alt: "Kendal Mountain Festival 2024 Official Selection", width: 310, height: 192 },
  { src: "/images/laurels/47-wild-and-scenic-2024.png", alt: "Wild & Scenic Film Festival 2024 Official Selection — Study Aboard, Chasing the Bono", width: 321, height: 192 },
  { src: "/images/laurels/48-lookout-wild-2024.png", alt: "Lookout Wild Film Festival 2024 Official Selection — Study Aboard, The Conservation Kid", width: 321, height: 192 },
  { src: "/images/laurels/49-colorado-environmental-2024.png", alt: "Colorado Environmental Film Festival 2024 Official Selection — Study Aboard", width: 321, height: 192 },
  { src: "/images/laurels/50-cambodia-international.png", alt: "Cambodia International Film Festival Official Selection — Life Afloat", width: 321, height: 192 },
  { src: "/images/laurels/16-all-living-things-2025.png", alt: "All Living Things Environmental Film Festival 2025 Official Selection", width: 548, height: 192 },
  { src: "/images/laurels/17-alt-eff-2025.png", alt: "ALT EFF 2025 Official Selection", width: 229, height: 192 },
  { src: "/images/laurels/18-lookout-wild-2025.png", alt: "Lookout Wild Film Festival 2025 Official Selection", width: 287, height: 192 },
  { src: "/images/laurels/19-american-black-film-festival-2025.png", alt: "American Black Film Festival 2025 Official Selection", width: 429, height: 192 },
  { src: "/images/laurels/20-micheaux-2025.png", alt: "Micheaux Film Festival 2025 Official Selection", width: 334, height: 192 },
  { src: "/images/laurels/21-newport-beach-2025.png", alt: "Newport Beach Film Festival 2025 Official Selection", width: 260, height: 192 },
  { src: "/images/laurels/22-pan-african-2026.png", alt: "Pan African Film Festival 2026 Official Selection", width: 296, height: 192 },
  { src: "/images/laurels/38-austin-film-festival-2024.png", alt: "Austin Film Festival 2024 Official Selection — Dancing Warrior", width: 297, height: 192 },
  { src: "/images/laurels/39-boulder-international-2025.png", alt: "Boulder International Film Festival 2025 Official Selection — Dancing Warrior", width: 297, height: 192 },
  { src: "/images/laurels/40-sedona-international-2025.png", alt: "Sedona International Film Festival 2025 Official Selection — Dancing Warrior", width: 297, height: 192 },
  { src: "/images/laurels/41-wild-and-scenic-2025.png", alt: "Wild & Scenic Film Festival 2025 Official Selection — Dancing Warrior", width: 297, height: 192 },
  { src: "/images/laurels/42-crested-butte-2024.png", alt: "Crested Butte Film Festival 2024 Official Selection — Dancing Warrior", width: 297, height: 192 },
  { src: "/images/laurels/43-port-townsend-2024.png", alt: "Port Townsend Film Festival 2024 Official Selection — Dancing Warrior", width: 297, height: 192 },
  { src: "/images/laurels/23-catalina-2023.png", alt: "Catalina Film Festival 2023 Official Selection", width: 292, height: 192 },
  { src: "/images/laurels/24-portuguese-surf-best-short-2026.png", alt: "Portuguese Surf Film Festival 2026, Best Short — Nio Ko Bokk", width: 188, height: 192 },
  { src: "/images/laurels/31-nature-without-borders-2021.png", alt: "Nature Without Borders International Film Festival 2021 Official Selection — Sounding the Alarm", width: 297, height: 192 },
  { src: "/images/laurels/32-sunset-film-festival-la-2021.png", alt: "Sunset Film Festival Los Angeles 2021 Official Selection — Sounding the Alarm", width: 297, height: 192 },
  { src: "/images/laurels/33-international-activism-2021.png", alt: "International Activism Film Festival 2021 Official Selection — Sounding the Alarm", width: 297, height: 192 },
  { src: "/images/laurels/34-impact-docs-awards-2021.png", alt: "The Impact DOCS Awards 2021 Official Selection — Sounding the Alarm", width: 297, height: 192 },
  { src: "/images/laurels/30-woods-hole-selection-2020.png", alt: "Woods Hole Film Festival 2020 Official Selection — Lessons from Jeju", width: 297, height: 192 },
  { src: "/images/laurels/37-cannes-short-2020.png", alt: "Cannes Short Film Festival 2020 Official Selection — Lessons from Jeju", width: 297, height: 192 },
];

/* Wide badges (Emmy, Climate Film Fest) read heavier than round laurels at the same
   height, so scale each one by its shape to keep the row visually even. */
function scale(width: number, height: number) {
  const aspect = width / height;
  return Math.max(0.5, Math.min(1, Math.sqrt(1.6 / aspect)));
}

export default function Laurels() {
  return (
    <ul className="flex flex-wrap items-center justify-center gap-x-7 gap-y-6 md:gap-x-10 md:gap-y-8 w-full">
      {laurels.map((l) => {
        const s = scale(l.width, l.height);
        return (
          <li
            key={l.src}
            className="h-[calc(var(--laurel-h)*var(--s))] [--laurel-h:2.75rem] md:[--laurel-h:3.5rem] lg:[--laurel-h:4rem]"
            style={{ ["--s" as string]: s }}
          >
            <Image
              src={l.src}
              alt={l.alt}
              title={l.alt}
              width={l.width}
              height={l.height}
              className="dark-art h-full w-auto opacity-80"
              sizes="(max-width: 768px) 160px, 260px"
            />
          </li>
        );
      })}
    </ul>
  );
}
