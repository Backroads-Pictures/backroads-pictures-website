/*
 * Case studies for Work With Us, /case-studies and /case-studies/[slug].
 *
 * Sources (team Drive), so the facts stay checkable:
 *   - Titles, tags, introductions and featured results (Patagonia, Spotify ×
 *     Delta, Rivers Are Life): Peter's "Website - Work w/ Us" email (Dec 21, 2026).
 *   - Metrics, partners and deliverables: Alison's "BRP updated website case
 *     study pages" email (Dec 16, 2026), which supersedes the "Backroads
 *     Pictures Case Studies" sheet. Rivers Are Life is still from the sheet.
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
  /** A short line under the label on the case-study page (a breakdown or source) */
  note?: string;
  /** Shorter label for the Work With Us cards */
  short?: string;
  /** Also shown on the case-studies index and the Work With Us cards
      (the first featured one that isn't Films is the card's headline) */
  feature?: boolean;
  /** An award: shown on the index and cards, but the case-study page shows it
      as a laurel instead of a number */
  award?: boolean;
}

export interface Testimonial {
  /** Full quote, shown on the case-study page (paragraphs separated by blank lines) */
  quote: string;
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
  /** The index on /case-studies: where (a place, then its coordinates or a
   *  count), when, and the issue in a few words */
  where: { place: string; detail: string };
  years: string;
  focus: string;
  /** The kinds of work it was, under the partner's name in the case study */
  tags?: string[];
  /** A short introduction to the work, one item per paragraph */
  intro?: string[];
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
  /** Everything shown under "By the numbers", in order */
  metrics: Metric[];
  /** Who the films were made with, listed under the numbers */
  partners?: string[];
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
    title: "Stories from the ocean.",
    where: { place: "Jeju & Mara Island", detail: "33°23′N 126°32′E" },
    years: "2020–24",
    focus: "Ocean protection",
    tags: ["Documentary film", "Conservation", "Impact campaigns"],
    // Peter's draft also places a film on the Brazilian coast; all four were
    // made in South Korea as far as our records show, so that line waits on him
    intro: [
      "On Jeju Island, generations of women have made their living diving into the cold waters of the Korea Strait.",
      "Across a collection of films with Patagonia, we’ve explored the deeply personal relationships between people and the ocean, bringing stories of cultural heritage, mental health and marine conservation to international audiences.",
      "The collaboration includes *Lessons from Jeju*, *Daughter of the Sea* and *Hot Pink Dolphins*.",
    ],
    summary:
      "A film series for Patagonia's Marine Protected Areas campaign, led by the story of a woman who returns to Mara Island to dive with the haenyeo.",
    brief:
      "Patagonia asked for character-driven films about the power of nature, made to move people to act. At the heart of it was a campaign for marine protected areas in South Korea, home to the haenyeo, the island women who dive these waters.",
    approach:
      "We told it through one woman's homecoming. In Daughter of the Sea, directed by Nicole Gormley, she leaves corporate Seoul and returns to Mara Island to dive with the haenyeo, as her mother and grandmother did. Around it sit three more films: Lessons from Jeju, Hot Pink Dolphins and Jalpi.",
    results:
      "The campaign and Daughter of the Sea helped gather hundreds of thousands of petition signatures, supporting the wider work of local advocates and conservation partners behind five marine protected areas passed in South Korea. The four films have drawn more than 5 million views: 3.1 million on Instagram and more than 1.9 million on YouTube, across Patagonia's global and Korean channels. Along the way they earned six festival wins and honors and more than five official selections, among them the Jackson Wild Media Award for Daughter of the Sea, a Mountainfilm Official Selection, two awards at the Woods Hole Film Festival and the No Man's Land Award.",
    deliverables: [
      "Daughter of the Sea, an 18-minute documentary",
      "Lessons from Jeju, a 13-minute documentary",
      "Hot Pink Dolphins, a 5-minute documentary, with 30- and 15-second trailers and cutdowns",
      "Jalpi, a 7-minute documentary, with 30- and 15-second trailers and cutdowns",
      "A campaign stills package",
      "Released across YouTube, Instagram, Facebook, TikTok and Patagonia's website",
    ],
    credits: {
      lines: [{ role: "Director", names: "Nicole Gormley (Daughter of the Sea, Lessons from Jeju)" }],
    },
    imageProject: "daughter-of-the-sea",
    frames: framegrabs("patagonia", [1, 2, 3, 4, 5, 7, 8, 9, 11, 12, 14, 15, 16, 17, 18]),
    imageAlt: "Daughter of the Sea — a haenyeo diver underwater",
    metrics: [
      { value: "5M+", label: "Combined views", note: "Instagram and YouTube", feature: true },
      { value: "3.1M", label: "Instagram views", note: "@patagonia, @patagoniafilms, @patagoniakorea and @backroadspictures" },
      { value: "1.9M+", label: "YouTube views", note: "@patagonia and @patagoniakorea" },
      { value: "5", label: "Marine Protected Areas passed", short: "Marine protected areas supported through advocacy", note: "In South Korea, with the campaign's help", feature: true },
      { value: "6", label: "Festival wins and honors", note: "Plus 5+ official selections" },
      { value: "4", label: "Films", short: "Documentary films", feature: true },
    ],
    // Official laurels from the team Drive: the "Laurels" folder, and the
    // International Ocean Film Festival laurel lifted from the Daughter of the
    // Sea artwork (Daughter of the Sea > Stills). Woods Hole laurels from
    // Lukas: both 2023 awards were for Daughter of the Sea (festival's 2023
    // results); the 2020 selection was Lessons from Jeju.
    laurels: [
      {
        top: "Winner",
        name: "Jackson Wild Awards",
        detail: "Best People & Nature Short",
        year: "2023",
        image: "/images/laurels/05-jackson-wild-2023.png",
      },
      {
        top: "Official Selection",
        name: "Mountainfilm",
        year: "2023",
        image: "/images/laurels/11-mountainfilm-2023.png",
      },
      {
        top: "Official Selection",
        name: "Banff Centre Mountain Film and Book Festival",
        detail: "Daughter of the Sea",
        year: "2023",
        image: "/images/laurels/36-banff-mountain-2023.png",
      },
      {
        top: "Official Selection",
        name: "International Ocean Film Festival",
        year: "2024",
        image: "/images/laurels/26-international-ocean-film-festival-2024.png",
      },
      {
        top: "Official Selection",
        name: "All Living Things Environmental Film Festival",
        detail: "Daughter of the Sea",
        year: "2025",
        image: "/images/laurels/35-alt-eff-selection-2025.png",
      },
      {
        top: "Jury Award",
        name: "Woods Hole Film Festival",
        detail: "Runner-up, Best Documentary Short, Daughter of the Sea",
        year: "2023",
        image: "/images/laurels/27-woods-hole-jury-award-2023.png",
      },
      {
        top: "Directors' Choice",
        name: "Woods Hole Film Festival",
        detail: "Best Cinematography, Short Documentary, Daughter of the Sea",
        year: "2023",
        image: "/images/laurels/28-woods-hole-directors-choice-2023.png",
      },
      {
        top: "Official Selection",
        name: "Woods Hole Film Festival",
        detail: "Lessons from Jeju",
        year: "2020",
        image: "/images/laurels/30-woods-hole-selection-2020.png",
      },
      {
        top: "Official Selection",
        name: "Cannes Short Film Festival",
        detail: "Lessons from Jeju",
        year: "2020",
        image: "/images/laurels/37-cannes-short-2020.png",
      },
    ],
    projectSlugs: ["daughter-of-the-sea", "lessons-from-jeju", "hot-pink-dolphins", "jalpi"],
  },
  {
    slug: "spotify-delta",
    partner: "Spotify × Delta Air Lines",
    logos: [
      { src: "/images/case-studies/logos/spotify.png", width: 797, height: 240, displayHeight: 54 },
      { src: "/images/case-studies/logos/delta.png", width: 1552, height: 240, displayHeight: 40 },
    ],
    title: "The Passport Sessions",
    where: { place: "Medellín & Los Angeles", detail: "2 cities" },
    years: "2023–24",
    focus: "Music & travel",
    tags: ["Branded entertainment", "Music", "Travel", "International production"],
    intro: [
      "Two cities. Four musicians. One original song.",
      "Created for Spotify and Delta Air Lines, *The Passport Sessions* brings artists from different corners of the world together to explore a new city, discover its musical culture and create something entirely their own.",
      "We followed the creative process from the streets to the recording studio, producing a series designed for social audiences and in-flight entertainment.",
      "The series received a 2025 Webby Award.",
    ],
    summary: "A Webby Award-winning music and travel series made with Spotify and Delta.",
    brief:
      "Spotify was building a songwriter series to carry music across borders, and Delta wanted it on board. Together they asked us to develop, write and produce a social-first series for their in-flight partnership, one that would work as well on a seatback screen as in a social feed.",
    approach:
      "Each episode brings four of Spotify's artists together in one city for a long weekend: two days in the studio writing, producing and performing an original track, and a day out in the city that shapes it. The first episode was shot in Colombia; the second, made with Tooth & Melody, in Los Angeles.",
    results:
      "The Passport Sessions won the 2025 Webby Award for Social Content Series: Arts, Culture & Lifestyle. On board, the films reach more than 165,000 seatback screens across Delta's global fleet, and the series has drawn 1.1 million views on Instagram.",
    deliverables: [
      "The Passport Sessions: Colombia, a 19-minute documentary",
      "The Passport Sessions: Los Angeles, a 15-minute documentary",
      "One-minute trailers",
      "A campaign stills package",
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
      { value: "1.1M", label: "Instagram views", feature: true },
      { value: "165K+", label: "Seatback screens", note: "In-flight across Delta's global fleet", feature: true },
      { value: "2025", label: "Webby Award winner", award: true, feature: true },
      { value: "2", label: "Films", note: "Medellín, Colombia and Los Angeles" },
    ],
    partners: ["Spotify", "Delta Air Lines"],
    laurels: [
      {
        top: "Winner",
        name: "Webby Awards",
        detail: "Social: Arts, Culture & Lifestyle",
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
    title: "Life along the world’s rivers.",
    where: { place: "The Nile to the Amazon", detail: "Rivers worldwide" },
    years: "2023–24",
    focus: "Rivers & livelihoods",
    tags: ["Original series", "Environmental storytelling", "Global production"],
    intro: [
      "Rivers shape the way we live, work, travel and feed our families.",
      "Across eight short documentaries, we followed the people whose lives and livelihoods are inseparable from these waterways, exploring the cultures, environmental pressures and local initiatives shaping their future.",
      "The series brought together international crews, local collaborators and a shared interest in telling environmental stories through the people closest to them.",
    ],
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
      { value: "2.2M", label: "YouTube views", feature: true },
      { value: "2024", label: "Gold Telly Award", award: true, feature: true },
      { value: "8", label: "Films", feature: true },
    ],
    // From the "RAL Case Study" doc in the Drive. Telly artwork from Lukas; the
    // rest are the Rivers Are Life laurels in the Drive "Laurels" folder
    laurels: [
      {
        top: "Gold",
        name: "Telly Awards",
        detail: "Life Afloat",
        year: "2024",
        image: "/images/laurels/29-telly-gold-2024.png",
      },
      { top: "Best Cinematography", name: "Golden State Film Festival", detail: "Life Afloat", year: "2025", image: "/images/laurels/44-golden-state-best-cinematography-2025.png" },
      { top: "Winner", name: "Dana Point Film Festival", detail: "Best Environmental Short, Mr. Trash Wheel", year: "2024", image: "/images/laurels/45-dana-point-best-environmental-short-2024.png" },
      { top: "Honorable Mention", name: "LA Film & Documentary Awards", detail: "Cinematography, Life Afloat", year: "2025", image: "/images/laurels/46-la-film-documentary-hm-cinematography-2025.png" },
      { top: "Official Selection", name: "Wild & Scenic", detail: "Study Aboard, Chasing the Bono", year: "2024", image: "/images/laurels/47-wild-and-scenic-2024.png" },
      { top: "Official Selection", name: "Lookout Wild", detail: "Study Aboard, The Conservation Kid", year: "2024", image: "/images/laurels/48-lookout-wild-2024.png" },
      { top: "Official Selection", name: "Colorado Environmental Film Festival", detail: "Study Aboard", year: "2024", image: "/images/laurels/49-colorado-environmental-2024.png" },
      { top: "Official Selection", name: "Cambodia International Film Festival", detail: "Life Afloat", image: "/images/laurels/50-cambodia-international.png" },
    ],
    testimonial: {
      quote:
        "I have had the good fortune to collaborate with Backroads Pictures on several projects and they are a dream team from start to finish. Peter Goetz has an exceptional eye, and his skilled field direction coupled with talented crews always yields stunning footage deep with storytelling layers. Kevin Hoban is a detailed and dedicated producer with a strong story sense and excellent communication every step of the way. In Post, the stories truly come to life thanks to top-notch talent and a consistent creative vision in the edit bay.\n\nWhen we hire Backroads—whether it be for a domestic short doc, an international multi-part series or anything in-between—I trust that our project is in great hands. They are the full package and consistently go above and beyond. I would never hesitate to work with Backroads Pictures!",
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
    where: { place: "South Sorong & beyond", detail: "6 countries" },
    years: "2023–26",
    focus: "Forests & Indigenous guardianship",
    summary:
      "Children of Papua, a portrait of Indigenous forest guardians in South Sorong, and restoration stories from Colombia to Cambodia.",
    brief:
      "Conservation International works alongside the communities who protect the world's forests. For the Priceless Planet Coalition, formed with Mastercard to plant 100 million trees across 18 projects on six continents, it asked us to show the people behind the mission, and the effort to bring ancestral knowledge and today's restoration science together. In South Sorong, Indonesia, it asked us to tell the story of the Indigenous Papuans who keep their forest standing.",
    approach:
      "Much of this work happens with Indigenous communities, in places where access is earned, not granted. We began in Colombia with the Arhuaco people, then travelled to Oaxaca, Portugal, Cambodia and the Philippines. In South Sorong we made Children of Papua with Studio Birthplace: three Indigenous Papuans on what it means to inherit a living forest, protect it as their ancestors did and pass it on. Everywhere, we built trust before the cameras came out and treated every story with care.",
    results:
      "Six films from six countries and more than 20 deliverables across formats, putting faces to conservation on the ground, from the Priceless Planet Coalition's 100-million-tree restoration effort to the forests of South Sorong. Together they have drawn more than a million views on social.",
    deliverables: [
      "Six 3- to 8-minute documentaries: Children of Papua (made with Studio Birthplace), and Colombia, Oaxaca (Mexico), Portugal, Cambodia and the Philippines for the Priceless Planet Coalition",
      "Six 30-second cutdowns",
      "A campaign stills package",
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
    imageAlt: "Children of Papua — elders walking through the forest in South Sorong",
    metrics: [
      { value: "1M+", label: "Combined social views", short: "Social views", feature: true },
      { value: "20+", label: "Deliverables", note: "Films, cutdowns and stills, across formats" },
      { value: "100M", label: "Trees", note: "The Priceless Planet Coalition's global restoration goal" },
      { value: "6", label: "Films", feature: true },
    ],
    partners: ["Conservation International", "Mastercard Priceless Planet Coalition"],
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
    where: { place: "Ten countries", detail: "9 projects" },
    years: "2024–25",
    focus: "Climate & community",
    summary:
      "Films for Verra's impact campaigns, meeting the people behind certified climate and community projects.",
    brief:
      "Verra sets the world's leading standards for climate action and sustainable development. For its Impact Campaign it wanted to show, on the ground, what those standards change, for the climate, for nature and for people. In Verra's own words: “There is a story behind every credit.”",
    approach:
      "We travel to certified projects to find the people at their heart: project developers, scientists and the communities who live with the results. Each film starts with discovery calls, casting and a creative plan, then interviews and vérité in the field, from Kenya and Senegal to Guatemala's Caribbean coast and Pakistan. Much of it is people telling their own stories on camera, so we treat every interview with respect.",
    results:
      "Eleven films so far, from nine flagship projects in ten countries, and a partnership Verra renewed into 2025. Together the projects on screen have reduced or avoided more than 20 million tonnes of verified CO₂e and reach more than 9 million community members and farmers. Verra's team tells us partners and participants keep noticing how thoughtfully the interviews are handled, and that the people on screen feel seen and honored.",
    deliverables: [
      "Eleven 3- to 6-minute documentaries",
      "Eleven 30-second social cutdowns",
      "Eleven 15-second social cutdowns",
      "A campaign stills package",
    ],
    image: "/images/case-studies/verra-guatemala.jpg",
    imageAlt: "A Verra impact film in Caribbean Guatemala",
    // The CO₂e and community figures don't count the Brazil films yet
    metrics: [
      { value: "20M+", label: "Tonnes of verified CO₂e reduced or avoided", short: "tonnes CO₂e reduced", feature: true },
      { value: "9M+", label: "Community members and farmers impacted", feature: true },
      { value: "9", label: "Flagship projects", note: "Across 10 countries" },
      { value: "11", label: "Films", feature: true },
    ],
    partners: [
      "Verra",
      "Agreena",
      "DelAgua",
      "Quadriz",
      "FUNDAECO",
      "TIST",
      "Delta Blue Carbon",
      "ACC",
      "TTG Brazil",
      "Manoa Florestal",
    ],
    testimonial: {
      quote:
        "Working with Backroads is one of the highlights of my job. Collaborating with their team on our impact campaign videos is energizing and creatively fulfilling. Their partnership helps us bring meaningful stories to life with clarity and heart.\n\nThey help us stay focused on the story we're trying to tell. They're also nimble and collaborative when we need quick solutions or creative workarounds.\n\nThey balance artistry and logistics. They help us stay within budget and on schedule without compromising the integrity or beauty of the work. They are expert story-shapers, brilliant at helping to identify the most compelling characters and moments to bring each narrative to life.\n\nEvery member of their team brings respect and emotional intelligence to the process. We consistently hear from partners and participants about how thoughtfully Backroads handles interviews and sensitive situations. It matters deeply to us that people feel seen, and honored in the process and Backroads delivers on that.\n\nOrganized, communicative, thoughtful, and always up for the next challenge. I feel lucky to have Backroads as a creative partner.",
      role: "Verra",
    },
    projectSlugs: [],
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}
