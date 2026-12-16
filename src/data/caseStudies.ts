/*
 * Case studies for Work With Us, /case-studies and /case-studies/[slug].
 *
 * Sources (team Drive), so the facts stay checkable:
 *   - Metrics: the "Backroads Pictures Case Studies" sheet. Keep numbers in sync.
 *   - Testimonials: the RAL and Verra case-study docs.
 *   - Brief / approach / results: the capabilities deck (src/data/capabilities.ts),
 *     Spotify's Passport Sessions SOW, Verra's Impact Campaign brief and our
 *     Verra proposal, the RAL case-study doc and the films' credit lists.
 *   - Deliverables: the Spotify SOW + deck, the Verra film specs, the CI credit
 *     lists, and the films' Vimeo / YouTube runtimes.
 *   - Credits: the films' credit lists (CI: Colombia, Oaxaca, Portugal and
 *     Cambodia lists; Spotify: Passport Sessions Episode 2 credits). Patagonia and
 *     Rivers Are Life only list what the site data / RAL testimonial confirm;
 *     Verra has no credit list yet, so it shows none.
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

export interface CreditLine {
  role: string;
  names: string;
}

export interface Credits {
  /** Says which films the credits cover, when it isn't all of them */
  note?: string;
  lines: CreditLine[];
}

