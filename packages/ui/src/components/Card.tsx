import type { HTMLAttributes } from "react";

export type CardVariant = "default" | "large";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
}

const VARIANT_CLASSES: Record<CardVariant, string> = {
  default: "px-[1.25rem] py-[1rem]",
  large: "px-[1.5rem] py-[1.4rem]",
};

export function Card({ variant = "default", className, ...props }: CardProps) {
  const classes = [
    "rounded-[var(--radius-card)] border border-[var(--line)] bg-[var(--panel)]",
    VARIANT_CLASSES[variant],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return <div className={classes} {...props} />;
}
