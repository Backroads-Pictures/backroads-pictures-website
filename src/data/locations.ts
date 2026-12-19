/* Places we've filmed. Used by the globe on About and by the "Born in Alaska"
   word stream. `country` is set where the pin is a state or city. */

export interface Location {
  name: string;
  lat: number;
  lng: number;
  country?: string;
}

export const SHOOTING_LOCATIONS: Location[] = [
  // ── US ──
  { country: "United States", name: "Alaska", lat: 64.2, lng: -152.5 },
  { country: "United States", name: "Hawaii", lat: 21.3, lng: -157.8 },
  { country: "United States", name: "Florida", lat: 25.8, lng: -80.2 },
  { country: "United States", name: "Tennessee", lat: 36.2, lng: -86.8 },
  { country: "United States", name: "California", lat: 34.1, lng: -118.2 },
  { country: "United States", name: "New York", lat: 40.7, lng: -74.0 },
  // ── Latin America (major countries, spaced out) ──
  { name: "Mexico", lat: 19.4, lng: -99.1 },
  { name: "Guatemala", lat: 14.6, lng: -90.5 },
  { name: "Costa Rica", lat: 9.9, lng: -84.1 },
  { name: "Panama", lat: 9.0, lng: -79.5 },
  { name: "Cuba", lat: 23.1, lng: -82.4 },
  { name: "Dominican Republic", lat: 18.5, lng: -69.9 },
  { name: "Colombia", lat: 4.7, lng: -74.1 },
  { name: "Venezuela", lat: 10.5, lng: -66.9 },
  { name: "Ecuador", lat: -0.2, lng: -78.5 },
  { name: "Peru", lat: -12.0, lng: -77.0 },
  { name: "Bolivia", lat: -16.5, lng: -68.1 },
  { name: "Brazil", lat: -15.8, lng: -47.9 },
  { name: "Chile", lat: -33.4, lng: -70.6 },
  { name: "Argentina", lat: -34.6, lng: -58.4 },
  { name: "Uruguay", lat: -34.9, lng: -56.2 },
  // ── Europe (well-spaced representatives) ──
  { name: "Iceland", lat: 64.1, lng: -21.9 },
  { name: "Ireland", lat: 53.3, lng: -6.3 },
  { name: "UK", lat: 51.5, lng: -0.1 },
  { name: "Portugal", lat: 38.7, lng: -9.1 },
  { name: "Spain", lat: 40.4, lng: -3.7 },
  { name: "France", lat: 48.9, lng: 2.3 },
  { name: "Germany", lat: 52.5, lng: 13.4 },
  { name: "Switzerland", lat: 46.9, lng: 7.4 },
  { name: "Italy", lat: 41.9, lng: 12.5 },
  { name: "Croatia", lat: 45.8, lng: 16.0 },
  { name: "Greece", lat: 37.9, lng: 23.7 },
  { name: "Turkey", lat: 41.0, lng: 28.9 },
  { name: "Romania", lat: 44.4, lng: 26.1 },
  { name: "Poland", lat: 52.2, lng: 21.0 },
  { name: "Ukraine", lat: 50.5, lng: 30.5 },
  { name: "Finland", lat: 60.2, lng: 24.9 },
  { name: "Sweden", lat: 59.3, lng: 18.1 },
  { name: "Norway", lat: 59.9, lng: 10.7 },
  { name: "Denmark", lat: 55.7, lng: 12.6 },
  // ── Africa ──
  { name: "Morocco", lat: 34.0, lng: -6.8 },
  { name: "Senegal", lat: 14.7, lng: -17.5 },
  { name: "Egypt", lat: 30.0, lng: 31.2 },
  { name: "Kenya", lat: -1.3, lng: 36.8 },
  { name: "Uganda", lat: 0.3, lng: 32.6 },
  { name: "Rwanda", lat: -1.9, lng: 29.9 },
  { name: "South Africa", lat: -33.9, lng: 18.4 },
  // ── South & Central Asia ──
  { name: "India", lat: 28.6, lng: 77.2 },
  { name: "Nepal", lat: 27.7, lng: 85.3 },
  { name: "Bhutan", lat: 27.5, lng: 89.6 },
  // ── Southeast Asia ──
  { name: "Vietnam", lat: 21.0, lng: 105.8 },
  { name: "Thailand", lat: 13.8, lng: 100.5 },
  { name: "Cambodia", lat: 11.6, lng: 104.9 },
  { name: "Indonesia", lat: -6.2, lng: 106.8 },
  // ── East Asia ──
  { name: "Japan", lat: 35.7, lng: 139.7 },
  { country: "China", name: "Beijing", lat: 39.9, lng: 116.4 },
  { country: "China", name: "Shanghai", lat: 31.2, lng: 121.5 },
  // ── Oceania ──
  { name: "Australia", lat: -33.9, lng: 151.2 },
  { name: "New Zealand", lat: -36.8, lng: 174.8 },
  // ── Pacific Islands ──
  { name: "Palau", lat: 7.5, lng: 134.6 },
  { name: "Vanuatu", lat: -17.7, lng: 168.3 },
  { name: "Fiji", lat: -18.1, lng: 178.0 },
  { name: "Cook Islands", lat: -21.2, lng: -159.8 },
  { name: "Tahiti", lat: -17.5, lng: -149.5 },
];

