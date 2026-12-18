/* ------------------------------------------------------------------ */
/*  Capabilities Deck — structured data                               */
/* ------------------------------------------------------------------ */

export const TEAM = [
  {
    name: "Peter Goetz",
    role: "Founder | Director | EP",
    photo: "/images/capabilities/team/peter-goetz.jpg",
  },
  {
    name: "Kevin Hoban",
    role: "Co-Founder | EP",
    photo: "/images/capabilities/team/kevin-hoban.jpg",
  },
  {
    name: "Alison Schweickert",
    role: "Head of Operations | Sr. Producer",
    photo: "/images/capabilities/team/alison-schweickert.jpg",
  },
  {
    name: "Sarah Rowland",
    role: "Creative Producer",
    photo: "/images/capabilities/team/sarah-rowland.jpg",
  },
  {
    name: "Lukas Olesinski",
    role: "Creative Producer",
    photo: "/images/capabilities/team/lukas-olesinski.jpg",
  },
];

export const SERVICES = [
  "Full-service Video & Still Production",
  "360 Campaign Development",
  "Web Design & Development",
  "Social Media",
  "Visual Identity & System",
  "Creative Strategy & Value Proposition",
  "Strategic Narrative Development",
  "Print & Coffee Table Book Production",
  "Distribution Strategy",
];

export const CLIENTS = [
  "Patagonia",
  "National Geographic",
  "Spotify",
  "Conservation International",
  "Canva",
  "Airbnb",
  "Mastercard",
  "Headspace",
  "Crusoe AI",
];

export interface ProjectVideo {
  title: string;
  thumbnail: string;
  videoId?: string;
  videoHash?: string;
}

export interface CaseStudy {
  slug: string;
  client: string;
  title: string;
  description: string;
  thumbnail: string;
  /** Additional frame grabs / stills from the project */
  frames?: { src: string; label: string }[];
  /** Individual project videos for this client */
  videos?: ProjectVideo[];
  /** Vimeo video ID (if available in projects.json) */
  videoId?: string;
  videoHash?: string;
}

export interface CaseStudyGroup {
  category: string;
  intro?: string;
  studies: CaseStudy[];
}

