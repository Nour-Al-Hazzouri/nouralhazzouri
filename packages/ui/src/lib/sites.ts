export type SiteId = "web" | "resume" | "notes";

export interface SiteLink {
  id: SiteId;
  label: string;
  href: string;
}

export interface SiteLinkItem extends SiteLink {
  isCurrent: boolean;
}

export interface SectionItem {
  id: string;
  label: string;
}

export const SITES: readonly SiteLink[] = [
  { id: "web", label: "Home & portfolio", href: "https://nouralhazzouri.com" },
  { id: "resume", label: "Resume", href: "https://resume.nouralhazzouri.com" },
  { id: "notes", label: "Notes", href: "https://notes.nouralhazzouri.com" },
];

export function getSitesForApp(
  currentSite: SiteId,
  options: { includeNotes?: boolean; sites?: readonly SiteLink[] } = {},
): SiteLinkItem[] {
  const { includeNotes = true, sites = SITES } = options;
  return sites
    .filter((site) => includeNotes || site.id !== "notes")
    .map((site) => ({
      ...site,
      isCurrent: site.id === currentSite,
    }));
}