/* Every country we've worked in outside the US, in pin order. */
export const COUNTRIES_WORKED: string[] = Array.from(
  new Set(
    SHOOTING_LOCATIONS.filter((l) => l.country !== "United States").map((l) => l.country ?? l.name),
  ),
);

/*
 * Places on the About globe that open a film: choose one and its title,
 * a picture and the place appear. Only released work (Light in the Lagoon
 * waits until it's announced).
 */
export interface GlobeStory {
  place: string;
  lat: number;
  lng: number;
  title: string;
  href: string;
  image: string;
}

export const GLOBE_STORIES: GlobeStory[] = [
  { place: "Laikipia, Kenya", lat: 0.3, lng: 36.9, title: "Searching for Amani", href: "/work/searching-for-amani", image: "/images/impact/headers/amani-camera.jpg" },
  { place: "Jeju, South Korea", lat: 33.4, lng: 126.5, title: "Daughter of the Sea", href: "/work/daughter-of-the-sea", image: "/images/impact/headers/haenyeo-kelp.jpg" },
  { place: "The Brazilian Amazon", lat: -3.2, lng: -52.2, title: "Juma", href: "/work/global-citizen-juma", image: "/images/impact/headers/juma-red-paint.jpg" },
  { place: "Medellín, Colombia", lat: 6.24, lng: -75.58, title: "The Passport Sessions: Colombia", href: "/work/passport-sessions-colombia", image: "/images/work/passport-sessions-colombia.jpg" },
  { place: "Los Angeles, California", lat: 34.05, lng: -118.24, title: "The Passport Sessions: LA", href: "/work/passport-sessions-la", image: "/images/case-studies/frames/spotify/frame-04.jpg" },
  { place: "Kauaʻi, Hawaiʻi", lat: 22.1, lng: -159.5, title: "Moving Mountains", href: "/work/moving-mountains", image: "/images/work/moving-mountains-cover.jpg" },
  { place: "Pine Ridge, South Dakota", lat: 43.03, lng: -102.55, title: "Dancing Warrior", href: "/work/dancing-warrior", image: "/images/decks/dancing-warrior/hero.jpg" },
  { place: "South Sorong, Papua", lat: -1.6, lng: 131.8, title: "Children of Papua", href: "/work/children-of-papua", image: "/images/capabilities/work-hd/ci-west-papua.jpg" },
  { place: "Oaxaca, Mexico", lat: 17.06, lng: -96.73, title: "Priceless Planet: Mexico", href: "/work/priceless-planet-mexico", image: "/images/capabilities/work-hd/ci-oaxaca.jpg" },
  { place: "The Philippines", lat: 12.9, lng: 121.8, title: "Priceless Planet: Philippines", href: "/work/priceless-planet-philippines", image: "/images/capabilities/work-hd/ci-philippines.jpg" },
  { place: "Baltimore, Maryland", lat: 39.29, lng: -76.61, title: "Mr. Trash Wheel", href: "/work/mr-trash-wheel", image: "https://i.vimeocdn.com/video/1877296188-fefe269be4477d78c9c7d6746780ad70d16222fac6e8e0a1cea7559ec86a2758-d_1280?region=us" },
  { place: "The Nile, Egypt", lat: 25.7, lng: 32.6, title: "Gifts of the Nile", href: "/work/gifts-of-the-nile", image: "https://i.vimeocdn.com/video/1877247062-4b45a046b4a84a9e9ab846feba00e275db4d72f34b19f847861d287c158e2065-d_1280?region=us" },
  { place: "Tonlé Sap, Cambodia", lat: 12.9, lng: 104.0, title: "Life Afloat", href: "/work/life-afloat", image: "https://i.vimeocdn.com/video/1865352528-c49ba242edd2edce0a437e6781621cfb7aaa0fbd7e5a88e2141d0d8cef275e39-d_1280?region=us" },
  { place: "Sumatra, Indonesia", lat: 0.3, lng: 102.9, title: "Chasing the Bono", href: "/work/chasing-the-bono", image: "https://i.vimeocdn.com/video/1877246746-096b43cd031e5c43c0c90f4a36d4c10227958d29a288450a3382fd328db326ce-d_1280?region=us" },
];
