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
  it("returns nouralhazzouri, Majorly, and Pharmy as featured projects", () => {
    expect(getFeaturedProjects().map((p) => p.slug)).toEqual([
      "nouralhazzouri",
      "majorly",
      "pharmy",
    ]);
  });

  it("filters accurately by category", () => {
    expect(getProjectsByCategory("internship").map((p) => p.slug)).toEqual([
      "pharmy",
      "giveleb",
      "techtalks-assignments",
    ]);
    expect(
      getProjectsByCategory("the-odin-project").map((p) => p.slug),
    ).toEqual(["battleship", "todo-list", "foundations"]);
    expect(getProjectsByCategory("personal").map((p) => p.slug)).toEqual([
      "nouralhazzouri",
      "majorly",
      "jezdan",
    ]);
  });

  it("returns a project for known slug and undefined for unknown slug", () => {
    expect(getProjectBySlug("majorly")?.name).toBe("Majorly");
    expect(getProjectBySlug("does-not-exist")).toBeUndefined();
  });

  it("enforces pre-V1 content rules across featured, TechTalks, and Foundations", () => {
    const featured = getFeaturedProjects();
    expect(featured.every((p) => Boolean(p.featuredReason))).toBe(true);
    expect(getProjectBySlug("nouralhazzouri")?.liveUrl).toBeUndefined();
    expect(getProjectBySlug("majorly")?.notes).toContain("O*NET 29.1");
    expect(getProjectBySlug("majorly")?.notes).toContain("ESCO");
    expect(getProjectBySlug("majorly")?.notes).toContain("Lightcast");
    expect(getProjectBySlug("techtalks-assignments")?.sourceLabel).toBe(
      "TechTalks",
    );

    const foundations = getProjectBySlug("foundations");
    expect(foundations?.groupedRepos).toHaveLength(18);
    expect(
      foundations?.groupedRepos?.some((r) =>
        r.name.includes("techtalks"),
      ),
    ).toBe(false);
    expect(
      foundations?.groupedRepos?.some((r) => r.name === "odin_todo-list"),
    ).toBe(false);
    expect(
      foundations?.groupedRepos?.filter((r) => Boolean(r.liveUrl)).length,
    ).toBe(11);
  });
});