export const FEATURED_WORK: CaseStudyGroup[] = [
  {
    category: "Brand Films",
    studies: [
      {
        slug: "patagonia",
        client: "Patagonia",
        title: "Marine Protected Areas Campaign",
        description:
          "Patagonia commissioned Backroads Pictures to produce a series of character-driven films spotlighting the power of nature, including Daughter of the Sea, winner of Jackson Wild\u2019s Best People & Nature Short Documentary. This film series was built to move audiences, and helped generate hundreds of thousands of petition signatures that influenced government policy, contributing to the official expansion of marine protected areas in South Korea. Across platforms, the films drove 2M+ total social engagements (YouTube, Instagram, TikTok) and earned coveted festival honors, including wins at Jackson Wild and Mountainfilm, plus Director\u2019s Choice at the Woods Hole Film Festival.",
        thumbnail: "/images/capabilities/work-hd/patagonia-daughter-of-sea.jpg",
        frames: Array.from({ length: 18 }, (_, i) => ({
          src: `/images/capabilities/framegrabs/patagonia/frame-${String(i + 1).padStart(2, "0")}.jpg`,
          label: "",
        })),
        videos: [
          { title: "Daughter of the Sea", thumbnail: "/images/capabilities/work-hd/patagonia-daughter-of-sea.jpg", videoId: "800663420", videoHash: "e539bdb112" },
          { title: "Lessons from Jeju", thumbnail: "/images/capabilities/work-hd/patagonia-lessons-jeju.jpg", videoId: "388614611", videoHash: "55fec459ec" },
          { title: "Jalpi", thumbnail: "/images/capabilities/work-hd/patagonia-jalpi.jpg", videoId: "827856543", videoHash: "f6aa1df0f4" },
          { title: "Hot Pink Dolphins", thumbnail: "/images/capabilities/work-hd/patagonia-hot-pink-dolphins.jpg", videoId: "827869780", videoHash: "342ccf9fbe" },
        ],
        videoId: "800663420",
        videoHash: "e539bdb112",
      },
      {
        slug: "spotify-delta",
        client: "Spotify & Delta",
        title: "Passport Sessions",
        description:
          "Backroads won Delta and Spotify a 2025 Webby Award for Best Social Content Series (Arts & Culture Category) with their concept Passport Sessions, an episodic branded series built to perform across all social-first platforms and in-flight entertainment. Delta and Spotify approached Backroads to develop, write, and produce a social-first series supporting their in-flight partnership. The campaign featured standalone episodes celebrating Spotify\u2019s cross-cultural roster of artists, bringing talent together across Delta\u2019s global hubs to show how travel sparks creativity. In each episode, four artists teamed up over a long weekend to write, produce, and perform an original track with worldwide appeal. The deliverables were designed as a full-funnel package for distribution per episode, across Delta\u2019s inflight ecosystem and social channels, including one 15-minute documentary, one 60-second trailer, and a suite of short-form assets: three 60-second Reels, three 30-second Reels, and three 15-second Reels for Instagram and TikTok.",
        thumbnail: "/images/capabilities/work-hd/spotify-delta-columbia.jpg",
        frames: Array.from({ length: 20 }, (_, i) => ({
          src: `/images/capabilities/framegrabs/spotify/frame-${String(i + 1).padStart(2, "0")}.jpg`,
          label: "",
        })),
        videos: [
          { title: "Passport Sessions Los Angeles", thumbnail: "/images/capabilities/work-hd/spotify-delta-la.jpg", videoId: "871618232", videoHash: "289490e819" },
          { title: "Passport Sessions Colombia", thumbnail: "/images/capabilities/work-hd/spotify-delta-columbia.jpg", videoId: "942814533", videoHash: "e4cdd4c7f8" },
        ],
        videoId: "942814533",
        videoHash: "e4cdd4c7f8",
      },
      {
        slug: "airbnb",
        client: "Airbnb",
        title: "Experiences",
        description:
          "Backroads Pictures worked with the Airbnb Creative team as a strategic storytelling partner responsible for benchmarking the visual language of the Experiences product launch, setting a clear creative standard for how the campaign should look, feel, and perform. Producing over 100 select product films globally, Backroads focused on what makes an experience cinematic, credible, and conversion-driven. They shaped a repeatable format designed to showcase each host\u2019s originality and drive demand for bookings. One of their spots, Making Pasta with Nonna went on to become the number one performing Experiences in Airbnb history, featured in the New York Times, securing over 5,000+ five star reviews.",
        thumbnail: "/images/capabilities/work-hd/airbnb-nonna.jpg",
        frames: Array.from({ length: 20 }, (_, i) => ({
          src: `/images/capabilities/framegrabs/airbnb/frame-${String(i + 1).padStart(2, "0")}.jpg`,
          label: "",
        })),
        videos: [
          { title: "Making Pasta with Nonna", thumbnail: "/images/capabilities/work-hd/airbnb-nonna.jpg", videoId: "364344575", videoHash: "d28b3908e4" },
          { title: "Flamenco", thumbnail: "/images/capabilities/work-hd/airbnb-flamenco.jpg", videoId: "379139639", videoHash: "800c896e17" },
          { title: "Lisbon Supper Club", thumbnail: "/images/capabilities/work-hd/airbnb-lisbon.jpg", videoId: "369459491", videoHash: "ebe871401d" },
          { title: "Mad Onion Slicer", thumbnail: "/images/capabilities/work-hd/airbnb-mad-onion.jpg", videoId: "358168235", videoHash: "13dfe9416b" },
        ],
        videoId: "364344575",
        videoHash: "d28b3908e4",
      },
      {
        slug: "conservation-international",
        client: "Conservation International & Mastercard",
        title: "Priceless Planet Coalition",
        description:
          "Backroads Pictures has a rare subspecialty in working with Indigenous communities around the world, in places where access is earned, not granted, and film crews are often turned away. We approach every story with a human-first, delicate hand, building trust and honoring ancestral knowledge while translating it into cinematic narratives that global audiences, brands, and funders can truly feel. When Conservation International and Mastercard joined forces for the Priceless Planet Coalition with the goal of planting 100 million trees across 18 projects on six continents, we traveled across landscapes and cultures to produce short documentary films and social first cutdowns that highlighted the people behind the mission, and the incredible effort to bridge indigenous ancestral knowledge with scientific techniques of today.",
        thumbnail: "/images/capabilities/work-hd/ci-colombia.jpg",
        frames: Array.from({ length: 17 }, (_, i) => ({
          src: `/images/capabilities/framegrabs/ci/frame-${String(i + 1).padStart(2, "0")}.jpg`,
          label: "",
        })),
        videos: [
          { title: "Colombia", thumbnail: "/images/capabilities/work-hd/ci-colombia.jpg", videoId: "855902929", videoHash: "5deabdde3a" },
          { title: "West Papua", thumbnail: "/images/capabilities/work-hd/ci-west-papua.jpg", videoId: "855903959", videoHash: "07c0950587" },
          { title: "Philippines", thumbnail: "/images/capabilities/work-hd/ci-philippines.jpg", videoId: "942996327", videoHash: "717e8150c2" },
          { title: "Oaxaca", thumbnail: "/images/capabilities/work-hd/ci-oaxaca.jpg", videoId: "855903959", videoHash: "07c0950587" },
        ],
        videoId: "855902929",
        videoHash: "5deabdde3a",
      },
      {
        slug: "global-citizen",
        client: "Global Citizen",
        title: "Festival Amaz\u00f4nia",
        description:
          "Backroads Pictures served as a key production partner for Global Citizen Festival: Amaz\u00f4nia in Bel\u00e9m, Brazil, delivering a multi-format storytelling package designed for both mass broadcast and the social media marketing campaign. We produced three activist profile segments for Brazil\u2019s largest network, Globo\u2019s broadcast coverage, and directed an impact short documentary for the Global Citizen + Banco do Brasil partnership, following a\u00e7a\u00ed harvesters in the Amazon, highlighting community-led livelihoods rooted in forest protection and the impacts of Banco\u2019s social programs. The work reflects Backroads ability to operate at the highest level across live event ecosystems, branded impact storytelling, and premium documentary craft\u2014supporting a historic global moment in which Global Citizen surpassed its $1 billion Amazon fundraising target.",
        thumbnail: "/images/capabilities/work-hd/gc-juma.jpg",
        frames: Array.from({ length: 20 }, (_, i) => ({
          src: `/images/capabilities/framegrabs/global-citizen/frame-${String(i + 1).padStart(2, "0")}.jpg`,
          label: "",
        })),
        videos: [
          { title: "Juma", thumbnail: "/images/capabilities/work-hd/gc-juma.jpg", videoId: "1143287153", videoHash: "25c662ea41" },
          { title: "Jean", thumbnail: "/images/capabilities/work-hd/gc-jean.jpg", videoId: "1143305649", videoHash: "bb60129287" },
          { title: "Luene", thumbnail: "/images/capabilities/work-hd/gc-luene.jpg", videoId: "1142262374", videoHash: "bfaa4207c6" },
          { title: "Açaí — Banco do Brasil", thumbnail: "/images/capabilities/work-hd/gc-acai.jpg", videoId: "1169753662", videoHash: "aebbcff6d9" },
        ],
        videoId: "1143287153",
        videoHash: "25c662ea41",
      },
      {
        slug: "paka-yachapa",
        client: "Paka",
        title: "Yachapa",
        description:
          "For Paka\u2019s Heritage Collection launch, Backroads Pictures crafted a cinematic brand film designed as a counterpoint to fast fashion, with the impact themes embedded inside a dynamic personal origin story led by ambassador Nat Kelley, an actress and activist with roots in the Peruvian Andes. The film follows Nat\u2019s return to Peru, weaving present-day moments with flashes back to her time there before moving to Australia, creating an emotional arc of rediscovery where identity and purpose reconnect through her shared mission with PAKA. Shot entirely on 16mm, the film delivers a timeless, tactile aesthetic that feels made to last, staying softly branded and human-first while elevating the alpaceros and the Chinchero weaving collective as co-authors of the story and positioning the launch as an impact manifesto rooted in reciprocity over extraction.",
        thumbnail: "/images/capabilities/work-hd/paka-yachapa.jpg",
        videoId: "1138979616",
        videoHash: "fce91bec93",
      },
      {
        slug: "blurb",
        client: "Blurb",
        title: "Stories that Bind",
        description:
          "Backroads Pictures partnered with Canva\u2019s printing partner, RPI and the custom creative printing platform, Blurb, to craft \u201cStories that Bind\u201d a 60-second brand anthem celebrating 20 years of self-publishing and the emotional truth that stories aren\u2019t just meant to be seen, but held. Built as the hero asset for Blurb\u2019s 20th-anniversary campaign, the film distilled Blurb\u2019s purpose into a single, modern marketing centerpiece, designed for website, paid/social, and evergreen brand positioning, with a clear call to creators: Print makes it real. What you make matters.",
        thumbnail: "/images/capabilities/work-hd/blurb-stories-that-bind.jpg",
        videoId: "1112443197",
        videoHash: "89f919086c",
      },
    ],
  },
  {
    category: "Feature Documentaries",
    studies: [
      {
        slug: "searching-for-amani",
        client: "Backroads Pictures",
        title: "Searching for Amani",
        description:
          "Backroads Pictures served as the producer and production service company behind the award-winning documentary Searching for Amani, a powerful coming-of-age investigation set in Kenya that follows a young aspiring journalist as he seeks answers after his father\u2019s murder on the largest conservancy in Kenya in the midst of a climate resource war. The film world premiered at the 2024 Tribeca Festival, where directors Debra Aroko and Nicole Gormley received the Albert Maysles Award for Best New Documentary Director, went on to win Best Documentary Feature at Raindance, earned a Jackson Wild Media Awards nomination, and has since been featured on PBS WORLD (Doc World) and Al Jazeera Witness, underscoring Backroads\u2019 ability to produce globally resonant, impact-driven, independently funded documentary work at the highest level.",
        thumbnail: "/images/capabilities/work-hd/searching-for-amani.jpg",
        videoId: "1166438627",
        videoHash: "21ea69d34a",
      },
    ],
  },
  {
    category: "Corporate Films",
    studies: [
      {
        slug: "crusoe-ai",
        client: "Crusoe AI",
        title: "Brand Anthem",
        description:
          "Backroads partnered with Crusoe AI to help shape their flagship brand anthem which premiered at NVIDIA\u2019s GTC\u2014in front of 25,000 attendees, highlighting how Crusoe is rethinking AI infrastructure from the ground up by removing fundamental barriers, expanding access to AI, and accelerating innovation at scale. Backroads Pictures crafted a film designed to translate a complex technology story into a clear, human-centered vision of the future.",
        thumbnail: "/images/capabilities/work-hd/crusoe-ai.jpg",
        videoId: "1050135388",
        videoHash: "8a80c49d45",
      },
      {
        slug: "canva-watershed",
        client: "Canva & Watershed",
        title: "VPPA Corporate Film",
        description:
          "Canva is taking bold, measurable steps to reduce Scope 3 emissions and drive meaningful climate impact through its partnership with Watershed. Backroads Pictures had the opportunity to document this work firsthand, capturing how Canva is leading by example and helping define a more practical, scalable model for sustainable business. Together, they\u2019ve achieved a 16% reduction from Canva\u2019s 2023 carbon footprint, are helping avoid 15,000 tons of CO2 annually, and are delivering tangible community benefits, including lower electricity bills, job creation, and expanded access to clean power.",
        thumbnail: "/images/capabilities/work-hd/canva-watershed.jpg",
        videoId: "1017943839",
        videoHash: "4116eb7694",
      },
    ],
  },
];

