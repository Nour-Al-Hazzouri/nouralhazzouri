export type FeaturedAiLevel = "none" | "partial" | "full";

export interface FeaturedProject {
  slug: string;
  name: string;
  category: "personal" | "internship" | "the-odin-project";
  description: string;
  startDate?: string;
  endDate?: string;
  repoUrl: string;
  aiLevel: FeaturedAiLevel;
  portfolioUrl: string;
}

export const FEATURED_PROJECTS: readonly FeaturedProject[] = [
  {
    slug: "nouralhazzouri",
    name: "nouralhazzouri",
    category: "personal",
    description:
      "My personal web ecosystem—split into focused sites sharing the same design system, handwriting accents, and accessible navigation.",
    repoUrl: "https://github.com/Nour-Al-Hazzouri/nouralhazzouri",
    aiLevel: "full",
    portfolioUrl:
      "https://nouralhazzouri.com/projects/personal/nouralhazzouri",
  },
  {
    slug: "majorly",
    name: "Majorly",
    category: "personal",
    description:
      "An academic concierge that matches a student's skills and interests with data-backed college majors and career paths.",
    startDate: "2026-01",
    endDate: "2026-01",
    repoUrl: "https://github.com/Nour-Al-Hazzouri/majorly",
    aiLevel: "full",
    portfolioUrl: "https://nouralhazzouri.com/projects/personal/majorly",
  },
  {
    slug: "pharmy",
    name: "Pharmy",
    category: "internship",
    description:
      "Map-based medicine availability platform helping patients find nearby pharmacies that stock a specific medicine.",
    startDate: "2025-11",
    endDate: "2026-01",
    repoUrl: "https://github.com/Nour-Al-Hazzouri/techtalks-pharmy-nextjs-g",
    aiLevel: "full",
    portfolioUrl: "https://nouralhazzouri.com/projects/internship/pharmy",
  },
];
