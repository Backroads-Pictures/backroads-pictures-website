/* ------------------------------------------------------------------ */
/*  /impact — the films we've made and the campaigns they joined.      */
/*  DRAFT: the page is hidden (noindex, not in the nav or sitemap)     */
/*  while we build it out. Facts here come from the case studies and  */
/*  film pages; anything still to confirm is marked TODO.              */
/* ------------------------------------------------------------------ */

import { caseStudies, type Metric } from "./caseStudies";

export interface ImpactAction {
  /** What the button says, e.g. "Find an ocean group near you" */
  label: string;
  href: string;
}

export interface ImpactCampaign {
  /** The issue, in a few words: shown as the small label */
  issue: string;
  place: string;
  film: string;
  /** Who the film and campaign were made with */
  partner?: string;
  image: string;
  imageAlt: string;
  /** CSS object-position for the photo, when its subject sits off-centre */
  imagePosition?: string;
  /** One or two lines in the film's own terms: who and where */
  story: string;
  /** What the film helped move. Leave out until it's confirmed. */
  outcome?: string;
  numbers?: { value: string; label: string }[];
  /** The partner's own call to action. Missing = still to find. */
  act?: ImpactAction;
  /** Our film or case-study page */
  watch: string;
  year: string;
  /** Frames for the index's contact strip, in order */
  stills: string[];
}

