import {
  REPO_URL_BASE,
  projectEntrySchema,
  projectsArraySchema,
} from "../../apps/web/src/data/schema";
import {
  getFeaturedProjects,
  getProjectBySlug,
  getProjectsByCategory,
} from "../../apps/web/src/data/projects";

const validFeature = {
  slug: "demo-app",
  name: "Demo App",
  outcome: "feature",
  category: "personal",
  summary: "A valid demo project.",
  role: "Solo",
  aiLevel: "none",
  stack: ["TypeScript"],
  skills: [],
  repoUrl: `${REPO_URL_BASE}demo-app`,
};

describe("ProjectEntry Zod schema", () => {
  it("accepts valid feature, list, and group entries", () => {
    expect(projectEntrySchema.safeParse(validFeature).success).toBe(true);
    expect(
      projectEntrySchema.safeParse({
        ...validFeature,
        slug: "list-app",
        outcome: "list",
        aiLevel: "full",
      }).success,
    ).toBe(true);
    expect(
      projectEntrySchema.safeParse({
        slug: "course-group",
        name: "Course Group",
        outcome: "group",
        category: "the-odin-project",
        summary: "Grouped exercises.",
        role: "Student",
        stack: ["HTML"],
        skills: [],
      }).success,
    ).toBe(true);
  });

  it("rejects missing required fields", () => {
    const { summary: _omit, ...missingSummary } = validFeature;
    void _omit;
    expect(projectEntrySchema.safeParse(missingSummary).success).toBe(false);
  });

  it("rejects invalid aiLevel, missing aiLevel on feature, and aiLevel on group", () => {
    expect(
      projectEntrySchema.safeParse({ ...validFeature, aiLevel: "some" })
        .success,
    ).toBe(false);

    const { aiLevel: _omitAi, ...noAi } = validFeature;
    void _omitAi;
    expect(projectEntrySchema.safeParse(noAi).success).toBe(false);

    expect(
      projectEntrySchema.safeParse({
        ...validFeature,
        outcome: "group",
        aiLevel: "none",
      }).success,
    ).toBe(false);
  });

  it("rejects invalid category and non-matching repo URL base", () => {
    expect(
      projectEntrySchema.safeParse({ ...validFeature, category: "school" })
        .success,
    ).toBe(false);
    expect(
      projectEntrySchema.safeParse({
        ...validFeature,
        repoUrl: "https://github.com/other-user/demo-app",
      }).success,
    ).toBe(false);
  });

  it("rejects duplicate slugs in projectsArraySchema", () => {
    const result = projectsArraySchema.safeParse([validFeature, validFeature]);
    expect(result.success).toBe(false);
  });
});

describe("portfolio data selectors", () => {
  it("returns Majorly, Pharmy, and Battleship as featured projects", () => {
    expect(getFeaturedProjects().map((p) => p.slug)).toEqual([
      "majorly",
      "pharmy",
      "battleship",
    ]);
  });

  it("filters accurately by category", () => {
    expect(getProjectsByCategory("internship").map((p) => p.slug)).toEqual([
      "pharmy",
      "giveleb",
    ]);
    expect(
      getProjectsByCategory("the-odin-project").map((p) => p.slug),
    ).toEqual(["battleship", "foundations"]);
    expect(getProjectsByCategory("personal").map((p) => p.slug)).toEqual([
      "majorly",
      "jezdan",
    ]);
  });

  it("returns a project for known slug and undefined for unknown slug", () => {
    expect(getProjectBySlug("majorly")?.name).toBe("Majorly");
    expect(getProjectBySlug("does-not-exist")).toBeUndefined();
  });
});
