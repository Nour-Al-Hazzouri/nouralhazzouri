import type { HTMLAttributes } from "react";

export interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  highlighted?: boolean;
}

export function Tag({ highlighted = false, className, ...props }: TagProps) {
  const classes = [
    "inline-flex max-w-full cursor-default items-center rounded-[var(--radius-link)] border px-[0.65rem] py-[0.2rem] text-[0.85rem] leading-snug transition-colors hover:border-[var(--accent)] hover:text-[var(--text)]",
    highlighted
      ? "border-[var(--accent)] text-[var(--text)]"
      : "border-[var(--line)] text-[var(--muted)]",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return <span className={classes} {...props} />;
}
