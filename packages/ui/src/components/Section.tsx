import type { ReactNode } from "react";

export interface SectionProps {
  id: string;
  title: string;
  note?: string;
  noteIcon?: ReactNode;
  lead?: ReactNode;
  compact?: boolean;
  children: ReactNode;
  className?: string;
}

export function Section({
  id,
  title,
  note,
  noteIcon,
  lead,
  compact = false,
  children,
  className,
}: SectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      tabIndex={-1}
      className={[
        "scroll-mt-[1rem]",
        compact ? "py-[1.25rem]" : "py-[1.75rem] min-[700px]:py-[2rem]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {note ? (
        <p className="font-handwriting m-0 mb-1 inline-flex -rotate-2 items-center gap-2 text-[1.5rem] leading-tight text-[var(--accent)]">
          <span>{note}</span>
          {noteIcon ? <span aria-hidden="true">{noteIcon}</span> : null}
        </p>
      ) : null}
      <h2 id={headingId} className="m-0 text-[1.9rem] leading-[1.15] font-bold">
        {title}
      </h2>
      {lead ? (
        <p className="mt-3 mb-0 max-w-[34rem] text-[var(--muted)]">{lead}</p>
      ) : null}
      <div className="mt-4">{children}</div>
    </section>
  );
}
