/* ------------------------------------------------------------------ */
/*  Impact v2 — the Impact page at /impact; blends the first Impact page */
/*  (/impact, left as it is) with Peter's creative and copy brief,     */
/*  "Impact Section and Brand Identity Reframing" (Dec 2026).          */
/*                                                                    */
/*  Copy is Peter's, lightly fitted to the layout. Figures are only   */
/*  ones we can attribute. Things to clear before this goes public    */
/*  are marked TODO.                                                  */
/* ------------------------------------------------------------------ */

import { places as v1Places, type ImpactPlace } from "./impact";

export type Img = { src: string; alt: string; position?: string; /** Photographer, shown small under the picture */ credit?: string };

/* 01 — the opening sequence: shots that linger, one after another */
export const heroSequence: Img[] = [
  {
    src: "/images/impact/headers/amani-camera.jpg",
    alt: "A boy in a white school shirt lifts a camera to his eye as wildfire smoke rises behind him",
    position: "62% 50%",
  },
  {
    src: "/images/impact/headers/juma-red-paint.jpg",
    alt: "Juma Xipaia in the forest, a band of red paint across her eyes",
    position: "58% 45%",
  },
  {
    src: "/images/impact/headers/haenyeo-kelp.jpg",
    alt: "Two haenyeo in black wetsuits work through a bed of golden kelp",
    position: "50% 55%",
  },
  {
    src: "/images/impact/headers/lagoon-oyster-reef.jpg",
    alt: "From above, rows of oyster restoration cages in the shallows of the Indian River Lagoon",
    position: "50% 50%",
  },
];

/* 09 — the closing shot: a small boat in an immense, flooded forest */
export const closingImage: Img = {
  src: "/images/capabilities/framegrabs/global-citizen/frame-12.jpg",
  alt: "From above, a small boat crosses the flooded forest of the Amazon",
};

/* 02 — something lived in: the crew at lunch between takes in Kenya */
export const philosophyImage: Img = {
  src: "/images/work/searching-for-amani/lunch-break.jpg",
  alt: "Our crew eats lunch with the people they're filming in Kenya, chickens wandering between the chairs",
  position: "38% 50%",
};

/* 03 — the signature statement */
export const signature = [
  { id: "curious", parts: [{ text: "We make films because we're curious about the world." }] },
  {
    id: "care",
    parts: [{ text: "We stay involved because we've come to care deeply about the people we've met along the way." }],
  },
];

/* 04 — four features, each with room to build its own world */
export interface Feature {
  id: string;
  location: string;
  focus: string[];
  title: string;
  partner?: string;
  kicker: string;
  body: string[];
  /** Plain highlights, or figures with labels */
  highlightsLabel: string;
  highlights?: string[];
  figures?: { value: string; label: string }[];
  /** Where the figures come from */
  attribution?: string;
  links: { label: string; href: string }[];
  image: Img;
  secondary: Img[];
  /** The drifting gallery under the story (ar: width ÷ height, 3:2 if left out) */
  gallery?: (Img & { ar?: number })[];
  /** Background for the feature's text: the page, or a deeper tone */
  tone: "page" | "ocean" | "forest" | "dusk";
  /** Shown in the draft notice */
  note?: string;
  year: string;
  /** The project's colour in the carousel: on the light page, and on the dark */
  accent: { light: string; dark: string };
  /** The zoomed map of where the work is having its effect */
  region: Region;
  /** For the index: the place as it's named there, the issue in a few words,
   *  and a strip of frames. The coordinates (or a count of places) come from
   *  the map's markers. */
  place: string;
  issue: string;
  stills: string[];
  /** The partner's logo, shown beside "With" (h: a height class set by eye) */
  partnerLogo?: { src: string; w: number; h: number; size: string };
  /** Where the films were shown, with pictures from the night */
  screened?: { label: string; images: Img[] };
  /** The films themselves, played in the story */
  films: { title: string; videoId: string; videoHash?: string; poster?: string }[];
}

export interface Region {
  /** Centre of the view, [longitude, latitude] */
  center: [number, number];
  /** Degrees of longitude across the frame */
  span: number;
  /** Detail of the coastlines: 10m for small places (Jeju, the lagoon), 50m for big ones */
  detail: "10m" | "50m";
  /** Spacing of the graticule, in degrees */
  grid: number;
  markers: { name: string; note?: string; lon: number; lat: number; side?: "left" | "right" }[];
  /** A line traced on the map, e.g. the length of the lagoon */
  trace?: [number, number][];
  caption: string;
}

