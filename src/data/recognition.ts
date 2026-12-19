/*
 * Awards and festival recognition for the About page, in Peter's order of
 * prominence (About Page Copy email, Dec 2026). Each laurel carries what a
 * visitor sees on hover or tap: the festival and year, the distinction and,
 * where we know it, the film. Images are the recoloured laurels in
 * /public/images/laurels (192px tall at source).
 *
 * The "more" tier follows the full laurel wall in components/home/Laurels.
 */

export interface Recognition {
  file: string;
  width: number;
  festival: string;
  year: string;
  distinction: string;
  /** The film it went to, when known */
  film?: string;
  tier: "primary" | "secondary" | "more";
}

export const recognition: Recognition[] = [
  // Primary recognition
  { file: "01-emmy-nominee-2026.png", width: 836, festival: "News & Documentary Emmy Awards", year: "2026", distinction: "Nominee, Outstanding Social Issue Documentary", film: "Searching for Amani", tier: "primary" },
  { file: "02-webby-winner-2025.png", width: 192, festival: "The Webby Awards", year: "2025", distinction: "Webby Award Winner", film: "The Passport Sessions", tier: "primary" },
  { file: "03-tribeca-maysles-award-2024.png", width: 317, festival: "Tribeca Festival", year: "2024", distinction: "Albert Maysles Award for Best New Documentary Director", film: "Searching for Amani", tier: "primary" },
  { file: "04-raindance-best-doc-2024.png", width: 298, festival: "Raindance Film Festival", year: "2024", distinction: "Winner, Best Documentary Feature", film: "Searching for Amani", tier: "primary" },
  { file: "05-jackson-wild-2023.png", width: 262, festival: "Jackson Wild", year: "2023", distinction: "Jackson Wild Media Award", film: "Daughter of the Sea", tier: "primary" },
  { file: "10-mountainfilm-2024.png", width: 254, festival: "Mountainfilm", year: "2024", distinction: "Official Selection, world premiere", film: "Dancing Warrior", tier: "primary" },

  // Secondary recognition
  { file: "25-dokumentale-documentary-award-2024.png", width: 343, festival: "Dokumentale", year: "2024", distinction: "Documentary Award", film: "Searching for Amani", tier: "secondary" },
  { file: "07-kendal-best-environment-2024.png", width: 309, festival: "Kendal Mountain Festival", year: "2024", distinction: "Winner, Best Environment Film", film: "Searching for Amani", tier: "secondary" },
  { file: "08-climate-film-fest-winner-2024.png", width: 859, festival: "Climate Film Festival", year: "2024", distinction: "Award Winner", tier: "secondary" },
  { file: "36-banff-mountain-2023.png", width: 297, festival: "Banff Centre Mountain Film and Book Festival", year: "2023", distinction: "Official Selection", film: "Daughter of the Sea", tier: "secondary" },
  { file: "27-woods-hole-jury-award-2023.png", width: 362, festival: "Woods Hole Film Festival", year: "2023", distinction: "Jury Award", film: "Daughter of the Sea", tier: "secondary" },
  { file: "09-5point-hayden-kennedy-2024.png", width: 320, festival: "5Point Adventure Film Festival", year: "2024", distinction: "Hayden Kennedy Award", film: "Moving Mountains", tier: "secondary" },
  { file: "29-telly-gold-2024.png", width: 354, festival: "Telly Awards", year: "2024", distinction: "Gold Winner", film: "Life Afloat", tier: "secondary" },
  { file: "28-woods-hole-directors-choice-2023.png", width: 362, festival: "Woods Hole Film Festival", year: "2023", distinction: "Directors' Choice", film: "Daughter of the Sea", tier: "secondary" },
  { file: "24-portuguese-surf-best-short-2026.png", width: 188, festival: "Portuguese Surf Film Festival", year: "2026", distinction: "Best Short", film: "Nio Ko Bokk", tier: "secondary" },

  // Additional international awards and selections (behind "View all")
  { file: "06-jackson-wild-finalist-2024.png", width: 262, festival: "Jackson Wild", year: "2024", distinction: "Finalist", film: "Searching for Amani", tier: "more" },
  { file: "44-golden-state-best-cinematography-2025.png", width: 321, festival: "Golden State Film Festival", year: "2025", distinction: "Best Cinematography", film: "Life Afloat", tier: "more" },
  { file: "45-dana-point-best-environmental-short-2024.png", width: 321, festival: "Dana Point Film Festival", year: "2024", distinction: "Best Environmental Short", film: "Mr. Trash Wheel", tier: "more" },
  { file: "46-la-film-documentary-hm-cinematography-2025.png", width: 321, festival: "LA Film & Documentary Awards", year: "2025", distinction: "Honorable Mention for Cinematography", film: "Life Afloat", tier: "more" },
  { file: "11-mountainfilm-2023.png", width: 254, festival: "Mountainfilm", year: "2023", distinction: "Official Selection, premiere", film: "Daughter of the Sea", tier: "more" },
  { file: "12-uninterrupted-2024.png", width: 430, festival: "Uninterrupted Film Festival", year: "2024", distinction: "Official Selection", film: "Moving Mountains", tier: "more" },
  { file: "13-tribeca-selection-2024.png", width: 338, festival: "Tribeca Festival", year: "2024", distinction: "Official Selection, world premiere", film: "Searching for Amani", tier: "more" },
  { file: "14-climate-film-fest-selection-2024.png", width: 1007, festival: "Climate Film Festival", year: "2024", distinction: "Official Selection", tier: "more" },
  { file: "15-kendal-selection-2024.png", width: 310, festival: "Kendal Mountain Festival", year: "2024", distinction: "Official Selection", film: "Moving Mountains", tier: "more" },
  { file: "47-wild-and-scenic-2024.png", width: 321, festival: "Wild & Scenic Film Festival", year: "2024", distinction: "Official Selection", film: "Study Aboard, Chasing the Bono", tier: "more" },
  { file: "48-lookout-wild-2024.png", width: 321, festival: "Lookout Wild Film Festival", year: "2024", distinction: "Official Selection", film: "Study Aboard, The Conservation Kid", tier: "more" },
  { file: "49-colorado-environmental-2024.png", width: 321, festival: "Colorado Environmental Film Festival", year: "2024", distinction: "Official Selection", film: "Study Aboard", tier: "more" },
  { file: "50-cambodia-international.png", width: 321, festival: "Cambodia International Film Festival", year: "", distinction: "Official Selection", film: "Life Afloat", tier: "more" },
  { file: "16-all-living-things-2025.png", width: 548, festival: "All Living Things Environmental Film Festival", year: "2025", distinction: "Official Selection", tier: "more" },
  { file: "17-alt-eff-2025.png", width: 229, festival: "ALT EFF", year: "2025", distinction: "Official Selection", tier: "more" },
  { file: "18-lookout-wild-2025.png", width: 287, festival: "Lookout Wild Film Festival", year: "2025", distinction: "Official Selection", film: "Moving Mountains", tier: "more" },
  { file: "19-american-black-film-festival-2025.png", width: 429, festival: "American Black Film Festival", year: "2025", distinction: "Official Selection", film: "Moving Mountains", tier: "more" },
  { file: "20-micheaux-2025.png", width: 334, festival: "Micheaux Film Festival", year: "2025", distinction: "Official Selection", film: "Moving Mountains", tier: "more" },
  { file: "21-newport-beach-2025.png", width: 260, festival: "Newport Beach Film Festival", year: "2025", distinction: "Official Selection", film: "Moving Mountains", tier: "more" },
  { file: "22-pan-african-2026.png", width: 296, festival: "Pan African Film Festival", year: "2026", distinction: "Official Selection", film: "Moving Mountains", tier: "more" },
  { file: "38-austin-film-festival-2024.png", width: 297, festival: "Austin Film Festival", year: "2024", distinction: "Official Selection", film: "Dancing Warrior", tier: "more" },
  { file: "39-boulder-international-2025.png", width: 297, festival: "Boulder International Film Festival", year: "2025", distinction: "Official Selection", film: "Dancing Warrior", tier: "more" },
  { file: "40-sedona-international-2025.png", width: 297, festival: "Sedona International Film Festival", year: "2025", distinction: "Official Selection", film: "Dancing Warrior", tier: "more" },
  { file: "41-wild-and-scenic-2025.png", width: 297, festival: "Wild & Scenic Film Festival", year: "2025", distinction: "Official Selection", film: "Dancing Warrior", tier: "more" },
  { file: "42-crested-butte-2024.png", width: 297, festival: "Crested Butte Film Festival", year: "2024", distinction: "Official Selection", film: "Dancing Warrior", tier: "more" },
  { file: "43-port-townsend-2024.png", width: 297, festival: "Port Townsend Film Festival", year: "2024", distinction: "Official Selection", film: "Dancing Warrior", tier: "more" },
  { file: "23-catalina-2023.png", width: 292, festival: "Catalina Film Festival", year: "2023", distinction: "Official Selection", tier: "more" },
  { file: "31-nature-without-borders-2021.png", width: 297, festival: "Nature Without Borders International Film Festival", year: "2021", distinction: "Official Selection", film: "Sounding the Alarm", tier: "more" },
  { file: "32-sunset-film-festival-la-2021.png", width: 297, festival: "Sunset Film Festival Los Angeles", year: "2021", distinction: "Official Selection", film: "Sounding the Alarm", tier: "more" },
  { file: "33-international-activism-2021.png", width: 297, festival: "International Activism Film Festival", year: "2021", distinction: "Official Selection", film: "Sounding the Alarm", tier: "more" },
  { file: "34-impact-docs-awards-2021.png", width: 297, festival: "The Impact DOCS Awards", year: "2021", distinction: "Official Selection", film: "Sounding the Alarm", tier: "more" },
  { file: "30-woods-hole-selection-2020.png", width: 297, festival: "Woods Hole Film Festival", year: "2020", distinction: "Official Selection", film: "Lessons from Jeju", tier: "more" },
  { file: "37-cannes-short-2020.png", width: 297, festival: "Cannes Short Film Festival", year: "2020", distinction: "Official Selection", film: "Lessons from Jeju", tier: "more" },
  { file: "26-international-ocean-film-festival-2024.png", width: 292, festival: "International Ocean Film Festival", year: "2024", distinction: "Official Selection", tier: "more" },
];

/** One line for alt text and screen readers */
export const recognitionText = (r: Recognition) =>
  `${r.festival}${r.year ? ` ${r.year}` : ""}, ${r.distinction}${r.film ? ` — ${r.film}` : ""}`;