export const campaigns: ImpactCampaign[] = [
  {
    issue: "Climate & youth voices",
    place: "Laikipia, Kenya",
    film: "Searching for Amani",
    image: "/images/work/searching-for-amani/zebra-wildfire.jpg",
    imageAlt: "A zebra stands in the bush as a wildfire burns along the ridge behind it",
    story:
      "Emmy-nominated: thirteen-year-old Simon Ali sets out to find who killed his father in one of Kenya's largest wildlife conservancies, and as drought closes in, an activist is born.",
    // From the Amani Storytelling Network deck (Alison, Dec 2026).
    // TODO: confirm where the pilot and rollout stand before publishing.
    outcome:
      "Now the film goes home. The Amani Storytelling Network takes a mobile cinema to Kenyan schools and hands students phones to tell their own stories, starting where Simon's began.",
    numbers: [
      { value: "Emmy", label: "Nominee, Outstanding Social Issue Documentary" },
      { value: "10", label: "Schools across Kenya, the network's first goal" },
      { value: "300+", label: "Young storytellers it sets out to train" },
    ],
    act: { label: "Visit Searching for Amani", href: "https://www.searchingforamani.com/" },
    watch: "/work/searching-for-amani",
    year: "2024",
    stills: [
      "/images/work/searching-for-amani/zebra-wildfire.jpg",
      "/images/work/searching-for-amani/machete-portrait.jpg",
      "/images/work/searching-for-amani/schoolyard.jpg",
      "/images/work/searching-for-amani/walking-into-smoke.jpg",
      "/images/work/searching-for-amani/headphones.jpg",
      "/images/work/searching-for-amani/hillside-crew.jpg",
    ],
  },
  {
    issue: "Ocean protection",
    place: "Jeju & Mara Island, South Korea",
    film: "Daughter of the Sea",
    partner: "Patagonia",
    image: "/images/case-studies/frames/patagonia/frame-02.jpg",
    imageAlt: "Haenyeo divers and supporters march with pink banners for marine protection on Jeju",
    story:
      "A woman leaves corporate Seoul and returns to Mara Island to dive with the haenyeo, as her mother and grandmother did, and finds the sea she grew up in under threat.",
    outcome:
      "The campaign helped gather hundreds of thousands of petition signatures and contributed directly to five marine protected areas passed in South Korea.",
    numbers: [
      { value: "5", label: "Marine protected areas passed" },
      { value: "5M+", label: "Views across four films" },
    ],
    act: { label: "Find an ocean group near you", href: "https://www.patagonia.com/actionworks/" },
    watch: "/case-studies/patagonia",
    year: "2023",
    stills: [
      "/images/case-studies/frames/patagonia/frame-03.jpg",
      "/images/case-studies/frames/patagonia/frame-12.jpg",
      "/images/case-studies/frames/patagonia/frame-15.jpg",
      "/images/case-studies/frames/patagonia/frame-02.jpg",
      "/images/case-studies/frames/patagonia/frame-16.jpg",
      "/images/case-studies/frames/patagonia/frame-07.jpg",
    ],
  },
  {
    issue: "Indigenous forest guardianship",
    place: "South Sorong, Indonesia",
    film: "Children of Papua",
    partner: "Conservation International",
    image: "/images/work/children-of-papua-cover.jpg",
    // The title is in the right of the frame
    imagePosition: "right center",
    imageAlt: "Elders walking through the forest in South Sorong",
    story:
      "Three Indigenous Papuans on what it means to inherit a living forest, to protect it as their ancestors did, and to pass it on. Made with Studio Birthplace.",
    act: { label: "Support Conservation International", href: "https://www.conservation.org/" },
    watch: "/work/children-of-papua",
    year: "2026",
    stills: [
      "/images/work/children-of-papua-cover.jpg",
      "/images/capabilities/work-hd/ci-west-papua.jpg",
    ],
  },
  {
    issue: "Forest restoration",
    place: "Colombia, Mexico, Portugal, Cambodia & the Philippines",
    film: "Priceless Planet",
    partner: "Conservation International & Mastercard",
    image: "/images/case-studies/frames/ci/frame-08.jpg",
    imageAlt: "A restoration worker smiles as she lifts a young seedling",
    story:
      "The people restoring forests on the ground, from the Arhuaco of Colombia's Sierra Nevada to the flooded forests of Cambodia's Tonle Sap.",
    numbers: [{ value: "100M", label: "Trees: the coalition's restoration goal" }],
    act: {
      label: "See the restoration projects",
      href: "https://www.mastercard.com/europe/en/for-the-world/planet/priceless-planet/restoration-projects.html",
    },
    watch: "/case-studies/conservation-international",
    year: "2023",
    stills: [
      "/images/case-studies/frames/ci/frame-08.jpg",
      "/images/case-studies/frames/ci/frame-05.jpg",
      "/images/case-studies/frames/ci/frame-11.jpg",
      "/images/case-studies/frames/ci/frame-06.jpg",
      "/images/case-studies/frames/ci/frame-10.jpg",
      "/images/case-studies/frames/ci/frame-13.jpg",
    ],
  },
  {
    issue: "Climate & community",
    place: "Ten countries, from Kenya to Guatemala",
    film: "Verra Impact Films",
    partner: "Verra",
    image: "/images/case-studies/verra-guatemala.jpg",
    imageAlt: "A Verra impact film on Guatemala's Caribbean coast",
    story:
      "The people behind certified climate and community projects: the developers, scientists and families who live with the results. There is a story behind every credit.",
    numbers: [
      { value: "20M+", label: "Tonnes of verified CO₂e reduced or avoided by the projects on screen" },
      { value: "9M+", label: "Community members and farmers those projects reach" },
    ],
    act: { label: "See how projects are certified", href: "https://verra.org/" },
    watch: "/case-studies/verra",
    year: "2024–25",
    stills: [
      "/images/case-studies/verra-guatemala.jpg",
    ],
  },
  {
    issue: "Clean rivers",
    place: "Baltimore, Maryland",
    film: "Mr. Trash Wheel",
    partner: "Rivers Are Life",
    image:
      "https://i.vimeocdn.com/video/1877296188-fefe269be4477d78c9c7d6746780ad70d16222fac6e8e0a1cea7559ec86a2758-d_1280?region=us",
    imageAlt: "Mr. Trash Wheel in Baltimore Harbor",
    story:
      "A water- and solar-powered wheel that pulls trash out of the harbor before it reaches the sea, and the city that came to love it.",
    act: { label: "Support the Trash Wheel family", href: "https://www.mrtrashwheel.com/" },
    watch: "/work/mr-trash-wheel",
    year: "2024",
    stills: [
      "https://i.vimeocdn.com/video/1877296188-fefe269be4477d78c9c7d6746780ad70d16222fac6e8e0a1cea7559ec86a2758-d_1280?region=us",
    ],
  },
  {
    issue: "Indigenous culture & youth",
    place: "Lakota lands, South Dakota",
    film: "Dancing Warrior",
    image: "/images/decks/dancing-warrior/frames/frame-03.jpg",
    imageAlt: "A grey horse in golden light, more horses behind it",
    story:
      "Lakota youth and the intergenerational tradition of Indigenous horse relay racing, carried from elders to the next generation of riders.",
    // TODO: a partner for youth and cultural programs
    watch: "/work/dancing-warrior",
    year: "2024",
    stills: [
      "/images/decks/dancing-warrior/frames/frame-01.jpg",
      "/images/decks/dancing-warrior/frames/frame-02.jpg",
      "/images/decks/dancing-warrior/frames/frame-03.jpg",
      "/images/decks/dancing-warrior/frames/frame-04.jpg",
      "/images/decks/dancing-warrior/frames/frame-05.jpg",
      "/images/decks/dancing-warrior/frames/frame-06.jpg",
    ],
  },
  {
    issue: "Mental health & the outdoors",
    place: "Tulsa, Oklahoma to Hawaiʻi",
    film: "Moving Mountains",
    image: "/images/work/moving-mountains/shoreline-trees.jpg",
    imageAlt: "Tre'lan on the shoreline beneath the trees",
    story:
      "Tre'lan leaves Tulsa for a remote island in Hawaiʻi and finds, in big-wave surfing, an anchor for everything life throws at him.",
    // TODO: a partner for youth mental health and access to the outdoors
    watch: "/work/moving-mountains",
    year: "2025",
    stills: [
      "/images/work/moving-mountains/wave-ride.jpg",
      "/images/work/moving-mountains/paddling-out.jpg",
      "/images/work/moving-mountains/shoreline-trees.jpg",
      "/images/work/moving-mountains/smile-in-the-water.jpg",
      "/images/work/moving-mountains/na-pali-cliffs.jpg",
      "/images/work/moving-mountains/dusk-friends.jpg",
    ],
  },
];