export const features: Feature[] = [
  {
    id: "searching-for-amani",
    location: "Kenya",
    focus: ["Climate change", "Conflict", "Youth empowerment"],
    title: "Searching for Amani",
    kicker: "A young journalist's search for the truth.",
    body: [
      "At thirteen years old, Simon Ali sets out to investigate his father's murder inside one of Kenya's largest wildlife conservancies. As drought tightens its grip on the region, his search for answers reveals a much larger story about land, inequality and the human consequences of a warming planet.",
      "Our Emmy-nominated feature documentary has traveled from its world premiere at the Tribeca Festival to international festivals, public television and audiences in Kenya.",
      "Through an accompanying educational initiative, students are encouraged to follow Simon's example, investigate issues affecting their own communities and discover the power of asking difficult questions.",
    ],
    highlightsLabel: "Impact highlights",
    highlights: [
      "2026 Emmy nomination",
      "Tribeca Festival world premiere",
      "PBS WORLD broadcast",
      "Educational curriculum and discussion guides",
      "Community and theatrical screenings in Kenya",
    ],
    links: [
      { label: "Explore the film", href: "https://www.searchingforamani.com/" },
      { label: "Educational resources", href: "https://www.searchingforamani.com/for-schools" },
    ],
    image: {
      src: "/images/impact/headers/amani-camera.jpg",
      alt: "A boy in a white school shirt lifts a camera to his eye as wildfire smoke rises behind him",
      position: "72% 50%",
      credit: "Nicole Gormley",
    },
    secondary: [
      {
        src: "/images/work/searching-for-amani/schoolyard.jpg",
        alt: "Students in a Kenyan schoolyard crowd around one of the crew, cheering",
      },
      {
        src: "/images/work/searching-for-amani/zebra-wildfire.jpg",
        alt: "A zebra in the bush as a wildfire burns along the ridge behind it",
      },
    ],
    tone: "page",
    year: "2024",
    accent: { light: "#bc6c25", dark: "#dda15e" },
    place: "Laikipia",
    issue: "Climate & youth voices",
    stills: [
      "/images/work/searching-for-amani/machete-portrait.jpg",
      "/images/work/searching-for-amani/zebra-wildfire.jpg",
      "/images/work/searching-for-amani/schoolyard.jpg",
      "/images/work/searching-for-amani/walking-into-smoke.jpg",
      "/images/work/searching-for-amani/headphones.jpg",
      "/images/work/searching-for-amani/hillside-crew.jpg",
    ],
    films: [{ title: "Searching for Amani", videoId: "1253683473", videoHash: "45a5822c4f" }],
    region: {
      center: [37.2, 0.1],
      span: 13,
      detail: "50m",
      grid: 2,
      markers: [{ name: "Laikipia", note: "Where Simon's story unfolds", lon: 36.8, lat: 0.35, side: "right" }],
      caption: "Laikipia County, central Kenya: the conservancy at the heart of the film, and the schools where the film comes home.",
    },
  },
  {
    id: "protect-the-amazon",
    location: "Brazil",
    focus: ["Indigenous leadership", "Forest conservation", "Climate action"],
    title: "Protect the Amazon",
    partner: "Global Citizen",
    partnerLogo: { src: "/images/brands/global-citizen.svg", w: 120, h: 46, size: "h-8" },
    kicker: "The people protecting the Amazon.",
    body: [
      "Across the Brazilian Amazon, Indigenous leaders are confronting some of the most powerful economic and political forces shaping the future of the rainforest.",
      "In the lead-up to COP30, we traveled across the region with Global Citizen to document the lives and work of the people leading that fight, including Juma Xipaia and Luene Karipuna.",
      "Their stories became part of Global Citizen Festival: Amazônia in Belém, bringing the experiences of frontline communities to an international audience at a critical moment for the future of the Amazon.",
      "The films also played at Global Citizen Live: Rio de Janeiro, carrying their voices to a festival crowd beneath Sugarloaf Mountain.",
    ],
    highlightsLabel: "Global Citizen campaign outcomes",
    figures: [
      { value: "$1B+", label: "in commitments secured" },
      { value: "4.4M", label: "actions taken worldwide" },
      { value: "31M", label: "hectares to be protected or restored" },
      { value: "18M", label: "people expected to benefit" },
    ],
    attribution:
      "Campaign-wide figures from Global Citizen's Protect the Amazon initiative, not from our films alone.",
    links: [
      {
        label: "Explore the campaign",
        href: "https://www.globalcitizen.org/en/content/global-citizen-festival-amazonia-2025-impact/",
      },
      {
        label: "Meet Luene Karipuna",
        href: "https://www.globalcitizen.org/en/video/luene-karipuna-on-protecting-her-territory/",
      },
    ],
    image: {
      src: "/images/impact/headers/juma-red-paint.jpg",
      alt: "Juma Xipaia in the forest, a band of red paint across her eyes, looking out past the camera",
      position: "55% 45%",
    },
    secondary: [
      { src: "/images/capabilities/work-hd/gc-juma.jpg", alt: "An Indigenous leader in the forest, her face painted red" },
      {
        src: "/images/capabilities/framegrabs/global-citizen/frame-07.jpg",
        alt: "An Indigenous leader in a white feather headdress",
      },
    ],
    tone: "forest",
    year: "2025",
    accent: { light: "#606c38", dark: "#a3b26a" },
    place: "The Amazon",
    issue: "Indigenous leadership",
    stills: [
      "/images/capabilities/framegrabs/global-citizen/frame-02.jpg",
      "/images/capabilities/framegrabs/global-citizen/frame-07.jpg",
      "/images/capabilities/framegrabs/global-citizen/frame-12.jpg",
      "/images/capabilities/framegrabs/global-citizen/frame-14.jpg",
      "/images/capabilities/framegrabs/global-citizen/frame-16.jpg",
      "/images/capabilities/framegrabs/global-citizen/frame-11.jpg",
    ],
    screened: {
      label: "Played at Global Citizen Live: Rio de Janeiro",
      images: [
        {
          src: "/images/impact/headers/gc-live-rio-day.jpg",
          alt: "The Global Citizen Live stage in Rio de Janeiro at golden hour, the crowd in front and Sugarloaf Mountain behind",
          position: "40% 50%",
        },
        {
          src: "/images/impact/headers/gc-live-rio-night.jpg",
          alt: "Flames rise either side of the Global Citizen Live stage at night as the crowd films on their phones",
        },
      ],
    },
    films: [
      { title: "Juma Xipaia", videoId: "1143287153", videoHash: "25c662ea41", poster: "/images/capabilities/work-hd/gc-juma.jpg" },
      {
        title: "Luene Karipuna",
        videoId: "1142262374",
        videoHash: "bfaa4207c6",
        poster: "/images/capabilities/framegrabs/global-citizen/frame-07.jpg",
      },
    ],
    region: {
      center: [-50.6, -0.6],
      span: 20,
      detail: "50m",
      grid: 4,
      markers: [
        { name: "Belém", note: "Global Citizen Festival: Amazônia", lon: -48.49, lat: -1.46, side: "right" },
        { name: "Xingu River", lon: -52.2, lat: -3.2, side: "left" },
        { name: "Oiapoque", lon: -51.83, lat: 3.84, side: "left" },
      ],
      caption: "The eastern Amazon, from the Xingu River to Belém, where the festival brought frontline voices to COP30.",
    },
  },
  {
    id: "daughter-of-the-sea",
    location: "Jeju Island, South Korea",
    focus: ["Mental health", "Cultural heritage", "Ocean connection"],
    title: "Daughter of the Sea",
    partner: "Patagonia",
    partnerLogo: { src: "/images/impact/logos/patagonia.png", w: 2330, h: 460, size: "h-[1.15rem]" },
    kicker: "Finding her way home.",
    body: [
      "When Jaeyoun Kim returns to Jeju Island after struggling with depression in Seoul, she follows her mother and grandmother into the cold waters of the Korean Strait.",
      "There, among the haenyeo, a centuries-old community of women freedivers, she begins to find her way back to herself.",
      "Created with Patagonia Films, Daughter of the Sea explores the relationship between mental health, cultural identity and our connection to the natural world. Through one woman's experience, the film opens a deeply personal conversation about belonging, healing and the importance of preserving a disappearing way of life.",
    ],
    highlightsLabel: "Areas of engagement",
    highlights: [
      "Mental health awareness",
      "Intergenerational knowledge",
      "Women's cultural heritage",
      "Ocean stewardship",
    ],
    links: [
      { label: "Explore the MPA campaign", href: "https://www.patagonia.com/marine-protected-areas.html" },
      {
        label: "Watch the film",
        href: "https://eu.patagonia.com/ee/en/stories/culture/community/daughter-of-the-sea/video-138299.html",
      },
    ],
    image: {
      src: "/images/impact/headers/haenyeo-kelp.jpg",
      alt: "Two haenyeo in black wetsuits work through a bed of golden kelp, fins up, the water blue above them",
      position: "50% 55%",
      credit: "Nicole Gormley",
    },
    secondary: [
      {
        src: "/images/case-studies/frames/patagonia/frame-15.jpg",
        alt: "An elder haenyeo in her diving hood, her face weathered by the sea",
      },
      { src: "/images/impact/banner-haenyeo.jpg", alt: "Two haenyeo among the kelp" },
    ],
    tone: "ocean",
    year: "2023",
    accent: { light: "#427aa1", dark: "#7fb0d4" },
    place: "Jeju & Mara Island",
    issue: "Ocean & mental health",
    stills: [
      "/images/case-studies/frames/patagonia/frame-16.jpg",
      "/images/case-studies/frames/patagonia/frame-12.jpg",
      "/images/case-studies/frames/patagonia/frame-15.jpg",
      "/images/case-studies/frames/patagonia/frame-02.jpg",
      "/images/case-studies/frames/patagonia/frame-07.jpg",
    ],
    films: [{ title: "Daughter of the Sea", videoId: "800663420", videoHash: "e539bdb112" }],
    region: {
      center: [126.55, 33.45],
      span: 3.4,
      detail: "10m",
      grid: 1,
      markers: [
        { name: "Jeju Island", lon: 126.53, lat: 33.38, side: "right" },
        { name: "Marado", note: "Mara Island", lon: 126.27, lat: 33.12, side: "left" },
      ],
      caption: "Jeju Island and the Korea Strait, where the haenyeo have dived for centuries.",
    },
  },
  {
    id: "light-in-the-lagoon",
    location: "Florida, United States",
    focus: ["Water quality", "Ecological restoration", "Coastal livelihoods"],
    title: "Light in the Lagoon",
    kicker: "A quieter kind of launch.",
    body: [
      "Along Florida's Space Coast, beneath the flight paths of rockets bound for orbit, a quieter experiment is underway.",
      "Oyster farmers, fishermen, marine biologists and local residents are working to restore the Indian River Lagoon, one of North America's most biologically diverse estuaries.",
      "At the heart of the story are generations of watermen passing along a lifetime of knowledge to those who will inherit these waters.",
      "Our accompanying impact campaign is being developed to connect coastal communities, educators and local decision-makers with the people, science and practical solutions shaping the lagoon's recovery.",
    ],
    highlightsLabel: "Impact initiatives in development",
    highlights: [
      "Community screenings across the lagoon's five counties",
      "Youth education and engagement",
      "Municipal and policy-focused screenings",
      "Partnerships with local conservation organizations",
      "Public engagement around water quality and restoration",
    ],
    // TODO: the project's page once it's public
    links: [],
    image: {
      src: "/images/impact/headers/lagoon-oyster-reef.jpg",
      alt: "From above, rows of oyster restoration cages sit in the shallows of the Indian River Lagoon, the Atlantic beyond the barrier island",
    },
    secondary: [
      { src: "/images/work/light-in-the-lagoon-canoe.jpg", alt: "A paddler in a red canoe on misty water" },
      {
        src: "/images/work/light-in-the-lagoon-bioluminescence.jpg",
        alt: "Bioluminescence glows blue in the lagoon at night under a distant storm",
      },
    ],
    tone: "dusk",
    year: "Coming soon",
    accent: { light: "#2f5d7e", dark: "#7fb0d4" },
    place: "Indian River Lagoon",
    issue: "Water & restoration",
    stills: [
      "/images/work/light-in-the-lagoon-aerial.jpg",
      "/images/work/light-in-the-lagoon-canoe.jpg",
      "/images/work/light-in-the-lagoon-bioluminescence.jpg",
    ],
    // Unpublished: no film to show yet
    films: [],
    region: {
      center: [-80.75, 28.05],
      span: 3.6,
      detail: "10m",
      grid: 1,
      markers: [
        { name: "Volusia", note: "The lagoon's north end", lon: -80.93, lat: 29.02, side: "left" },
        { name: "Cape Canaveral", lon: -80.6, lat: 28.39, side: "right" },
        { name: "Martin", note: "The lagoon's south end", lon: -80.22, lat: 27.2, side: "left" },
      ],
      trace: [
        [-80.93, 29.02],
        [-80.86, 28.78],
        [-80.79, 28.57],
        [-80.72, 28.36],
        [-80.64, 28.12],
        [-80.56, 27.9],
        [-80.46, 27.66],
        [-80.34, 27.45],
        [-80.22, 27.2],
      ],
      caption: "Florida's Space Coast: the Indian River Lagoon, across its five counties from Volusia to Martin.",
    },
    // Peter: keep unpublished until release schedule, title treatment, festival
    // restrictions and campaign language are cleared with Common Pictures.
    note: "Light in the Lagoon stays unpublished until cleared with Common Pictures.",
  },
];

