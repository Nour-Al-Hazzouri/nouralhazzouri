"use client";

import { useId, useRef, type KeyboardEvent } from "react";
import { getSitesForApp, type SiteId, type SiteLink } from "../lib/sites";

export interface MySitesPopoverProps {
  currentSite: SiteId;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  sites?: readonly SiteLink[];
  includeNotes?: boolean;
}

const DOT_POSITIONS = [3, 8, 13];

export function MySitesPopover({
  currentSite,
  open,
  onOpenChange,
  sites,
  includeNotes = true,
}: MySitesPopoverProps) {
  const panelId = useId();
  const headingId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const items = getSitesForApp(currentSite, { includeNotes, sites });

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape" && open) {
      event.preventDefault();
      onOpenChange(false);
      triggerRef.current?.focus();
    }
  }

  return (
    <div
      className="fixed top-[16px] right-[16px] z-50 flex flex-col items-end"
      onKeyDown={handleKeyDown}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => onOpenChange(!open)}
        className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-[var(--radius-card)] border border-[var(--line)] bg-[var(--panel)] px-[0.9rem] text-[0.95rem] font-bold text-[var(--text)] transition-colors hover:bg-[var(--hover)]"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          aria-hidden="true"
          className="shrink-0"
        >
          {DOT_POSITIONS.map((cy) =>
            DOT_POSITIONS.map((cx) => (
              <circle
                key={`${cx}-${cy}`}
                cx={cx}
                cy={cy}
                r="1.4"
                fill="var(--accent)"
              />
            )),
          )}
        </svg>
        <span>My sites</span>
      </button>

      <div
        id={panelId}
        hidden={!open}
        className={[
          "mt-[8px] w-[260px] max-w-[calc(100vw-32px)] rounded-[var(--radius-panel)] border border-[var(--line)] bg-[var(--panel)] p-[0.9rem] transition-[transform,opacity] duration-[160ms]",
          open ? "translate-y-0 opacity-100" : "-translate-y-[6px] opacity-0",
        ].join(" ")}
      >
        <p
          id={headingId}
          className="font-handwriting m-0 mb-2 text-[1.6rem] leading-tight text-[var(--accent)]"
        >
          My sites
        </p>
        <nav aria-labelledby={headingId}>
          <ul className="m-0 flex list-none flex-col gap-1 p-0">
            {items.map((site) => (
              <li key={site.id}>
                <a
                  href={site.href}
                  aria-current={site.isCurrent ? "page" : undefined}
                  className={[
                    "flex min-h-[44px] items-center rounded-[var(--radius-link)] px-[0.7rem] py-[0.55rem] text-[var(--text)] no-underline transition-colors hover:bg-[var(--hover)]",
                    site.isCurrent
                      ? "border-l-[3px] border-[var(--accent)] bg-[var(--hover)] font-bold"
                      : "border-l-[3px] border-transparent",
                  ].join(" ")}
                >
                  {site.label}
                  {site.isCurrent ? null : (
                    <span className="sr-only"> (opens a different site)</span>
                  )}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
