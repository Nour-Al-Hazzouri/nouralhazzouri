import type { ReactNode } from "react";

export interface SkipLinkProps {
  href?: string;
  children?: ReactNode;
}

export function SkipLink({
  href = "#main-content",
  children = "Skip to content",
}: SkipLinkProps) {
  return (
    <a href={href} className="skip-link">
      {children}
    </a>
  );
}