/* 05 — our approach, five steps, each with its own photograph */
export const approach: { title: string; text: string; image: Img }[] = [
  {
    title: "Listen first.",
    text: "We spend time with the people closest to the story. We learn the history, understand the complexities and build relationships grounded in trust, curiosity and mutual respect.",
    image: {
      src: "/images/work/searching-for-amani/hillside-crew.jpg",
      alt: "Our crew sits in the grass on a Kenyan hillside, talking with the people they're filming",
    },
  },
  {
    title: "Find the human story.",
    text: "Behind every statistic, scientific discovery or environmental challenge are people navigating its consequences. We follow their experiences, allowing audiences to discover the larger story through their lives.",
    image: {
      src: "/images/case-studies/frames/patagonia/frame-15.jpg",
      alt: "An elder haenyeo in her diving hood on Jeju",
    },
  },
  {
    title: "Bring people together.",
    text: "We connect scientists, educators, community leaders, philanthropists, brands and nonprofit organizations around shared objectives, combining their expertise with our experience as filmmakers.",
    image: {
      src: "/images/capabilities/global-reach-hd.jpg",
      alt: "Young men in Kenya gather round a camera to see the shot",
    },
  },
  {
    title: "Find the right audience.",
    text: "From international film festivals and broadcast television to classrooms, community screenings and digital platforms, we develop distribution strategies tailored to the people each story needs to reach.",
    image: {
      src: "/images/bts-hd/bts-13.jpg",
      alt: "Our crew filming at night on a busy city street",
    },
  },
  {
    title: "Create opportunities for action.",
    text: "We work with our partners to develop educational resources, public engagement campaigns, fundraising initiatives and tangible opportunities for audiences to participate in the work. Together, we establish clear objectives and evaluate what happens along the way.",
    image: {
      src: "/images/work/searching-for-amani/schoolyard.jpg",
      alt: "Students in a Kenyan schoolyard with one of our crew",
    },
  },
];

