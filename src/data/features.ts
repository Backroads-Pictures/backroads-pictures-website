/* Stand-alone film pages for our biggest projects.
 * A project in projects.json with `"featurePage": true` opens /work/[slug],
 * which renders the matching entry here instead of the plain project page. */

export interface FeatureImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface FeatureFilm {
  slug: string;
  /** How the title breaks across lines in the page heading */
  titleLines: string[];
  eyebrow: string;
  /** The one-paragraph pitch under the title */
  logline: string;
  /** Still shown in the player before the trailer plays */
  trailerPoster: string;
  trailerLabel: string;
  /** The headline laurel next to the title */
  topLaurel: FeatureImage;
  /** The rest of the festival run (the row hides when empty) */
  laurels: FeatureImage[];
  /** One word or phrase set very large, with a line above and a paragraph under it */
  meaning: { label: string; word: string; text: string };
  synopsisLabel: string;
  synopsis: string;
  stillsLabel: string;
  stillsCredit?: string;
  /** Photo rows: one image runs full width, two or more share a row at matched heights */
  stills: FeatureImage[][];
  credits: { role: string; name: string }[];
}

const laurel = (file: string, width: number, alt: string): FeatureImage => ({
  src: `/images/laurels/${file}`,
  width,
  height: 192,
  alt,
});

const still = (name: string, width: number, height: number, alt: string): FeatureImage => ({
  src: `/images/work/searching-for-amani/${name}.jpg`,
  width,
  height,
  alt,
});

const mmStill = (name: string, height: number, alt: string, width = 2400): FeatureImage => ({
  src: `/images/work/moving-mountains/${name}.jpg`,
  width,
  height,
  alt,
});

const dwFrame = (n: number, alt: string, width = 3072, height = 1620): FeatureImage => ({
  src: `/images/decks/dancing-warrior/frames/frame-0${n}.jpg`,
  width,
  height,
  alt,
});

