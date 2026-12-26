import type { AnchorHTMLAttributes } from "react";

export interface ChipProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  current?: boolean;
}

export function Chip({
  current = false,
  className,
  "aria-current": ariaCurrent,
  ...props
}: ChipProps) {
  const classes = [
    "inline-flex min-h-[44px] items-center rounded-[var(--radius-pill)] border px-[0.8rem] py-[0.3rem] text-[var(--text)] no-underline transition-colors",
    current
      ? "border-[var(--accent)] bg-[var(--hover)] font-bold"
      : "border-[var(--line)] bg-[var(--panel)] hover:bg-[var(--hover)]",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <a
      className={classes}
      aria-current={current ? (ariaCurrent ?? "page") : ariaCurrent}
      {...props}
    />
  );
}
