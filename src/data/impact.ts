/* ------------------------------------------------------------------ */
/*  /impact — the films we've made and the campaigns they joined.      */
/*  DRAFT: the page is hidden (noindex, not in the nav or sitemap)     */
/*  while we build it out. Facts here come from the case studies and  */
/*  film pages; anything still to confirm is marked TODO.              */
/* ------------------------------------------------------------------ */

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
  /** One or two lines in the film's own terms: who and where */
  story: string;
  /** What the film helped move. Leave out until it's confirmed. */
  outcome?: string;
  numbers?: { value: string; label: string }[];
  /** The partner's own call to action. Missing = still to find. */
  act?: ImpactAction;
  /** Our film or case-study page */
  watch: string;
}

export const campaigns: ImpactCampaign[] = [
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
  },
  {
    issue: "Indigenous forest guardianship",
    place: "South Sorong, Indonesia",
    film: "Children of Papua",
    partner: "Conservation International",
    image: "/images/work/children-of-papua-cover.jpg",
    imageAlt: "Elders walking through the forest in South Sorong",
    story:
      "Three Indigenous Papuans on what it means to inherit a living forest, to protect it as their ancestors did, and to pass it on. Made with Studio Birthplace.",
    act: { label: "Support Conservation International", href: "https://www.conservation.org/" },
    watch: "/work/children-of-papua",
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
  },
  {
    issue: "Drought & wildlife",
    place: "Northern Kenya",
    film: "Searching for Amani",
    image: "/images/work/searching-for-amani/zebra-wildfire.jpg",
    imageAlt: "Zebra crossing land scorched by wildfire",
    story:
      "A 13-year-old aspiring journalist investigates his father's death within one of Kenya's largest wildlife conservancies, as a ravaging drought tests people and wildlife alike.",
    // TODO: the impact partner and campaign link for Amani
    watch: "/work/searching-for-amani",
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
  },
];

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
