/*
 * Case studies for Work With Us and /case-studies/[slug].
 *
 * Metrics come from the "Backroads Pictures Case Studies" sheet (team Drive);
 * testimonials from the linked case-study docs; story text from the
 * capabilities deck (src/data/capabilities.ts). Keep numbers in sync with the
 * sheet when it changes.
 */

export interface Metric {
  value: string;
  label: string;
}

export interface Testimonial {
  /** Full quote, shown on the case-study page (paragraphs separated by blank lines) */
  quote: string;
  /** Short pull quote for cards and the Work With Us testimonials */
  excerpt: string;
  name?: string;
  role: string;
}

export interface ExtraFilm {
  /** Films that aren't in projects.json yet (shown on the case-study page only) */
  title: string;
  thumbnail: string;
  videoId: string;
  videoHash?: string;
}

export interface Laurel {
  /** e.g. "Winner", "Official Selection" */
  top: string;
  /** Festival or award name */
  name: string;
  detail?: string;
  year?: string;
  /** Use an official laurel image instead of the drawn badge */
  image?: string;
}

export interface PartnerLogo {
  /** Mallard Green silhouette in /public/images/case-studies/logos */
  src: string;
  width: number;
  height: number;
  /** Rendered height in px on desktop — set per logo so wordmarks look the same size */
  displayHeight: number;
}

export interface CaseStudyData {
  slug: string;
  partner: string;
  title: string;
  /** One line for the card */
  summary: string;
  /** Case-study page story, one string per paragraph */
  story: string[];
  /** Card + hero image: a project slug (uses its thumbnail) or an image path */
  imageProject?: string;
  image?: string;
  imageAlt: string;
  /** Shown in place of the partner name on the case-study page */
  logos?: PartnerLogo[];
  metrics: Metric[];
  laurels?: Laurel[];
  testimonial?: Testimonial;
  /** The four videos at the top of the page (projects.json slugs). Defaults to the first four films. */
  featuredVideos?: string[];
  /** Films on the site (projects.json slugs), in display order */
  projectSlugs: string[];
  extraFilms?: ExtraFilm[];
}

