import type { ReactNode } from "react";
import { getSitesForApp, type SiteId } from "../lib/sites";

export interface SiteFooterProps {
  currentSite: SiteId;
  includeNotes?: boolean;
  children?: ReactNode;
}

export function SiteFooter({
  currentSite,
  includeNotes = true,
  children,
}: SiteFooterProps) {
  const sites = getSitesForApp(currentSite, { includeNotes });

  return (
    <footer className="mt-auto pt-10 pb-6">
      <div className="border-t border-[var(--line)] pt-6">
      <nav aria-label="My sites">
        <ul className="m-0 flex list-none flex-wrap items-end gap-x-8 gap-y-4 p-0">
          {sites.map((site) => (
            <li key={site.id} className="flex flex-col items-start">
              {site.isCurrent ? (
                <span className="mb-1 flex flex-col items-start text-[var(--accent)]">
                  <span className="font-handwriting -rotate-2 text-[1.15rem] leading-none whitespace-nowrap">
                    You&apos;re currently here
                  </span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 18"
                    fill="none"
                    className="ml-4 mt-0.5 h-4 w-5"
                  >
                    <path
                      d="M12 1 C11 6, 13 11, 12 15"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M7 11 L12 16 L17 11"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              ) : null}

              {site.isCurrent ? (
                <span
                  aria-current="page"
                  className="text-[1.05rem] font-bold text-[var(--text)] underline decoration-[var(--accent)] underline-offset-4"
                >
                  {site.label}
                </span>
              ) : (
                <a
                  href={site.href}
                  className="text-[1.05rem] font-bold text-[var(--text)] hover:underline hover:decoration-[var(--accent)] hover:underline-offset-4"
                >
                  {site.label}
                  <span className="sr-only"> (opens a different site)</span>
                </a>
              )}
            </li>
          ))}
        </ul>
      </nav>

      {children ? (
        <div className="mt-6 text-[0.9rem] text-[var(--muted)]">{children}</div>
      ) : null}
      </div>
    </footer>
  );
}
