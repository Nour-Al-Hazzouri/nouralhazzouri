import { z } from "zod";
import {
  REPO_URL_BASE,
  categorySchema,
  projectsArraySchema,
  type Category,
  type ProjectCategorySlug,
  type ProjectEntry,
} from "./schema";

const foundationsRepoNames = [
  "odin_recipes",
  "odin_landing",
  "odin_sign-up-form",
  "odin_admin-dashboard",
  "odin_rock-paper-scissors",
  "odin_etch-a-sketch",
  "odin_calculator",
  "odin_tictactoe",
  "odin_restaurant-page",
  "odin_library",
  "odin_form-validation",
  "odin_todo-list",
  "odin_weather",
  "odin_testing-practice",
  "odin_recursion",
  "odin_linked-lists",
  "odin_hash-map",
  "odin_bst",
  "odin_knight-travails",
  "techtalks-next.js-assignments",
] as const;

const rawCategories: Category[] = [
  {
    slug: "internship",
    fullName: "Internship",
    shortLabel: "Internship",
  },
  {
    slug: "the-odin-project",
    fullName: "The Odin Project",
    shortLabel: "Odin",
  },
  {
    slug: "personal",
    fullName: "Personal",
    shortLabel: "Personal",
  },
];

const rawProjects: ProjectEntry[] = [
  {
    slug: "majorly",
    name: "Majorly",
    outcome: "feature",
    category: "personal",
    summary:
      "A short assessment that recommends college majors matching a person's results, for people who struggle to choose a major.",
    role: "Solo",
    aiLevel: "full",
    // Remaining stack details can be checked via the repo link
    stack: [
      "Next.js",
      "Laravel",
      "PostgreSQL",
      "PHP",
      "Blade",
      "TypeScript",
      "CSS",
      "JavaScript",
      "Dockerfile",
      "Shell",
      "Supabase",
    ],
    // TBD: final skills list
    skills: [],
    repoUrl: `${REPO_URL_BASE}majorly`,
    status: "Both Netlify and Supabase deployed, but paused due to inactivity.",
    notes:
      "The backend is completely AI-written. Data is imported from large public sources; see the repository for details.",
  },
  {
    slug: "pharmy",
    name: "Pharmy",
    outcome: "feature",
    category: "internship",
    summary:
      "Map-based platform for finding nearby pharmacies that stock a medicine.",
    role: "Led a team of five, planned sprints, directed AI-assisted development and integration.",
    aiLevel: "full",
    stack: [
      "TypeScript",
      "PHP",
      "Blade",
      "CSS",
      "JavaScript",
      "Dockerfile",
      "PostgreSQL",
    ],
    // TBD: final skills list
    skills: [],
    repoUrl: `${REPO_URL_BASE}techtalks-pharmy-nextjs-g`,
    status:
      "Front end deployed; Render backend deployed, but database deleted due to free trial.",
    notes:
      "Internship project (TechTalks, Next.js G team). The backend is completely AI-written.",
  },
  {
    slug: "battleship",
    name: "Battleship",
    outcome: "feature",
    category: "the-odin-project",
    summary: "Capstone of The Odin Project JavaScript course.",
    role: "About 80% written by hand; AI helped complete the rest. Logic and decisions owned.",
    aiLevel: "partial",
    stack: ["HTML", "CSS", "JavaScript"],
    // TBD: final skills list
    skills: [],
    repoUrl: `${REPO_URL_BASE}odin_battleship`,
    liveUrl: "https://nour-al-hazzouri.github.io/odin_battleship/",
  },
  {
    slug: "giveleb",
    name: "GiveLeb",
    outcome: "list",
    category: "internship",
    summary:
      "A full-stack donation platform connecting donors with individuals or organizations in need, built around transparency, security, and community.",
    role: "Team project; led a team of five and the front end.",
    aiLevel: "full",
    stack: ["Next.js", "Tailwind CSS", "shadcn/ui", "Laravel", "MySQL"],
    // TBD: final skills list
    skills: [],
    repoUrl: `${REPO_URL_BASE}donation-platform`,
    dates: "2025-07 to 2025-08",
    notes: "Internship (first TechTalks program).",
  },
  {
    slug: "jezdan",
    name: "Jezdan",
    outcome: "list",
    category: "personal",
    summary: "A simple, mobile-first, offline expenses tracker in USD and LBP.",
    role: "Idea, requirements, and testing.",
    aiLevel: "full",
    stack: ["HTML", "CSS", "JavaScript"],
    // TBD: final skills list
    skills: [],
    repoUrl: `${REPO_URL_BASE}jezdan`,
    liveUrl: "https://nour-al-hazzouri.github.io/jezdan/",
    notes: "Used daily by Nour. Posted on LinkedIn; do not claim other users.",
  },
  {
    slug: "foundations",
    name: "Foundations",
    outcome: "group",
    category: "the-odin-project",
    summary:
      "20 course exercises: 19 from The Odin Project and the TechTalks Next.js bootcamp assignments repo.",
    role: "Written by hand with minimal AI help at most. Foundations learned the traditional way.",
    stack: ["HTML", "CSS", "JavaScript"],
    // TBD: final skills list
    skills: [],
    groupedRepos: foundationsRepoNames.map((name) => ({
      name,
      repoUrl: `${REPO_URL_BASE}${name}`,
      ...(name === "odin_todo-list"
        ? { liveUrl: "https://nour-al-hazzouri.github.io/odin_todo-list/" }
        : {}),
    })),
  },
];

// Validate at import/build time so invalid entries fail the build.
export const categories: readonly Category[] = z
  .array(categorySchema)
  .parse(rawCategories);

export const projects: readonly ProjectEntry[] =
  projectsArraySchema.parse(rawProjects);

export function getFeaturedProjects(): ProjectEntry[] {
  return projects.filter((project) => project.outcome === "feature");
}

export function getProjectsByCategory(
  category: ProjectCategorySlug,
): ProjectEntry[] {
  return projects.filter((project) => project.category === category);
}

export function getProjectBySlug(slug: string): ProjectEntry | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getAllCategories(): readonly Category[] {
  return categories;
}