export const features: FeatureFilm[] = [
  {
    slug: "searching-for-amani",
    titleLines: ["Searching for", "Amani"],
    eyebrow: "A Backroads Original · Feature documentary",
    logline:
      "A 13-year-old aspiring journalist investigates his father’s mysterious murder within the boundaries of one of Kenya’s largest wildlife conservancies. As a ravaging drought encroaches, his quest to find the killer shifts, and an activist is born as the collateral damage of a warming world is revealed.",
    trailerPoster:
      "https://i.vimeocdn.com/video/2235247150-263d7eb39fd5cb789f792a175638a680b6cf69bb16a1ea6740b3c5599cdd74be-d_1280?region=us",
    trailerLabel: "Official trailer",
    topLaurel: laurel(
      "01-emmy-nominee-2026.png",
      836,
      "Emmy Nominee 2026, Outstanding Social Issue Documentary",
    ),
    laurels: [
      laurel("03-tribeca-maysles-award-2024.png", 317, "Tribeca Festival 2024, Albert Maysles Award for Best New Documentary Director"),
      laurel("04-raindance-best-doc-2024.png", 298, "Raindance Film Festival 2024, Winner Best Documentary Feature"),
      laurel("07-kendal-best-environment-2024.png", 309, "Kendal Mountain Festival 2024, Winner Best Environment Film"),
      laurel("25-dokumentale-documentary-award-2024.png", 343, "Dokumentale 2024 Documentary Award"),
      laurel("06-jackson-wild-finalist-2024.png", 262, "Jackson Wild Finalist 2024"),
      laurel("13-tribeca-selection-2024.png", 338, "Tribeca Festival 2024 Official Selection"),
    ],
    meaning: {
      label: "Swahili · Peace",
      word: "Amani",
      text: "Amani in Swahili translates to Peace. It was the last word Simon’s father said before he was shot. It is Simon’s greatest wish for the region.",
    },
    synopsisLabel: "Short synopsis",
    synopsis:
      "Searching for Amani, a character-driven coming-of-age story set to the backdrop of a climate crisis, follows thirteen-year-old aspiring journalist, Simon Ali, as he uncovers the mystery surrounding his father’s murder. Simon’s father was killed in 2019, while working as a nature guide in Laikipia’s largest wildlife conservancy. Over the course of three years, Simon searches for the answers his family seeks. As a devastating drought rages through Sub-Saharan Africa, conflict erupts and the collateral damage of a warming world is revealed as he begins to fully understand the forces that led to his father’s death.",
    stillsLabel: "From the field",
    stillsCredit: "Photographs by Nicole Gormley",
    stills: [
      [still("zebra-wildfire", 1942, 1295, "A zebra stands in the bush as a wildfire burns along the ridge behind it")],
      [
        still("machete-portrait", 2400, 1600, "Black-and-white portrait of a young man holding a machete across his shoulders"),
        still("beaded-collar", 2400, 1601, "A woman in a red shuka and a beaded collar, the dry plain behind her"),
      ],
      [still("walking-into-smoke", 2058, 1372, "A sound recordist and a young man walk across dry grass as smoke rises behind them")],
      [
        still("hillside-crew", 2200, 1467, "Filmmakers and two boys talk on a hillside of felled trees"),
        still("safari-truck", 2400, 1600, "Crew and cast share a handshake in the back of a safari truck"),
      ],
      [still("schoolyard", 2236, 1491, "A sound recordist strikes a pose with waving schoolchildren")],
      [
        still("lunch-break", 2400, 1609, "The crew eats lunch on plastic chairs while chickens wander past"),
        still("headphones", 1067, 1600, "A crew member in headphones smiles while monitoring sound"),
      ],
    ],
    credits: [
      { role: "Directed by", name: "Debra Aroko & Nicole Gormley" },
      { role: "Produced by", name: "Backroads Pictures" },
      { role: "World premiere", name: "Tribeca Festival 2024" },
      { role: "Broadcast", name: "PBS WORLD (Doc World)\nAl Jazeera Witness" },
    ],
  },
  {
    slug: "dancing-warrior",
    titleLines: ["Dancing Warrior"],
    eyebrow: "A Backroads Original · Short documentary",
    logline:
      "A Mountainfilm world premiere following Lakota youth and the intergenerational traditions of Indigenous horse relay racing.",
    trailerPoster: "/images/decks/dancing-warrior/hero.jpg",
    trailerLabel: "Official trailer",
    topLaurel: laurel("10-mountainfilm-2024.png", 254, "Mountainfilm 2024 Official Selection"),
    laurels: [
      laurel("38-austin-film-festival-2024.png", 297, "Austin Film Festival 2024 Official Selection"),
      laurel("39-boulder-international-2025.png", 297, "Boulder International Film Festival 2025 Official Selection"),
      laurel("40-sedona-international-2025.png", 297, "Sedona International Film Festival 2025 Official Selection"),
      laurel("41-wild-and-scenic-2025.png", 297, "Wild & Scenic Film Festival 2025 Official Selection"),
      laurel("18-lookout-wild-2025.png", 287, "Lookout Wild Film Festival 2025 Official Selection"),
      laurel("42-crested-butte-2024.png", 297, "Crested Butte Film Festival 2024 Official Selection"),
      laurel("43-port-townsend-2024.png", 297, "Port Townsend Film Festival 2024 Official Selection"),
    ],
    meaning: {
      label: "Pine Ridge Indian Reservation · South Dakota",
      word: "Indian Relay",
      text: "A bareback, multi-horse relay with roots in warrior culture. On Pine Ridge it has become a source of identity and hope for Native youth, and for the Dancing Warrior team it is about something bigger than sport: mentorship, cultural preservation, and a reason to believe in the future.",
    },
    synopsisLabel: "Synopsis",
    synopsis:
      "On windswept hills surrounded by the bluffs of the Lakota Badlands sits the Pine Ridge Indian Reservation. For the native youth, living here can be a struggle – the teen suicide rate is among the highest in the country.\n\nBut many have found hope and purpose in the traditional sport of horse racing known as ‘Indian Relay.’ We follow one teen racing team, named Dancing Warrior, who come together to compete and support each other as they face the challenges of life on the reservation.\n\nWitness the coming-of-age story of Lakota teens, as they find strength in tradition and passion in competition.",
    stillsLabel: "Stills from the film",
    stills: [
      [dwFrame(9, "Riders change horses mid-race in a cloud of dust")],
      [
        dwFrame(1, "An elder and a teenage girl lean together beside a pickup at the track"),
        dwFrame(2, "Young riders on horseback on the open prairie", 2048, 1080),
      ],
      [dwFrame(6, "A rider and horse in silhouette against the sunset on a grassy ridge")],
      [
        dwFrame(5, "Close-up of a young rider’s face in evening light"),
        dwFrame(7, "A young rider rests her face against her horse"),
      ],
      [
        dwFrame(3, "A grey horse in golden light, more horses behind it"),
        dwFrame(4, "Hands on a lead rope against the setting sun"),
      ],
      [dwFrame(8, "Three riders sit on a truck tailgate under a dusk sky")],
    ],
    credits: [
      { role: "Directed by", name: "Peter Goetz & Rachel McDonald" },
      { role: "Cinematography", name: "Amado Parame Stachenfeld" },
      { role: "Produced by", name: "Backroads Pictures" },
      { role: "World premiere", name: "Mountainfilm 2024" },
    ],
  },
  {
    slug: "moving-mountains",
    titleLines: ["Moving Mountains"],
    eyebrow: "A Backroads Original · Short documentary",
    logline:
      "An intimate exploration of one young man’s journey from Oklahoma to Hawaii, finding healing through big wave surfing.",
    trailerPoster: "/images/work/moving-mountains/shoreline-trees.jpg",
    trailerLabel: "Official trailer",
    topLaurel: laurel("09-5point-hayden-kennedy-2024.png", 320, "5Point Adventure Film Festival 2024, Hayden Kennedy Award"),
    laurels: [
      laurel("22-pan-african-2026.png", 296, "Pan African Film Festival 2026 Official Selection"),
      laurel("19-american-black-film-festival-2025.png", 429, "American Black Film Festival 2025 Official Selection"),
      laurel("21-newport-beach-2025.png", 260, "Newport Beach Film Festival 2025 Official Selection"),
      laurel("20-micheaux-2025.png", 334, "Micheaux Film Festival 2025 Official Selection"),
      laurel("18-lookout-wild-2025.png", 287, "Lookout Wild Film Festival 2025 Official Selection"),
      laurel("15-kendal-selection-2024.png", 310, "Kendal Mountain Festival 2024 Official Selection"),
      laurel("12-uninterrupted-2024.png", 430, "Uninterrupted Film Festival 2024 Official Selection"),
    ],
    meaning: {
      label: "From Oklahoma to the North Shore",
      word: "Anchor",
      text: "Tre’lan’s story challenges the narrative of who belongs in outdoor spaces and extreme sports. His journey from Oklahoma to Hawaii’s big wave lineups is a testament to the healing power of nature, and a reminder that transformation is possible even when the odds are stacked against you.",
    },
    synopsisLabel: "Short synopsis",
    synopsis:
      "A young, Black man from Tulsa, Oklahoma, Tre’lan seeks a new life and travels to a remote island of Hawaii, where he finds peace, for the first time, through connection to nature, and finds meaning, through a newfound love of the ocean and big wave surfing. What seems a pointless pursuit to most, now serves as his anchor in all of life’s challenges.",
    stillsLabel: "Stills from the film",
    stills: [
      [mmStill("wave-ride", 1348, "Tre’lan drops down the face of a breaking wave")],
      [
        mmStill("smile-in-the-water", 1351, "Tre’lan smiles as he sits on his board in the water"),
        mmStill("eyes-closed", 1080, "Close-up of Tre’lan with his eyes closed", 1920),
      ],
      [mmStill("na-pali-cliffs", 1347, "Green, fluted sea cliffs drop to the ocean")],
      [
        mmStill("aerial-paddle", 1298, "From above, a surfer paddles a red board across deep blue water"),
        mmStill("spray", 1299, "Tre’lan rides inside a wave through the spray"),
      ],
      [
        mmStill("under-the-wave", 1298, "Underwater, a surfer ducks his board beneath a breaking wave"),
        mmStill("paddling-out", 1349, "A surfer paddles out below a green headland"),
      ],
      [
        mmStill("dusk-friends", 1345, "Friends sit together on the shore at dusk"),
        mmStill("collage", 1299, "A collage of Tre’lan among flowers, planets and portraits"),
      ],
    ],
    credits: [
      { role: "Directed by", name: "Jessa Williams" },
      { role: "Produced by", name: "Jessa Williams & Peter Goetz" },
      { role: "Featuring", name: "Tre’lan Michael" },
      { role: "Award", name: "Hayden Kennedy Award\n5Point Adventure Film Festival 2024" },
    ],
  },
];

export const getFeature = (slug: string) => features.find((f) => f.slug === slug);