/* 06 — areas of focus */
export const focusAreas: { title: string; text: string; projects: string; image: Img }[] = [
  {
    title: "Climate & conservation",
    text: "Following the people protecting and restoring the ecosystems we depend on.",
    projects: "Global Citizen · Protect the Amazon",
    image: {
      src: "/images/capabilities/framegrabs/global-citizen/frame-11.jpg",
      alt: "A man scoops river water at sunset, the sun low behind him",
    },
  },
  {
    title: "Oceans & freshwater",
    text: "Exploring the waterways that sustain communities, shape cultures and connect life across the planet.",
    projects: "Light in the Lagoon · Rivers Are Life",
    image: { src: "/images/work/light-in-the-lagoon-aerial.jpg", alt: "The Indian River Lagoon from above" },
  },
  {
    title: "Indigenous & ancestral knowledge",
    text: "Documenting living cultures, intergenerational wisdom and traditions of stewardship developed over centuries.",
    projects: "Dancing Warrior · Protect the Amazon",
    image: {
      src: "/images/decks/dancing-warrior/frames/frame-01.jpg",
      alt: "A Lakota elder and his granddaughter lean together",
      position: "70% 40%",
    },
  },
  {
    title: "Science & innovation",
    text: "Meeting the people rethinking how we produce energy, grow food, build cities and use resources.",
    // TODO: imagery from Tesla, Artemyn, Canva or Angeleno Group
    projects: "Tesla · Artemyn · Canva · Angeleno Group",
    image: { src: "/images/capabilities/work-hd/crusoe-ai.jpg", alt: "Rows of solar panels under a summer sky" },
  },
  {
    title: "Social justice & human rights",
    text: "Examining the human consequences of inequality, displacement and conflict.",
    // TODO: a still from Blood on the Wall (our file of that name holds another film's poster)
    projects: "Blood on the Wall",
    image: {
      src: "/images/capabilities/filmtv-hd/torn-apart.jpg",
      alt: "A mother holds her child close",
      position: "18% 50%",
    },
  },
  {
    title: "Youth & future generations",
    text: "Following young people as they challenge assumptions and begin shaping the world they will inherit.",
    projects: "Searching for Amani",
    image: {
      src: "/images/work/searching-for-amani/headphones.jpg",
      alt: "A young woman in headphones smiles at her laptop",
      position: "50% 30%",
    },
  },
];

