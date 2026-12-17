export type WorkSection = "featured" | "branded" | "tv-film" | "originals";

export interface Project {
  id: string;
  slug: string;
  title: string;
  client: string;
  director: string;
  category: "commercial" | "documentary" | "branded" | "film" | "music-video";
  section: WorkSection;
  tags: string[];
  featured: boolean;
  thumbnailUrl: string;
  hoverVideoUrl: string;
  videoUrl: string;
  videoProvider: "vimeo" | "youtube" | "direct";
  videoId?: string;
  videoHash?: string;
  year: number;
  description?: string;
  credits?: Credit[];
  order: number;
  /** Position within each Work tab it appears in (falls back to `order`) */
  sectionOrder?: Partial<Record<WorkSection, number>>;
  /** Opens its own stand-alone film page (see src/data/features.ts) instead of the player pop-up */
  featurePage?: boolean;
  /** Zoom (and nudge, in % of the card) that crops black bars baked into the
      thumbnail image. Measured per thumbnail; the still image only. */
  thumbCrop?: { scale: number; x: number; y: number };
  /** Partner logos laid over the still thumbnail (white, with a soft shadow) */
  brandMark?: BrandMark;
}

export interface BrandLogo {
  src: string;
  alt: string;
  /** The logo file's own proportions */
  width: number;
  height: number;
}

export interface BrandMark {
  /** Side by side, drawn at the same height */
  logos: BrandLogo[];
  /** Corner (default) or centred along the top */
  position?: "top-left" | "top-center";
}

export interface Credit {
  role: string;
  name: string;
}

export interface Director {
  id: string;
  slug: string;
  name: string;
  title: string;
  bio: string;
  headshotUrl: string;
  /** CSS object-position value to center face in crop, e.g. "50% 30%" */
  objectPosition?: string;
  projectSlugs: string[];
  socialLinks?: {
    instagram?: string;
    website?: string;
    linkedin?: string;
  };
}

export interface Client {
  id: string;
  name: string;
  logoUrl: string;
  url?: string;
  order: number;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  photoUrl: string;
  bio?: string;
  linkedin?: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface DeckTeamMember {
  name: string;
  role: string;
  initials: string;
  bio: string;
  photo?: string;
}

export interface Deck {
  slug: string;
  headline: string;
  subtitle: string;
  synopsis: string;
  whyItMatters: string;
  team: DeckTeamMember[];
  festivals: string[];
  ctaText: string;
  ctaDescription: string;
  images: string[];
  frameGrabs: string[];
}