/* Next up: shown on its own, above the list, until it's announced */
export const upcoming = {
  label: "Announcing January 2027",
  film: "Light in the Lagoon",
  place: "Indian River Lagoon, Florida",
  image: "/images/work/light-in-the-lagoon-bioluminescence.jpg",
  imageAlt: "Bioluminescence glows blue in a boat's wake on the Indian River Lagoon at night",
  stills: [
    {
      src: "/images/work/light-in-the-lagoon-aerial.jpg",
      alt: "Mangrove islands and winding channels of the lagoon at dusk, from above",
    },
    {
      src: "/images/work/light-in-the-lagoon-canoe.jpg",
      alt: "A researcher in a red canoe on a misty spring at dawn",
    },
  ],
  story:
    "From rocket launches to oyster reefs: the watermen, scientists and dreamers staking their lives on Florida's Indian River Lagoon, 150 miles of one of North America's most biodiverse estuaries, and proof that when science, industry and community pull together, a dying lagoon can come back.",
  // From the film's credits; the campaign itself is announced with the film
  impact: "Impact campaign with Carrot Impact and MATR Labs",
  // From the original IRL impact pitch (Alison, Dec 2026), its thoughtstarters
  // rather than a final plan. TODO: check against Peter's latest deck.
  campaign: [
    { title: "Five counties", text: "A year-long social campaign across the lagoon, from Volusia to Martin County." },
    { title: "15 towns", text: "A screening tour with the filmmakers, the people on screen and local conservationists." },
    { title: "The book", text: "A coffee table book whose proceeds go to restoration, research and outreach." },
    { title: "Manatees", text: "Funding for manatee rescue with Brevard Zoo and the Save the Manatee Foundation." },
    { title: "Clams & oysters", text: "Shellfish seeding with the University of Florida: filtering the water, storing carbon." },
    { title: "River Kidz", text: "Young advocates taking the lagoon to their classrooms and town halls." },
  ],
};

/* Tags on the globe: the places our films have worked. `side` puts the tag
   to the left or right of its dot so neighbours don't collide. */
export interface ImpactPlace {
  name: string;
  film: string;
  lat: number;
  lng: number;
  side?: "left" | "right";
  /** Where a click on the place goes: its film's card on this page */
  href?: string;
}

/** The id of a film's card on the page, e.g. "campaign-searching-for-amani" */
export function campaignId(film: string) {
  return `campaign-${film
    .toLowerCase()
    .normalize("NFD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")}`;
}

const placeList: ImpactPlace[] = [
  { name: "Laikipia, Kenya", film: "Searching for Amani", lat: 0.3, lng: 36.9 },
  { name: "Jeju, South Korea", film: "Daughter of the Sea", lat: 33.2, lng: 126.3 },
  { name: "South Sorong, Indonesia", film: "Children of Papua", lat: -1.6, lng: 131.8 },
  { name: "Sierra Nevada, Colombia", film: "Priceless Planet", lat: 10.9, lng: -73.8 },
  { name: "Oaxaca, Mexico", film: "Priceless Planet", lat: 16.2, lng: -96.6, side: "left" },
  { name: "Portugal", film: "Priceless Planet", lat: 39.6, lng: -8.2, side: "left" },
  { name: "Tonle Sap, Cambodia", film: "Priceless Planet", lat: 12.9, lng: 104.1, side: "left" },
  { name: "Palawan, Philippines", film: "Priceless Planet", lat: 9.8, lng: 118.7 },
  { name: "Senegal", film: "Verra Impact Films", lat: 14.5, lng: -16.2, side: "left" },
  { name: "Caribbean Guatemala", film: "Verra Impact Films", lat: 15.7, lng: -88.6 },
  { name: "Indus Delta, Pakistan", film: "Verra Impact Films", lat: 24.2, lng: 67.6 },
  { name: "Baltimore, Maryland", film: "Mr. Trash Wheel", lat: 39.3, lng: -76.6 },
  { name: "Indian River Lagoon, Florida", film: "Light in the Lagoon", lat: 28.1, lng: -80.6 },
  { name: "Lakota lands, South Dakota", film: "Dancing Warrior", lat: 43.2, lng: -102.5, side: "left" },
  { name: "Kauaʻi, Hawaiʻi", film: "Moving Mountains", lat: 22.1, lng: -159.5 },
];

