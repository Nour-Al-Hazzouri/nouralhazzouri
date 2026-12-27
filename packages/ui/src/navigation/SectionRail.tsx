"use client";

import type { SectionItem } from "../lib/sites";
import { focusSection } from "../hooks/useActiveSection";

export interface SectionRailProps {
  sections: readonly SectionItem[];
  activeId: string;
  onSelect?: (id: string) => void;
}

export function SectionRail({
  sections,
  activeId,
  onSelect,
}: SectionRailProps) {
  return (
    <nav
      aria-label="Page sections"
      className="fixed top-1/2 left-[20px] z-40 hidden -translate-y-1/2 min-[1000px]:block"
    >
      <ul className="m-0 flex list-none flex-col gap-2 p-0">
        {sections.map((section) => {
          const isCurrent = section.id === activeId;
          return (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                aria-current={isCurrent ? "true" : undefined}
                onClick={() => {
                  onSelect?.(section.id);
                  focusSection(section.id);
                }}
                className={[
                  "group flex min-h-[44px] items-center gap-3 rounded-[var(--radius-link)] pr-2 text-[0.92rem] no-underline transition-colors",
                  isCurrent
                    ? "font-bold text-[var(--text)]"
                    : "text-[var(--muted)] hover:text-[var(--text)]",
                ].join(" ")}
              >
                <span
                  aria-hidden="true"
                  className={[
                    "h-[2px] w-[30px] shrink-0 origin-left transition-transform duration-[200ms]",
                    isCurrent
                      ? "scale-x-100 bg-[var(--accent)]"
                      : "scale-x-[0.47] bg-[var(--line)]",
                  ].join(" ")}
                />
                <span>{section.label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
