/*
 * "Take the long way" — Peter's expanded founder's story for /our-story, as
 * sent in his About Page Copy email (Dec 2026). Inline marks: *title* sets
 * italics, [text](url) a link. Pull quotes sit beside the chapter they
 * come from.
 *
 * Before the archival photography goes in: review permissions and privacy
 * around the Telegraph Avenue photographs and personal histories, and confirm
 * the production credits.
 */

export interface StoryPhoto {
  src: string;
  alt: string;
  /** width / height of the frame it's shown in */
  ratio: number;
  position?: string;
  /** Runs up the edge of the picture */
  credit?: string;
}

/*
 * Each chapter is laid out one of two ways: with a picture and/or a quote
 * beside it (`side`, on the left or right), or, with nothing beside it, as a
 * heading and two columns of text. `wide` runs a picture across the page
 * above the chapter.
 */
export interface StoryChapter {
  heading: string;
  paragraphs: string[];
  side?: "left" | "right";
  photo?: StoryPhoto;
  pullQuote?: string[];
  wide?: StoryPhoto;
}

export const storyLead: StoryPhoto = {
  src: "/images/our-story/peter-indonesia.jpg",
  alt: "Peter Goetz bends to look through a film camera at a roadside stall in Indonesia, a palm tree behind him",
  ratio: 4 / 5,
  position: "50% 78%",
  credit: "Peter Goetz, Indonesia",
};