/* 07 — what we do */
export const capabilities: { title: string; items: string[] }[] = [
  {
    title: "Creative development",
    items: ["Story research and development", "Impact strategy", "Original concepts and series development", "Creative campaign development"],
  },
  {
    title: "Film production",
    items: [
      "Feature documentaries",
      "Short films and original series",
      "Branded entertainment",
      "Social-first storytelling",
      "International production and post-production",
    ],
  },
  {
    title: "Audience engagement",
    items: ["Educational resources", "Community screenings", "Live events and activations", "Strategic partnerships", "Public engagement campaigns"],
  },
  {
    title: "Distribution & measurement",
    items: [
      "Festival and broadcast strategy",
      "Digital and social distribution",
      "Paid media and connected television",
      "Audience research and social listening",
      "Campaign performance and impact reporting",
    ],
  },
];

/* 08 — in good company. TODO: logos for National Wildlife Federation, PBS
   WORLD and Banco do Brasil; confirm permissions and the nature of each
   relationship (production client vs broadcast or distribution partner). */
export const partnerLogos: { name: string; src: string; w: number; h: number; size: string }[] = [
  // size: the logo's height, set by eye so each reads at the same weight
  { name: "Patagonia", src: "/images/impact/logos/patagonia.png", w: 2330, h: 460, size: "h-6 md:h-7" },
  { name: "Global Citizen", src: "/images/brands/global-citizen.svg", w: 200, h: 60, size: "h-10 md:h-12" },
  {
    name: "Conservation International",
    src: "/images/impact/logos/conservation-international.png",
    w: 1152,
    h: 369,
    size: "h-9 md:h-11",
  },
  { name: "National Geographic", src: "/images/clients/national-geographic.png", w: 1280, h: 380, size: "h-9 md:h-10" },
  { name: "Mastercard", src: "/images/clients/mastercard.png", w: 1280, h: 995, size: "h-12 md:h-14" },
  { name: "Rivers Are Life", src: "/images/case-studies/logos/rivers-are-life.png", w: 378, h: 160, size: "h-10 md:h-12" },
  { name: "Canva", src: "/images/brands/canva.svg", w: 200, h: 60, size: "h-9 md:h-10" },
];

/* The places on the globe; the four stories' places open their story */
const amazonPlaces: ImpactPlace[] = [
  { name: "Belém, Brazil", film: "Protect the Amazon", lat: -1.46, lng: -48.49, side: "left" },
  { name: "Oiapoque, Brazil", film: "Protect the Amazon", lat: 3.84, lng: -51.83, side: "right" },
  { name: "Rio de Janeiro, Brazil", film: "Protect the Amazon", lat: -22.91, lng: -43.17, side: "right" },
];

/* Only the four stories' places are on the globe; each opens its story */
const storyHref: Record<string, string> = {
  "Searching for Amani": "#story-searching-for-amani",
  "Protect the Amazon": "#story-protect-the-amazon",
  "Daughter of the Sea": "#story-daughter-of-the-sea",
  "Light in the Lagoon": "#story-light-in-the-lagoon",
};

export const archivePlaces: ImpactPlace[] = [...v1Places, ...amazonPlaces]
  .filter((p) => storyHref[p.film])
  .map((p) => ({ ...p, href: storyHref[p.film] }));