export const places: ImpactPlace[] = placeList.map((p) => ({
  ...p,
  href: campaigns.some((c) => c.film === p.film)
    ? `#${campaignId(p.film)}`
    : p.film === upcoming.film
      ? "#upcoming"
      : undefined,
}));


/* What we'll report each year (see the giving section). Values stay empty until
   we've measured them; the page shows them as "In progress". */
export const commitments: { label: string; value?: string; detail: string }[] = [
  {
    label: "Given to our partners",
    detail:
      "A share of every production goes straight to the organizations we film with, the people whose work we've seen up close.",
  },
  {
    label: "Production footprint measured",
    detail:
      "Every shoot tracked with an industry calculator, from flights and car rides to the servers rendering our edits, then cut where we can.",
  },
  {
    label: "Acres protected & restored",
    detail:
      "Land and water our giving helps protect or restore, counted by our partners and only once it's verified on the ground.",
  },
];

/* ------------------------------------------------------------------ */
/*  Key numbers, revealed word by word under the banner.               */
/* ------------------------------------------------------------------ */

/* "5M+" → 5,000,000; "165K" → 165,000 */
function parseCount(value: string) {
  const m = value.replace(/,/g, "").match(/^([\d.]+)\s*([KMB])?/i);
  if (!m) return 0;
  const scale = { K: 1e3, M: 1e6, B: 1e9 }[(m[2] ?? "").toUpperCase() as "K" | "M" | "B"] ?? 1;
  return parseFloat(m[1]) * scale;
}

function formatCount(n: number) {
  if (n >= 1e6) return `${+(n / 1e6).toFixed(1)}M`;
  if (n >= 1e3) return `${Math.round(n / 1e3)}K`;
  return `${n}`;
}

/* A case study's views: its combined figure when it has one, otherwise the sum of
   its per-platform figures, so nothing is counted twice */
function viewsOf(metrics: Metric[]) {
  const views = metrics.filter((m) => /views/i.test(m.label));
  const combined = views.find((m) => /combined/i.test(m.label));
  return combined ? [combined] : views;
}

/** Views across every case study, totalled from their own metrics */
export const totalViews = (() => {
  const counted = caseStudies.flatMap((c) => viewsOf(c.metrics));
  const total = counted.reduce((n, m) => n + parseCount(m.value), 0);
  return formatCount(total) + (counted.some((m) => m.value.includes("+")) ? "+" : "");
})();

const mpas =
  caseStudies.find((c) => c.slug === "patagonia")?.metrics.find((m) => /marine protected/i.test(m.label))?.value ?? "5";

/* Each line reveals as it scrolls up; `em` parts are the numbers. Keep
   punctuation inside or outside a part, never split across one. */
export type KeyLinePart = { text: string; em?: boolean };

export const keyLines: { id: string; parts: KeyLinePart[]; pending?: boolean }[] = [
  {
    id: "mpas",
    parts: [
      { text: mpas, em: true },
      {
        text: " marine protected areas passed in South Korea, helped by our films for Patagonia.",
      },
    ],
  },
  {
    // TODO: swap for a result once the campaign is running
    id: "lagoon",
    parts: [
      { text: "15 towns", em: true },
      { text: " along Florida's Indian River Lagoon, on the screening tour planned with Light in the Lagoon." },
    ],
  },
  {
    // TODO: our own giving, once we've measured it (see `commitments`)
    id: "ours",
    pending: true,
    parts: [
      { text: "Our own", em: true },
      { text: " giving, to the partners we film with. Counted here soon." },
    ],
  },
  {
    id: "views",
    parts: [
      { text: totalViews, em: true },
      {
        text: " views of the stories in our case studies, from Jeju to Baltimore.",
      },
    ],
  },
];