export const ourStory: StoryChapter[] = [
  {
    heading: "A chance encounter at 30,000 feet.",
    paragraphs: [
      "I have my grandmother’s birthday to thank for a career in filmmaking.",
      "It was the early 2000s, and I was a junior at UC Berkeley, studying sociology and communications and working as a photojournalist for [The Daily Californian](https://www.dailycal.org/).",
      "At the time, I had a mild obsession with the photography of Sebastião Salgado. I was captivated by the humanity in his images, the dignity of the people he photographed and his willingness to spend years immersing himself in worlds most of us would never encounter.",
      "I wanted to understand how someone could get that close.",
      "So I started wandering the streets of Berkeley with a camera.",
    ],
  },
  {
    heading: "Telegraph Avenue.",
    side: "right",
    photo: {
      src: "/images/our-story/wing-mirror.jpg",
      alt: "A photographer caught in the wing mirror of a moving vehicle, camera in hand",
      ratio: 3 / 2,
      credit: "Photo by Mike Bec",
    },
    paragraphs: [
      "One of my earliest photo essays followed seven young people living on the streets around Telegraph Avenue, just a few blocks from where I attended classes.",
      "One of them went by Turtle. He’d grown up among members of the Hells Angels after being abandoned by his birth family. Others were graffiti artists who traveled the freight train routes up and down the Pacific Coast, carrying their belongings on their backs and leaving traces of themselves on the sides of boxcars.",
      "I became fascinated by their resourcefulness, their friendships, their individual histories and the unconventional families they’d assembled along the way.",
      "There I was, attending lectures on social structures, inequality and human behavior at one of the world’s great universities, and some of the most interesting lessons I was learning were taking place a few hundred yards outside the classroom.",
      "Eventually, I decided to bring the two worlds together.",
    ],
  },
  {
    heading: "Students of the streets.",
    side: "left",
    paragraphs: [
      "I was taking a sociology course on social deviance when I invited all seven of them to join us for a panel discussion in one of Berkeley’s lecture halls.",
      "They came.",
      "The people I’d been photographing sat at the front of the room, fielding questions from university students who, in many cases, had walked past them every day without ever making eye contact.",
      "Here were two subcultures occupying the same few city blocks, sharing sidewalks, coffee shops and street corners, yet living almost entirely separate lives.",
      "University students and students of the streets.",
      "For an afternoon, they had each other’s undivided attention.",
      "It remains one of the most gratifying experiences of my time at Berkeley.",
      "I’d set out to make a photo essay. Somewhere along the way, the photographs had become an introduction, and the introduction had led to a conversation that might otherwise never have happened.",
      "I didn’t have the language for it then, but I think that afternoon had a great deal to do with the kind of filmmaker I would eventually become.",
      "Photography gave me a reason to introduce myself to people I might otherwise have passed on the street.",
      "I’ve always loved that about a camera.",
    ],
    pullQuote: ["University students and students of the streets.", "For an afternoon, they had each other’s undivided attention."],
  },
  {
    heading: "A semester in Spain.",
    side: "right",
    photo: {
      src: "/images/our-story/sea-window.jpg",
      alt: "A man in sunglasses by an open window, a crowded terrace and the sea beyond, in black and white",
      ratio: 3 / 2,
      credit: "Photo by Mike Bec",
    },
    paragraphs: [
      "By then, I’d developed a fairly serious appetite for getting lost.",
      "A semester abroad in Spain had introduced me to another language, the pleasures of long lunches and the occasional consequences of questionable judgment, including running with the bulls in Pamplona.",
      "I came home speaking Spanish and increasingly convinced that whatever I ended up doing for a living, I wanted it to involve a considerable amount of time somewhere else.",
      "I just hadn’t figured out how to pull that off.",
      "Then I boarded a flight to visit my grandmother for her birthday.",
      "Sitting beside me was a National Geographic producer named Jon Barlow. He’d been in Lake Tahoe filming the avalanche rescue dogs and ski patrol at what was then Squaw Valley.",
      "I was captivated.",
      "Here was someone who’d figured out how to make a living traveling the world, meeting interesting people and telling their stories.",
      "I gave him my email address and, probably with considerably more enthusiasm than restraint, made a case for why he should take me along sometime.",
      "A month later, he got in touch.",
    ],
  },
  {
    heading: "The least qualified man for the job.",
    paragraphs: [
      "Jon had heard that a cameraman named Michael Dean was looking for an assistant for the upcoming fifth season of *Survivor*.",
      "Michael was a seasoned photojournalist who’d covered the armed conflict in Colombia for the Associated Press before finding his way into television.",
      "I had absolutely no experience in television.",
      "Fortunately, we had a few other things to talk about.",
      "We bonded over the photography of Sebastião Salgado, a shared affection for Latin America and an interest in the lives of people far removed from our own. I spoke Spanish, had spent much of the previous year photographing the streets of Berkeley and was willing to go just about anywhere.",
      "Somewhere in the course of that conversation, Michael decided to take a chance on me.",
      "I had a summer job.",
    ],
  },
  {
    heading: "An unconventional education.",
    side: "left",
    photo: {
      src: "/images/our-story/boat-dusk.jpg",
      alt: "Figures in silhouette on a small covered boat at dusk, the sky burning orange behind them",
      ratio: 16 / 9,
    },
    paragraphs: [
      "The summer between my junior and senior years at Berkeley, I found myself on Ko Tarutao, a remote island off the coast of Thailand, a former penal colony that a fair number of our crew were convinced was haunted.",
      "I was twenty-one years old, working as a camera assistant on one of the biggest television shows in the world.",
      "The following season took me deep into the Brazilian Amazon, where I spent two months living along the Rio Negro, hours by boat from Manaus.",
      "I loved the camaraderie, the unfamiliar languages, the ingenuity of a good crew and the occasionally absurd logistics of producing television in places where very little goes according to plan.",
      "There was an entire world behind the camera that I’d known nothing about. An international community of filmmakers, adventurers, technicians, local producers and wonderfully eccentric characters who’d somehow managed to turn their curiosity into a profession.",
      "I’d found my people.",
      "It was an education in filmmaking. It was an even better education in human nature.",
    ],
    pullQuote: ["It was an education in filmmaking. It was an even better education in human nature."],
  },
  {
    heading: "A little sociology in the jungle.",
    paragraphs: [
      "Back at Berkeley, I began looking at *Survivor* through a different lens.",
      "Here was a group of strangers brought together in an unfamiliar environment, asked to establish a social order, negotiate scarce resources, distribute labor, form alliances and ultimately compete for a million dollars.",
      "It was hard to imagine a more interesting sociology experiment.",
      "I ended up writing my senior thesis on the social dynamics of *Survivor* and the parallels between the show’s evolving tribal structures and the emergence of modern capitalist societies.",
      "I interviewed host Jeff Probst, executive producer Mark Burnett and members of the producing team, several of whom took the time to read the finished thesis.",
      "Apparently, they liked it.",
      "The year after graduation, I was back in the field, this time as a segment producer on *Survivor* in Panama.",
    ],
  },
  {
    heading: "Little red envelopes.",
    paragraphs: [
      "In 2006, between television assignments, I directed an independent documentary about a young Peruvian surfer named Sofía Mulánovich.",
      "*Sofia* followed her journey from the beaches of Punta Hermosa to the pinnacle of professional surfing, becoming Peru’s first world surfing champion.",
      "The film won Best Documentary at SURFER Magazine’s Surfer Poll Awards and eventually found its way into homes across North America through Netflix, back when movies arrived in little red envelopes.",
      "There was something about making that film that I couldn’t shake.",
      "The freedom to follow someone’s life. The intimacy that develops over time. The pleasure of discovering a story without knowing exactly where it will end.",
      "It reminded me of those early days walking Telegraph Avenue with a camera.",
      "And of what had drawn me to Salgado’s photographs in the first place.",
      "The opportunity to spend enough time in somebody else’s world to begin to understand it.",
      "I wanted to do more of that.",
    ],
  },
  {
    heading: "North to Alaska.",
    side: "right",
    photo: {
      src: "/images/about/glacier-landing-peter-goetz-hd.jpg",
      alt: "A ski plane landed on a glacier in Alaska, with three people standing beside it",
      ratio: 4 / 5,
      position: "50% 72%",
      credit: "Glacier landing, Alaska / Photo by Peter Goetz",
    },
    wide: {
      src: "/images/our-story/campfire.jpg",
      alt: "A crew gathers around a campfire at dusk, an orange dome tent and snow-covered mountains behind them",
      ratio: 16 / 9,
      position: "50% 45%",
    },
    paragraphs: [
      "Television kept calling.",
      "Over the following years, I worked my way through the ranks of adventure television, eventually becoming a showrunner and executive producer on increasingly ambitious productions around the world.",
      "Some of my happiest years in the field were spent in Alaska.",
      "As a co-executive producer on National Geographic’s *Ultimate Survival Alaska*, I helped lead three-month expeditions across the state, traversing mountain ranges, glaciers, vast river systems and some of the most beautiful country I’ve ever seen.",
      "There were bush planes, long stretches of unpredictable weather, more than a few encounters with wildlife and a considerable amount of time spent figuring out how to get ourselves and our equipment from one improbable location to another.",
      "It was physically demanding, occasionally ridiculous and enormously rewarding work.",
      "But there was another expedition, much farther north, that would change the direction of my career.",
    ],
  },
  {
    heading: "A bear at the edge of the world.",
    side: "left",
    photo: {
      src: "/images/our-story/alaska-snow.jpg",
      alt: "A filmmaker in a red plaid coat and mittens cradles a cinema camera in a snowy field, frost in his beard",
      ratio: 4 / 5,
      position: "50% 70%",
      credit: "Alaska / Photo by Leco Moura",
    },
    paragraphs: [
      "We were in Kaktovik, a small Iñupiat community on Alaska’s Arctic coast, filming an episode of National Geographic’s *Die Trying*.",
      "I was showrunning the series, and among our crew was a young filmmaker named [Nicole Gormley](https://www.nicolegormley.com/).",
      "We’d traveled north with bear experts searching for evidence of an unusual animal, a rare hybrid between a polar bear and a grizzly.",
      "It had all the ingredients of a compelling hour of adventure television.",
      "What stayed with me was everything happening around the edges of the assignment.",
      "The retreating sea ice. The changing movements of wildlife. The implications for a community whose relationship with the Arctic stretched back generations.",
      "It was the first time I remember feeling the consequences of climate change so personally.",
      "Here, at the northern edge of Alaska, was a canary in the coal mine.",
      "There was a much larger story unfolding in front of us, and I wanted the time to understand it.",
    ],
  },
  {
    heading: "Finding our own way.",
    side: "right",
    photo: {
      src: "/images/our-story/river-crew.jpg",
      alt: "Two filmmakers stand thigh-deep in a river beside a jet ski, one lining up a camera wrapped against the water",
      ratio: 4 / 5,
      position: "50% 62%",
      credit: "Photo by Mike Bec",
    },
    paragraphs: [
      "By then, I’d spent more than a decade learning how to make television under pressure. I’d worked alongside incredibly talented people, traveled to places I’d only dreamed of visiting and been given opportunities for which I remain deeply grateful.",
      "I’d also grown increasingly restless with the demands of a medium that often rewarded spectacle, conflict and certainty at the expense of complexity.",
      "I wanted to slow down.",
      "To spend more time researching, listening and getting to know the people I filmed. To follow a story wherever it led, even when it upended everything I thought I knew about it.",
      "I wanted to return to the kind of journalism that had interested me as a student, with the benefit of a few more miles under my belt and a considerably better understanding of how to make a film.",
      "Above all, I wanted to make films I could watch sitting shoulder to shoulder with the people in them, knowing I’d taken the time to understand their lives and honor their stories.",
      "In 2016, I founded Backroads Pictures with the help of my friend, fellow producer and co-founder Kevin Hoban.",
      "Kevin and I shared a belief that we could build an independent home for filmmakers who wanted to pursue stories with greater depth, creative freedom and purpose. He played an instrumental role in shaping the company’s first decade, and much of what Backroads is today grew out of those early years together.",
      "The name came naturally.",
      "After years of traveling the world, we’d learned that some of the most interesting things happen when you’re willing to take the long way around.",
    ],
    pullQuote: ["I wanted to make films I could watch sitting shoulder to shoulder with the people in them."],
  },
  {
    heading: "Coming full circle.",
    side: "left",
    photo: {
      src: "/images/impact/headers/amani-camera.jpg",
      alt: "A boy in a white school shirt lifts a camera to his eye as wildfire smoke rises behind him in Laikipia, Kenya",
      ratio: 1,
      position: "68% 50%",
      credit: "Searching for Amani / Laikipia, Kenya",
    },
    paragraphs: [
      "In the years since, I’ve had the good fortune to build a company around people whose talent, curiosity and friendship continue to inspire me.",
      "We’ve made films about musicians and mountain guides, Indigenous leaders and inventors, ocean conservationists, engineers and young people determined to understand the world they’re inheriting.",
      "We’ve collaborated with organizations as diverse as Patagonia, National Geographic, Spotify, Delta Air Lines, Airbnb, Conservation International and Global Citizen.",
      "And that early expedition to the Arctic marked the beginning of a creative relationship that continues today.",
      "Years later, Nicole and I found ourselves working together in Kenya alongside Kenyan co-director Debra Aroko and an international team of filmmakers on a documentary called *Searching for Amani*.",
      "At the center of the film was Simon Ali, a thirteen-year-old aspiring journalist with a camera, an insatiable curiosity and a determination to uncover the truth about his father’s murder.",
      "As a devastating drought transformed the landscape around him, Simon’s investigation revealed a much larger story about the consequences of a changing climate.",
      "The film premiered at Tribeca, traveled to audiences around the world and received an Emmy nomination for Outstanding Social Issue Documentary.",
      "In many ways, it was the kind of film I’d been searching for all those years ago in Alaska.",
      "But watching Simon pick up a camera, introduce himself to strangers and ask questions that adults sometimes struggled to answer, I found myself thinking about Berkeley.",
      "About Telegraph Avenue. About Turtle and the freight train riders. About seven young people sitting at the front of a university lecture hall, answering questions from students who’d spent years walking past them.",
      "More than twenty years and a hundred countries later, I was still fascinated by the same thing.",
      "What happens when we stop long enough to really see one another.",
      "That afternoon in Berkeley, a camera had been my excuse to start a conversation.",
      "In many ways, it still is.",
    ],
  },
];
