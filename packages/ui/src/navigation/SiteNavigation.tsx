"use client";

import { useState } from "react";
import { IndexPill } from "./IndexPill";
import { MySitesPopover } from "./MySitesPopover";
import { SectionRail } from "./SectionRail";
import type { SectionItem, SiteId, SiteLink } from "../lib/sites";
import { useActiveSection } from "../hooks/useActiveSection";

export interface SiteNavigationProps {
  currentSite: SiteId;
  sections: readonly SectionItem[];
  sites?: readonly SiteLink[];
  includeNotes?: boolean;
  showActiveSectionName?: boolean;
}

type OpenPanel = "sites" | "index" | null;

export function SiteNavigation({
  currentSite,
  sections,
  sites,
  includeNotes = true,
  showActiveSectionName = true,
}: SiteNavigationProps) {
  const [openPanel, setOpenPanel] = useState<OpenPanel>(null);
  const sectionIds = sections.map((section) => section.id);
  const activeId = useActiveSection(sectionIds);

  return (
    <>
      <MySitesPopover
        currentSite={currentSite}
        sites={sites}
        includeNotes={includeNotes}
        open={openPanel === "sites"}
        onOpenChange={(open) => setOpenPanel(open ? "sites" : null)}
      />
      {sections.length > 0 ? (
        <>
          <SectionRail sections={sections} activeId={activeId} />
          <IndexPill
            sections={sections}
            activeId={activeId}
            open={openPanel === "index"}
            showActiveName={showActiveSectionName}
            onOpenChange={(open) => setOpenPanel(open ? "index" : null)}
          />
        </>
      ) : null}
    </>
  );
}
