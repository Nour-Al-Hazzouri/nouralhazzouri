import type { ButtonHTMLAttributes } from "react";

export type ButtonVariant = "primary" | "secondary";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

const BASE_CLASSES =
  "inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[var(--radius-pill)] px-[1.1rem] py-[0.5rem] text-[1rem] font-bold transition-colors";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: "bg-[var(--accent)] text-[var(--bg)] hover:bg-[var(--accent-hover)]",
  secondary:
    "border border-[var(--line)] bg-transparent text-[var(--text)] hover:bg-[var(--hover)]",
};

export function buttonClasses(variant: ButtonVariant = "primary"): string {
  return `${BASE_CLASSES} ${VARIANT_CLASSES[variant]}`;
}

export function Button({
  variant = "primary",
  type = "button",
  className,
  ...props
}: ButtonProps) {
  const classes = [buttonClasses(variant), className].filter(Boolean).join(" ");
  return <button type={type} className={classes} {...props} />;
}
