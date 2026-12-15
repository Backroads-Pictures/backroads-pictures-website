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
    laurels: [],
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
];

export const getFeature = (slug: string) => features.find((f) => f.slug === slug);
