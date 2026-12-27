"use client";

import { useEffect, useId, useRef, type KeyboardEvent } from "react";
import type { SectionItem } from "../lib/sites";
import { focusSection } from "../hooks/useActiveSection";

export interface IndexPillProps {
  sections: readonly SectionItem[];
  activeId: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  showActiveName?: boolean;
  onSelect?: (id: string) => void;
}

export function IndexPill({
  sections,
  activeId,
  open,
  onOpenChange,
  showActiveName = true,
  onSelect,
}: IndexPillProps) {
  const panelId = useId();
  const headingId = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const activeSection = sections.find((s) => s.id === activeId);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape" && open) {
      event.preventDefault();
      onOpenChange(false);
      triggerRef.current?.focus();
    }
  }

  return (
    <div
      className="fixed bottom-[calc(14px+env(safe-area-inset-bottom))] left-1/2 z-50 flex w-[min(320px,calc(100vw-24px))] -translate-x-1/2 flex-col items-stretch min-[1000px]:hidden"
      onKeyDown={handleKeyDown}
    >
      <div
        id={panelId}
        hidden={!open}
        className={[
          "mb-[8px] max-h-[calc(100dvh-5.5rem-env(safe-area-inset-bottom))] overflow-y-auto overscroll-contain rounded-[var(--radius-panel)] border border-[var(--line)] bg-[var(--panel)] p-[0.9rem] transition-[transform,opacity] duration-[160ms]",
          open ? "translate-y-0 opacity-100" : "translate-y-[6px] opacity-0",
        ].join(" ")}
      >
        <p
          id={headingId}
          className="font-handwriting m-0 mb-2 text-[1.6rem] leading-tight text-[var(--accent)]"
        >
          On this page
        </p>
        <nav aria-labelledby={headingId}>
          <ul className="m-0 flex list-none flex-col gap-1 p-0">
            {sections.map((section) => {
              const isCurrent = section.id === activeId;
              return (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    aria-current={isCurrent ? "true" : undefined}
                    onClick={() => {
                      onSelect?.(section.id);
                      onOpenChange(false);
                      focusSection(section.id);
                    }}
                    className={[
                      "flex min-h-[44px] items-center rounded-[var(--radius-link)] px-[0.7rem] py-[0.55rem] text-[var(--text)] no-underline transition-colors hover:bg-[var(--hover)]",
                      isCurrent
                        ? "border-l-[3px] border-[var(--accent)] bg-[var(--hover)] font-bold"
                        : "border-l-[3px] border-transparent",
                    ].join(" ")}
                  >
                    {section.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => onOpenChange(!open)}
        className="flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--radius-pill)] border border-[var(--line)] bg-[var(--panel)] px-[1rem] text-[var(--text)] transition-colors hover:bg-[var(--hover)]"
      >
        <span className="flex min-w-0 items-center gap-2">
          <span className="shrink-0 font-bold">Index</span>
          {showActiveName && activeSection ? (
            <span className="truncate text-[0.9rem] text-[var(--muted)]">
              {activeSection.label}
            </span>
          ) : null}
        </span>
        <span
          aria-hidden="true"
          className="shrink-0 text-[1.25rem] leading-none font-bold text-[var(--accent)]"
        >
          {open ? "−" : "+"}
        </span>
      </button>
    </div>
  );
}
