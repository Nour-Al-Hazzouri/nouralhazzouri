import { getSitesForApp, SITES } from "../../packages/ui/src/lib/sites";

describe("shared sites list", () => {
  it("exports the expected ecosystem URLs", () => {
    expect(SITES.map((s) => s.href)).toEqual([
      "https://nouralhazzouri.com",
      "https://resume.nouralhazzouri.com",
      "https://notes.nouralhazzouri.com",
    ]);
  });

  it("flags the current site accurately", () => {
    const webSites = getSitesForApp("web");
    expect(webSites.find((s) => s.id === "web")?.isCurrent).toBe(true);
    expect(webSites.find((s) => s.id === "resume")?.isCurrent).toBe(false);
    expect(webSites.find((s) => s.id === "notes")?.isCurrent).toBe(false);
  });

  it("excludes notes when includeNotes is false", () => {
    const items = getSitesForApp("resume", { includeNotes: false });
    expect(items.map((s) => s.id)).toEqual(["web", "resume"]);
    expect(items.find((s) => s.id === "resume")?.isCurrent).toBe(true);
  });
});