export interface CaseStudyData {
  slug: string;
  partner: string;
  title: string;
  /** One line for the cards */
  summary: string;
  /** What the partner asked for */
  brief: string;
  /** How we made it */
  approach: string;
  /** What it achieved */
  results: string;
  /** What we delivered, one item per line */
  deliverables: string[];
  /** Heading over the deliverables, e.g. "Per episode" (defaults to "Deliverables") */
  deliverablesLabel?: string;
  credits?: Credits;
  /** Stills shown as a contact sheet on the case-study page */
  frames?: string[];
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

/* Frame grabs from the capabilities deck, by deck frame number. Each page shows
   15: a 5 × 3 grid (3 × 5 on a phone). The copies in public/images/case-studies/
   frames are cut to 16:9 (exactly what a tile shows), so a wide 2.39:1 grab no
   longer gets served at a width that leaves it too short for its tile. CI's
   softest grabs were swapped for full-resolution stills from the edit. */
const framegrabs = (folder: string, numbers: number[]) =>
  numbers.map((n) => `/images/case-studies/frames/${folder}/frame-${String(n).padStart(2, "0")}.jpg`);
const first15 = Array.from({ length: 15 }, (_, i) => i + 1);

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
    brief:
      "Patagonia asked for character-driven films about the power of nature, made to move people to act. At the heart of it was a campaign for marine protected areas in South Korea, home to the haenyeo, the island women who dive these waters.",
    approach:
      "We told it through one woman's homecoming. In Daughter of the Sea, directed by Nicole Gormley, she leaves corporate Seoul and returns to Mara Island to dive with the haenyeo, as her mother and grandmother did. Around it sit three more films: Lessons from Jeju, Hot Pink Dolphins and Jalpi.",
    results:
      "The series helped gather hundreds of thousands of petition signatures, contributing to the official expansion of marine protected areas in South Korea. Across YouTube, Instagram and TikTok the films drew more than 2 million engagements. Daughter of the Sea won at Jackson Wild and was selected for Mountainfilm, and Lessons from Jeju earned Director's Choice at Woods Hole.",
    deliverables: [
      "Daughter of the Sea, an 18-minute documentary",
      "Lessons from Jeju, a 13-minute documentary",
      "Hot Pink Dolphins and Jalpi, two short films",
      "Released across YouTube, Instagram and TikTok",
    ],
    credits: {
      lines: [{ role: "Director", names: "Nicole Gormley (Daughter of the Sea, Lessons from Jeju)" }],
    },
    imageProject: "daughter-of-the-sea",
    frames: framegrabs("patagonia", [1, 2, 3, 4, 5, 7, 8, 9, 11, 12, 14, 15, 16, 17, 18]),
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
    brief:
      "Spotify was building a songwriter series to carry music across borders, and Delta wanted it on board. Together they asked us to develop, write and produce a social-first series for their in-flight partnership, one that would work as well on a seatback screen as in a social feed.",
    approach:
      "Each episode brings four of Spotify's artists together in one city for a long weekend: two days in the studio writing, producing and performing an original track, and a day out in the city that shapes it. The first episode was shot in Colombia; the second, made with Tooth & Melody, in Los Angeles.",
    results:
      "The Passport Sessions won the 2025 Webby Award for Best Social Content Series in Arts & Culture, and the series drew 1.1 million views on Instagram.",
    deliverablesLabel: "Per episode",
    deliverables: [
      "A 15-minute documentary for Delta's in-flight entertainment and Spotify's channels",
      "A 60-second trailer",
      "Three 60-second, three 30-second and three 15-second Reels for Instagram and TikTok",
      "Two episodes so far: Colombia and Los Angeles",
    ],
    credits: {
      note: "The Passport Sessions: Los Angeles",
      lines: [
        { role: "Directors", names: "Peter Goetz, Mick Kelleher" },
        { role: "Writer", names: "Peter Goetz" },
        {
          role: "Executive producers",
          names: "Isabelle Homola, Joe Esstman, Enrique Marquez Paris, Mick Kelleher, Peter Goetz, Kevin Hoban",
        },
        {
          role: "Producers",
          names: "Allen Chen, Sam Silberberg, Laura Marin Rodriguez, Jacqueline Ankner, Ali Zeren, Alison Schweickert, Quendi Lara Cook",
        },
        { role: "Director of photography", names: "Leco Moura" },
        { role: "Editor", names: "Fernando Cardoso" },
        { role: "Colorist", names: "Jensen Vinca" },
      ],
    },
    imageProject: "passport-sessions-la",
    frames: framegrabs("spotify", first15),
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
    logos: [{ src: "/images/case-studies/logos/rivers-are-life.png", width: 378, height: 160, displayHeight: 64 }],
    title: "Rivers Are Life",
    summary:
      "Eight short documentaries about the people whose lives are bound to rivers, from the Nile to Baltimore.",
    brief:
      "Rivers Are Life, a documentary series from BeAlive Studios, follows people whose lives and livelihoods are bound to a river. Its team asked us to find those people and tell their stories, from domestic short documentaries to an international multi-part series.",
    approach:
      "We've worked river by river: the Nile, the floating villages of Cambodia, Baltimore, Memphis and the tidal bore of Indonesia's Bono. Peter Goetz directs in the field and Kevin Hoban produces. For Amazon Unveiled: From Source to Sea, we followed the Amazon from the glaciers of the Andes that feed it to Manaus and Macapá.",
    results:
      "The films have drawn 2.2 million views on YouTube and travelled widely on the festival circuit. Life Afloat won a Gold Telly and Best Cinematography at the Golden State Film Festival, Mr. Trash Wheel was named Best Environmental Short Documentary at Dana Point, and the films screened at Wild & Scenic, Lookout Wild and the Colorado Environmental Film Festival.",
    deliverables: [
      "Short documentaries for the series, each with its own trailer",
      "Amazon Unveiled: From Source to Sea, a multi-part series",
      "Broadcast-ready delivery, from music cue sheets to caption and footage logs",
    ],
    credits: {
      lines: [
        { role: "Field director", names: "Peter Goetz" },
        { role: "Producer", names: "Kevin Hoban" },
        { role: "Executive producer, Rivers Are Life", names: "Clif Briley" },
      ],
    },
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
      "amazon-unveiled",
    ],
  },
  {
    slug: "conservation-international",
    partner: "Conservation International",
    logos: [
      { src: "/images/case-studies/logos/conservation-international.png", width: 749, height: 240, displayHeight: 58 },
    ],
    title: "Children of Papua & Priceless Planet",
    summary:
      "Children of Papua, a portrait of Indigenous forest guardians in South Sorong, and restoration stories from Colombia to Cambodia.",
    brief:
      "Conservation International works alongside the communities who protect the world's forests. For the Priceless Planet Coalition, formed with Mastercard to plant 100 million trees across 18 projects on six continents, it asked us to show the people behind the mission, and the effort to bring ancestral knowledge and today's restoration science together. In South Sorong, Indonesia, it asked us to tell the story of the Indigenous Papuans who keep their forest standing.",
    approach:
      "Much of this work happens with Indigenous communities, in places where access is earned, not granted. We began in Colombia with the Arhuaco people, then travelled to Oaxaca, Portugal, Cambodia and the Philippines. In South Sorong we made Children of Papua with Studio Birthplace: three Indigenous Papuans on what it means to inherit a living forest, protect it as their ancestors did and pass it on. Everywhere, we built trust before the cameras came out and treated every story with care.",
    results:
      "Six films from six countries, each putting faces to conservation on the ground, with 1.5 million collective views across the films and their social cutdowns.",
    deliverables: [
      "Children of Papua, a four-minute documentary made with Studio Birthplace, released on YouTube and Instagram",
      "Five Priceless Planet short documentaries: Colombia, Oaxaca (Mexico), Portugal, Cambodia and the Philippines",
      "Social-first cutdowns of each film",
      "Priceless Planet made in partnership with Mastercard, Conservation International and the World Resources Institute",
    ],
    credits: {
      note: "From the Priceless Planet films: Colombia, Oaxaca, Portugal and Cambodia",
      lines: [
        { role: "Director", names: "Peter Goetz" },
        { role: "Producers", names: "Peter Goetz, Kevin Hoban" },
        { role: "Directors of photography", names: "Campbell Brewer, Leco Moura, Yuri Sardenburg" },
        { role: "Editor", names: "Carlos Rafael Betancourt" },
        { role: "Music", names: "Duina Del Mar, Gregory Johnson" },
      ],
    },
    imageProject: "children-of-papua",
    frames: framegrabs("ci", first15),
    imageAlt: "Children of Papua — a canoe on a river in South Sorong",
    // 1.5M collective views: the figure agreed in the Dec 16 website sync; swap in Alison's numbers when they land
    metrics: [
      { value: "6", label: "Films" },
      { value: "1.5M", label: "Collective views" },
    ],
    projectSlugs: [
      "children-of-papua",
      "priceless-planet-colombia",
      "priceless-planet-mexico",
      "priceless-planet-philippines",
      "priceless-planet-cambodia",
      "priceless-planet-portugal",
    ],
  },
  {
    slug: "verra",
    partner: "Verra",
    logos: [{ src: "/images/case-studies/logos/verra.png", width: 652, height: 240, displayHeight: 50 }],
    title: "Impact Campaign Films",
    summary:
      "Films for Verra's impact campaigns, meeting the people behind certified climate and community projects.",
    brief:
      "Verra sets the world's leading standards for climate action and sustainable development. For its Impact Campaign it wanted to show, on the ground, what those standards change, for the climate, for nature and for people. In Verra's own words: “There is a story behind every credit.”",
    approach:
      "We travel to certified projects to find the people at their heart: project developers, scientists and the communities who live with the results. Each film starts with discovery calls, casting and a creative plan, then interviews and vérité in the field, from Kenya and Senegal to Guatemala's Caribbean coast and Pakistan. Much of it is people telling their own stories on camera, so we treat every interview with respect.",
    results:
      "Six films so far, and a partnership Verra renewed into 2025. Its team tells us partners and participants keep noticing how thoughtfully the interviews are handled, and that the people on screen feel seen and honored.",
    deliverablesLabel: "Per film",
    deliverables: [
      "A two-to-three-minute film in 16:9, with burned-in English subtitles and a clean version with caption files",
      "Short cutdowns for social",
      "Ten high-resolution stills of the people, places and wildlife",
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
