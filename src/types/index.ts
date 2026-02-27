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
  projectSlugs: string[];
  socialLinks?: {
    instagram?: string;
    website?: string;
    vimeo?: string;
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
}

export interface NavLink {
  label: string;
  href: string;
}