export const FILM_TV = [
  {
    title: "100 Days Wild",
    subtitle: "Doc-Series | Discovery Channel",
    thumbnail: "/images/capabilities/filmtv-hd/100-days-wild.jpg",
  },
  {
    title: "Pacific Warriors",
    subtitle: "Doc-Series | Discovery Channel",
    thumbnail: "/images/capabilities/filmtv-hd/pacific-warriors.jpg",
  },
  {
    title: "Who is JOB",
    subtitle: "Doc-series | Red Bull TV",
    thumbnail: "/images/capabilities/filmtv-hd/who-is-job.jpg",
  },
  {
    title: "Blood on the Wall",
    subtitle: "Documentary Film | Nat Geo",
    thumbnail: "/images/capabilities/filmtv-hd/blood-on-the-wall.jpg",
    videoId: "444986432",
  },
  {
    title: "The Last Arctic Explorer",
    subtitle: "Documentary Film | Outside TV",
    thumbnail: "/images/capabilities/filmtv-hd/last-arctic-explorer.jpg",
    videoId: "681466232",
  },
  {
    title: "Torn Apart",
    subtitle: "Documentary Film | HBO",
    thumbnail: "/images/capabilities/filmtv-hd/torn-apart.jpg",
    videoId: "365166206",
    videoHash: "e0996e5570",
  },
];

