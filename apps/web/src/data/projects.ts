import { z } from "zod";
import {
  REPO_URL_BASE,
  categorySchema,
  projectsArraySchema,
  type Category,
  type GroupedRepo,
  type ProjectCategorySlug,
  type ProjectEntry,
} from "./schema";

const foundationsRepos: readonly GroupedRepo[] = [
  {
    name: "odin_recipes",
    summary: "The first project assignment of The Odin Project.",
    repoUrl: `${REPO_URL_BASE}odin_recipes`,
    liveUrl: "https://nour-al-hazzouri.github.io/odin_recipes/",
  },
  {
    name: "odin_landing",
    summary: "Full landing page with an organized layout using CSS Flexbox.",
    repoUrl: `${REPO_URL_BASE}odin_landing`,
    liveUrl: "https://nour-al-hazzouri.github.io/odin_landing/",
  },
  {
    name: "odin_sign-up-form",
    summary: "A simple sign-up form with data validation.",
    repoUrl: `${REPO_URL_BASE}odin_sign-up-form`,
    liveUrl: "https://nour-al-hazzouri.github.io/odin_sign-up-form/",
  },
  {
    name: "odin_admin-dashboard",
    summary: "Admin dashboard combining CSS Grid and Flexbox in one layout.",
    repoUrl: `${REPO_URL_BASE}odin_admin-dashboard`,
    liveUrl: "https://nour-al-hazzouri.github.io/odin_admin-dashboard/",
  },
  {
    name: "odin_rock-paper-scissors",
    summary: "Rock Paper Scissors applying game logic in JavaScript.",
    repoUrl: `${REPO_URL_BASE}odin_rock-paper-scissors`,
    liveUrl: "https://nour-al-hazzouri.github.io/odin_rock-paper-scissors/",
  },
  {
    name: "odin_etch-a-sketch",
    summary: "Simple RGB-based grid drawing game.",
    repoUrl: `${REPO_URL_BASE}odin_etch-a-sketch`,
    liveUrl: "https://nour-al-hazzouri.github.io/odin_etch-a-sketch/",
  },
  {
    name: "odin_calculator",
    summary:
      "Foundations final project: a flexible calculator that chains operations.",
    repoUrl: `${REPO_URL_BASE}odin_calculator`,
    liveUrl: "https://nour-al-hazzouri.github.io/odin_calculator/",
  },
  {
    name: "odin_tictactoe",
    summary: "Tic Tac Toe game from the Full-Stack JavaScript course.",
    repoUrl: `${REPO_URL_BASE}odin_tictactoe`,
    liveUrl: "https://nour-al-hazzouri.github.io/odin_tictactoe/",
  },
  {
    name: "odin_restaurant-page",
    summary: "Restaurant page project built with Webpack.",
    repoUrl: `${REPO_URL_BASE}odin_restaurant-page`,
    liveUrl: "https://nour-al-hazzouri.github.io/odin_restaurant-page/",
  },
  {
    name: "odin_library",
    summary: "Library app to add and remove book entries in real time.",
    repoUrl: `${REPO_URL_BASE}odin_library`,
    liveUrl: "https://nour-al-hazzouri.github.io/odin_library/",
  },
  {
    name: "odin_form-validation",
    summary: "Form validation assignment with custom error messages and rules.",
    repoUrl: `${REPO_URL_BASE}odin_form-validation`,
    liveUrl: "https://nour-al-hazzouri.github.io/odin_form-validation/",
  },
  {
    name: "odin_weather",
    summary: "Get weather updates for a searched city using an API.",
    repoUrl: `${REPO_URL_BASE}odin_weather`,
  },
  {
    name: "odin_testing-practice",
    summary: "Practicing TDD through exercises to make all tests pass.",
    repoUrl: `${REPO_URL_BASE}odin_testing-practice`,
  },
  {
    name: "odin_recursion",
    summary: "Fibonacci sequence and merge sort solved using recursion.",
    repoUrl: `${REPO_URL_BASE}odin_recursion`,
  },
  {
    name: "odin_linked-lists",
    summary: "Linked lists practice for understanding graph and tree structures.",
    repoUrl: `${REPO_URL_BASE}odin_linked-lists`,
  },
  {
    name: "odin_hash-map",
    summary: "Hash map practice for understanding key hashing and lookups.",
    repoUrl: `${REPO_URL_BASE}odin_hash-map`,
  },
  {
    name: "odin_bst",
    summary: "Binary search trees practice for understanding tree structures.",
    repoUrl: `${REPO_URL_BASE}odin_bst`,
  },
  {
    name: "odin_knight-travails",
    summary: "Solving The Odin Project's Knight Travails shortest-path task.",
    repoUrl: `${REPO_URL_BASE}odin_knight-travails`,
  },
];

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
    slug: "nouralhazzouri",
    name: "nouralhazzouri",
    outcome: "feature",
    category: "personal",
    summary:
      "My personal web ecosystem—split into focused sites sharing the same design system, handwriting accents, and accessible navigation.",
    featuredReason:
      "I wanted a place of my own that reflects who I am and my personal touches. Everything was planned from scratch, discussed with AI, and implemented as an agentic engineer under my supervision.",
    highlights: [
      "Monorepo uniting the portfolio site (apps/web), resume site (apps/resume), and shared UI package (packages/ui).",
      "Static exports deployed to Cloudflare Workers with shared design tokens, custom handwriting font, and accessible navigation.",
      "Single-source resume JSON driving both the web view and an ATS-friendly generated PDF.",
      "Validated project and resume schemas with Zod, unit tests with Jest, and end-to-end checks with Playwright.",
    ],
    role: "Product direction, architecture planning, specification, review, and agentic engineering supervision.",
    aiLevel: "full",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Zod", "Jest", "Playwright"],
    skills: [
      "System planning",
      "Brainstorming",
      "Documentation",
      "Prompt engineering",
      "Agentic supervision",
      "Quality review",
    ],
    repoUrl: `${REPO_URL_BASE}nouralhazzouri`,
    notes: "You are currently viewing this ecosystem, so no separate live link is listed here.",
  },
  {
    slug: "majorly",
    name: "Majorly",
    outcome: "feature",
    category: "personal",
    summary:
      "An academic concierge that matches a student's skills and interests with data-backed college majors and career paths.",
    featuredReason:
      "Built solo from my own idea to solve a problem I experienced firsthand—helping unsure students navigate choosing a major with a working full-stack platform.",
    highlights: [
      "Guided assessment matching user skills, interests, and aspirations against college majors and career outcomes.",
      "Next.js 16 + React 19 frontend with Tailwind CSS, Framer Motion, and Zustand state management.",
      "Laravel 12 REST API with Sanctum auth backed by PostgreSQL (SQLite in local dev).",
      "Automated import commands processing tens of thousands of open-data records and skill relevance weights.",
    ],
    role: "Solo",
    aiLevel: "full",
    stack: [
      "Next.js",
      "Laravel",
      "PostgreSQL",
      "PHP",
      "TypeScript",
      "Tailwind CSS",
      "Dockerfile",
      "Supabase",
    ],
    skills: [
      "Product ideation",
      "Planning",
      "Documentation",
      "Prompt engineering",
      "Data sourcing",
      "End-to-end testing",
    ],
    repoUrl: `${REPO_URL_BASE}majorly`,
    status: "Both Netlify and Supabase deployed, but paused due to inactivity.",
    notes:
      "Recommendations are grounded in four public datasets: O*NET 29.1 (career paths, salary data, and job outlooks), CIP 2020 – SOC 2018 Crosswalk (mapping majors to occupations), ESCO v1.2.1 (technical and professional skills), and the Lightcast Open Skills API (skills taxonomy). Full setup and import details live in the repository.",
  },
  {
    slug: "pharmy",
    name: "Pharmy",
    outcome: "feature",
    category: "internship",
    sourceLabel: "TechTalks",
    summary:
      "Map-based medicine availability platform helping patients find nearby pharmacies that stock a specific medicine.",
    featuredReason:
      "I led a team through sprints to ship a deployed full-stack platform, balancing team coordination with hands-on AI-assisted implementation.",
    highlights: [
      "Three-role platform supporting Patients (map-first pharmacy search and reporting), Pharmacists (inventory, CSV bulk upload/export, verification docs), and Admins (approval workflows and catalog management).",
      "Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS frontend.",
      "Laravel REST API (/api/v1) with JWT authentication and PostgreSQL database.",
    ],
    role: "Led a team of five, planned sprints, directed AI-assisted development and integration.",
    aiLevel: "full",
    stack: [
      "Next.js",
      "TypeScript",
      "Laravel",
      "PHP",
      "PostgreSQL",
      "Tailwind CSS",
      "Dockerfile",
    ],
    skills: [
      "Team leadership",
      "Sprint planning",
      "Jira management",
      "Brainstorming",
      "Prompt engineering",
      "Integration oversight",
    ],
    repoUrl: `${REPO_URL_BASE}techtalks-pharmy-nextjs-g`,
    status:
      "Front end deployed; Render backend deployed, but database deleted due to free trial.",
    notes:
      "Internship project (TechTalks third program, Next.js G team). The backend was AI-written under team direction.",
  },
  {
    slug: "giveleb",
    name: "GiveLeb",
    outcome: "list",
    category: "internship",
    sourceLabel: "TechTalks",
    summary:
      "A full-stack donation platform connecting donors with individuals or organizations in need across Lebanon.",
    highlights: [
      "Donation and request tracking with account verification workflows and notifications.",
      "Community posts with voting, comments, and a blog platform.",
      "Admin dashboard covering analytics, user management, verification requests, locations, and blogs.",
      "Next.js 15 + TypeScript + Tailwind CSS + Radix UI frontend with Zustand, TanStack Query, React Hook Form, and Zod.",
      "Laravel 12 backend with Sanctum auth, Spatie permissions, and MySQL/SQLite.",
    ],
    role: "Team project; led a team of five and the front end.",
    aiLevel: "full",
    stack: ["Next.js", "Tailwind CSS", "shadcn/ui", "Laravel", "MySQL"],
    skills: [
      "Team leadership",
      "Sprint planning",
      "Jira management",
      "Cross-team coordination",
      "Prompt engineering",
      "Documentation",
    ],
    repoUrl: `${REPO_URL_BASE}donation-platform`,
    dates: "2025-07 to 2025-08",
    notes: "First TechTalks internship program.",
  },
  {
    slug: "techtalks-assignments",
    name: "TechTalks Next.js Assignments",
    outcome: "list",
    category: "internship",
    sourceLabel: "TechTalks",
    summary:
      "Bootcamp assignments completed during the TechTalks Next.js program.",
    highlights: [
      "Assignment 1 — Campus Clubs: Next.js App Router, route groups, dynamic routes, and proxy.ts auth.",
    ],
    role: "Bootcamp participant.",
    aiLevel: "none",
    stack: ["Next.js", "TypeScript"],
    skills: ["Next.js App Router", "Route groups", "Dynamic routing"],
    repoUrl: `${REPO_URL_BASE}techtalks-next.js-assignments`,
  },
  {
    slug: "battleship",
    name: "Battleship",
    outcome: "list",
    category: "the-odin-project",
    summary: "Capstone of The Odin Project JavaScript course.",
    highlights: [
      "10x10 human vs. computer board with manual (horizontal/vertical) and random ship placement.",
      "Smart computer targeting algorithm probing adjacent coordinates after a hit to hunt and sink ships.",
      "Sound effects, modular ES6+ classes/factory functions, Webpack 5 build pipeline, ESLint/Prettier, and Jest tests.",
    ],
    role: "About 80% written by hand; AI helped complete the rest. Architecture, logic, and decisions owned.",
    aiLevel: "partial",
    stack: ["HTML", "CSS", "JavaScript", "Webpack", "Jest"],
    skills: [
      "Object-Oriented Programming",
      "Test-Driven Development",
      "Algorithm design",
      "DOM manipulation",
      "Module bundling",
    ],
    repoUrl: `${REPO_URL_BASE}odin_battleship`,
    liveUrl: "https://nour-al-hazzouri.github.io/odin_battleship/",
  },
  {
    slug: "todo-list",
    name: "Todo List",
    outcome: "list",
    category: "the-odin-project",
    summary:
      "To-do list project built to practice Webpack, OOP, and SOLID principles.",
    highlights: [
      "Project and task organization using object-oriented design and SOLID principles.",
      "Bundled with Webpack for modular JavaScript development.",
    ],
    role: "Written by hand.",
    aiLevel: "none",
    stack: ["HTML", "CSS", "JavaScript", "Webpack"],
    skills: [
      "Object-Oriented Programming",
      "SOLID principles",
      "Module bundling",
      "DOM manipulation",
    ],
    repoUrl: `${REPO_URL_BASE}odin_todo-list`,
    liveUrl: "https://nour-al-hazzouri.github.io/odin_todo-list/",
  },
  {
    slug: "jezdan",
    name: "Jezdan",
    outcome: "list",
    category: "personal",
    summary:
      "A lightweight, mobile-first, offline-first dual-currency cash tracker for USD and LBP.",
    highlights: [
      "Single-entry mixed currency logging for real-world payments and change across USD and LBP.",
      "Upcoming month balance estimation with temporary overrides and skipping.",
      "Offline-first PWA powered by a custom Service Worker and IndexedDB (100% local, no accounts or tracking).",
      "Dated JSON export/import and optional Telegram bot auto-backup on every transaction change.",
    ],
    role: "Idea, requirements, and testing.",
    aiLevel: "full",
    stack: ["HTML", "CSS", "JavaScript", "Webpack", "IndexedDB", "PWA"],
    skills: [
      "Problem definition",
      "Requirements writing",
      "Prompt engineering",
      "Manual QA testing",
      "Product design",
    ],
    repoUrl: `${REPO_URL_BASE}jezdan`,
    liveUrl: "https://nour-al-hazzouri.github.io/jezdan/",
    notes:
      "Only requires internet on first load and when a new build is detected. Supports optional backups via a Telegram bot.",
  },
  {
    slug: "foundations",
    name: "Foundations",
    outcome: "group",
    category: "the-odin-project",
    summary:
      "18 course exercises from The Odin Project spanning HTML/CSS layouts, DOM apps, testing, recursion, and data structures.",
    role: "Written by hand with minimal AI help at most. Foundations learned the traditional way.",
    stack: ["HTML", "CSS", "JavaScript", "Webpack", "Jest"],
    skills: [
      "Semantic HTML",
      "CSS Flexbox & Grid",
      "DOM manipulation",
      "OOP & SOLID basics",
      "Async JavaScript",
      "Unit testing (Jest)",
      "Data structures & recursion",
    ],
    notes:
      "Note: None of these exercises are responsive for mobile devices, as responsive design is covered in a later course.",
    groupedRepos: [...foundationsRepos],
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
