"use client";

import { useId, useState, type ReactNode } from "react";

export interface ExpandableRowProps {
  title: string;
  subtitle?: string;
  defaultOpen?: boolean;
  children: ReactNode;
  className?: string;
}

export function ExpandableRow({
  title,
  subtitle,
  defaultOpen = false,
  children,
  className,
}: ExpandableRowProps) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();

  return (
    <div
      className={[
        "rounded-[var(--radius-card)] border border-[var(--line)] bg-[var(--bg)]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((prev) => !prev)}
        className="flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-4 rounded-[var(--radius-card)] px-[1.25rem] py-[0.9rem] text-left text-[var(--text)] transition-colors hover:bg-[var(--hover)]"
      >
        <span className="flex flex-col">
          <span className="font-bold">{title}</span>
          {subtitle ? (
            <span className="text-[0.92rem] text-[var(--muted)]">
              {subtitle}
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
      <div
        id={panelId}
        hidden={!open}
        className="border-t border-[var(--line)] px-[1.25rem] py-[1rem]"
      >
        {children}
      </div>
    </div>
  );
}
