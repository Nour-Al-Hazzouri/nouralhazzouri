import type { HTMLAttributes } from "react";

export interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  highlighted?: boolean;
}

export function Tag({ highlighted = false, className, ...props }: TagProps) {
  const classes = [
    "inline-flex cursor-default items-center rounded-[var(--radius-pill)] border px-[0.85rem] py-[0.2rem] text-[0.85rem] transition-colors hover:border-[var(--accent)] hover:text-[var(--text)]",
    highlighted
      ? "border-[var(--accent)] text-[var(--text)]"
      : "border-[var(--line)] text-[var(--muted)]",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return <span className={classes} {...props} />;
}