export const caseStudies: CaseStudyData[] = [
  {
    slug: "patagonia",
    partner: "Patagonia",
    logos: [
      { src: "/images/case-studies/logos/patagonia.png", width: 1216, height: 240, displayHeight: 64 },
    ],
    title: "Daughter of the Sea",
    summary:
      "A film series for Patagonia's Marine Protected Areas campaign, led by the story of a woman who returns to Mara Island to dive with the haenyeo.",
    story: [
      "Patagonia commissioned a series of character-driven films about the power of nature. At its heart is Daughter of the Sea: a woman leaves corporate Seoul and returns to Mara Island to dive with the haenyeo, as her mother and grandmother did.",
      "Built to move audiences, the series helped generate hundreds of thousands of petition signatures that influenced government policy, contributing to the official expansion of marine protected areas in South Korea.",
    ],
    imageProject: "daughter-of-the-sea",
    imageAlt: "Daughter of the Sea — a haenyeo diver underwater",
    metrics: [
      { value: "4", label: "Films" },
      { value: "3.1M", label: "Instagram views" },
      { value: "1.05M", label: "YouTube views" },
    ],
    // Official laurels from the team Drive "Laurels" folder
    laurels: [
      {
        top: "Winner",
        name: "Jackson Wild Awards",
        year: "2023",
        image: "/images/laurels/05-jackson-wild-2023.png",
      },
      {
        top: "Official Selection",
        name: "Mountainfilm",
        year: "2023",
        image: "/images/laurels/11-mountainfilm-2023.png",
      },
    ],
    projectSlugs: ["daughter-of-the-sea", "lessons-from-jeju", "hot-pink-dolphins", "jalpi"],
  },
  {
    slug: "spotify-delta",
    partner: "Spotify & Delta",
    logos: [
      { src: "/images/case-studies/logos/spotify.png", width: 797, height: 240, displayHeight: 54 },
      { src: "/images/case-studies/logos/delta.png", width: 1552, height: 240, displayHeight: 40 },
    ],
    title: "The Passport Sessions",
    summary: "A Webby Award-winning music and travel series made with Spotify and Delta.",
    story: [
      "Delta and Spotify asked us to develop, write and produce a social-first series for their in-flight partnership. In each episode, four of Spotify's artists meet in one of Delta's global hubs and spend a long weekend writing, producing and performing an original track.",
      "Every episode shipped as a full package for Delta's in-flight entertainment and social channels: a 15-minute documentary, a 60-second trailer and a suite of 60-, 30- and 15-second Reels for Instagram and TikTok.",
    ],
    imageProject: "passport-sessions-la",
    imageAlt: "The Passport Sessions — an artist recording in the studio",
    metrics: [
      { value: "2", label: "Films" },
      { value: "1.1M", label: "Instagram views" },
      { value: "Webby", label: "2025 Award Winner" },
    ],
    laurels: [
      {
        top: "Winner",
        name: "Webby Awards",
        detail: "Social Content Series",
        year: "2025",
        image: "/images/laurels/02-webby-winner-2025.png",
      },
    ],
    projectSlugs: ["passport-sessions-la", "passport-sessions-colombia"],
  },
  {
    slug: "rivers-are-life",
    partner: "Rivers Are Life",
    title: "Rivers Are Life",
    summary:
      "Eight short documentaries about the people whose lives are bound to rivers, from the Nile to Baltimore.",
    story: [
      "Our collaboration with Rivers Are Life spans eight films, from domestic short documentaries to an international multi-part series, each following people whose lives and livelihoods are bound to a river.",
      "The films have travelled widely on the festival circuit, from Wild & Scenic and Lookout Wild to the Dana Point and Golden State film festivals, and Life Afloat took home a Gold Telly.",
    ],
    imageProject: "gifts-of-the-nile",
    imageAlt: "Gifts of the Nile — a Rivers Are Life film",
    metrics: [
      { value: "8", label: "Films" },
      { value: "2.2M", label: "YouTube views" },
      { value: "Gold", label: "Telly Award 2024" },
    ],
    // No laurel artwork for these in the Drive folder yet — drawn badges until we have it
    laurels: [
      { top: "Gold", name: "Telly Awards", detail: "Life Afloat", year: "2024" },
      { top: "Best Cinematography", name: "Golden State Film Festival", detail: "Life Afloat", year: "2025" },
      { top: "Best Documentary", name: "Dana Point Film Festival", detail: "Mr. Trash Wheel", year: "2024" },
      { top: "Official Selection", name: "Wild & Scenic", year: "2024" },
      { top: "Official Selection", name: "Lookout Wild", year: "2024" },
      { top: "Official Selection", name: "Colorado Environmental Film Festival", year: "2024" },
    ],
    testimonial: {
      quote:
        "I have had the good fortune to collaborate with Backroads Pictures on several projects and they are a dream team from start to finish. Peter Goetz has an exceptional eye, and his skilled field direction coupled with talented crews always yields stunning footage deep with storytelling layers. Kevin Hoban is a detailed and dedicated producer with a strong story sense and excellent communication every step of the way. In Post, the stories truly come to life thanks to top-notch talent and a consistent creative vision in the edit bay.\n\nWhen we hire Backroads—whether it be for a domestic short doc, an international multi-part series or anything in-between—I trust that our project is in great hands. They are the full package and consistently go above and beyond. I would never hesitate to work with Backroads Pictures!",
      excerpt:
        "…they are a dream team from start to finish. … When we hire Backroads—whether it be for a domestic short doc, an international multi-part series or anything in-between—I trust that our project is in great hands.",
      name: "Clif Briley",
      role: "Executive Producer, Rivers Are Life",
    },
    projectSlugs: [
      "gifts-of-the-nile",
      "life-afloat",
      "mr-trash-wheel",
      "chasing-the-bono",
      "the-conservation-kid",
      "study-aboard",
      "future-forward",
      "river-of-angels",
    ],
  },
  {
    slug: "conservation-international",
    partner: "Conservation International & Mastercard",
    logos: [
      { src: "/images/case-studies/logos/conservation-international.png", width: 749, height: 240, displayHeight: 58 },
      { src: "/images/case-studies/logos/mastercard.png", width: 309, height: 240, displayHeight: 58 },
    ],
    title: "Priceless Planet Coalition",
    summary:
      "Restoration stories for the Priceless Planet Coalition, from Colombia and Mexico to Cambodia, the Philippines and West Papua.",
    story: [
      "When Conservation International and Mastercard joined forces for the Priceless Planet Coalition, with a goal of planting 100 million trees across 18 projects on six continents, we travelled across landscapes and cultures to make short documentaries and social-first cutdowns about the people behind the mission.",
      "Much of this work happens with Indigenous communities, in places where access is earned, not granted. We approach every story with care, honoring ancestral knowledge and showing how it meets the restoration science of today.",
    ],
    imageProject: "priceless-planet-colombia",
    imageAlt: "Priceless Planet Coalition — Colombia",
    metrics: [
      { value: "5", label: "Films" },
      { value: "36K", label: "Instagram views" },
    ],
    projectSlugs: [
      "priceless-planet-colombia",
      "priceless-planet-mexico",
      "priceless-planet-philippines",
      "priceless-planet-cambodia",
    ],
    extraFilms: [
      {
        title: "West Papua",
        thumbnail: "/images/capabilities/work-hd/ci-west-papua.jpg",
        videoId: "855903959",
        videoHash: "07c0950587",
      },
    ],
  },
  {
    slug: "verra",
    partner: "Verra",
    title: "Impact Campaign Films",
    summary:
      "Films for Verra's impact campaigns, meeting the people behind certified climate and community projects.",
    story: [
      "Verra sets the world's leading standards for climate action and sustainable development. We make the films for its impact campaigns, travelling to certified projects to find the most compelling characters and moments, and shaping each story with clarity and heart.",
      "Much of the work is with communities telling their own stories on camera, so we treat every interview with respect. It matters to Verra, and to us, that the people on screen feel seen and honored.",
    ],
    image: "/images/case-studies/verra-guatemala.jpg",
    imageAlt: "A Verra impact film in Caribbean Guatemala",
    metrics: [{ value: "6", label: "Films" }],
    testimonial: {
      quote:
        "Working with Backroads is one of the highlights of my job. Collaborating with their team on our impact campaign videos is energizing and creatively fulfilling. Their partnership helps us bring meaningful stories to life with clarity and heart.\n\nThey help us stay focused on the story we're trying to tell. They're also nimble and collaborative when we need quick solutions or creative workarounds.\n\nThey balance artistry and logistics. They help us stay within budget and on schedule without compromising the integrity or beauty of the work. They are expert story-shapers, brilliant at helping to identify the most compelling characters and moments to bring each narrative to life.\n\nEvery member of their team brings respect and emotional intelligence to the process. We consistently hear from partners and participants about how thoughtfully Backroads handles interviews and sensitive situations. It matters deeply to us that people feel seen, and honored in the process and Backroads delivers on that.\n\nOrganized, communicative, thoughtful, and always up for the next challenge. I feel lucky to have Backroads as a creative partner.",
      excerpt:
        "Working with Backroads is one of the highlights of my job. … They are expert story-shapers, brilliant at helping to identify the most compelling characters and moments to bring each narrative to life.",
      role: "Verra",
    },
    projectSlugs: [],
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}