export const RECOGNITIONS = [
  {
    year: "2020",
    title: "1st Ever Climate Political Advertisement Campaign",
    source: "Joe Biden\u2019s new climate ad addresses the plight of American farmers",
  },
  {
    year: "2023",
    title: "Patagonia South Korea MPA Campaign",
    source: "Established Government Marine Protected Areas",
  },
  {
    year: "2024",
    title: "Searching For Amani",
    source:
      "Searching For Amani wins top doc awards at Tribeca and Raindance Film Festivals",
  },
  {
    year: "2025",
    title: "Yachapa Short Film \u2014 Paka",
    source: "Video Of The Week: Yachapa directed by Sandra Winther",
  },
];

export const GALLERY_IMAGES = [
  "/images/capabilities/gallery/gallery-01.jpg",
  "/images/capabilities/gallery/gallery-02.jpg",
  "/images/capabilities/gallery/gallery-03.jpg",
  "/images/capabilities/gallery/gallery-04.jpg",
  "/images/capabilities/gallery/gallery-05.jpg",
  "/images/capabilities/gallery/gallery-06.jpg",
  "/images/capabilities/gallery/gallery-07.jpg",
];

export const PORTFOLIO_IMAGES = [
  "/images/capabilities/gallery/portfolio-01.jpg",
  "/images/capabilities/gallery/portfolio-02.jpg",
  "/images/capabilities/gallery/portfolio-03.jpg",
  "/images/capabilities/gallery/portfolio-04.jpg",
  "/images/capabilities/gallery/portfolio-05.jpg",
  "/images/capabilities/gallery/portfolio-06.jpg",
  "/images/capabilities/gallery/portfolio-07.jpg",
  "/images/capabilities/gallery/portfolio-08.jpg",
];
