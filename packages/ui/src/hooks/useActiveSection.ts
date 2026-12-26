"use client";

import { useEffect, useState } from "react";

export function focusSection(id: string): void {
  const target = document.getElementById(id);
  if (target) {
    target.focus({ preventScroll: true });
  }
}

export function useActiveSection(sectionIds: readonly string[]): string {
  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? "");
  const idsKey = sectionIds.join(",");

  useEffect(() => {
    if (!idsKey || typeof IntersectionObserver === "undefined") {
      return;
    }

    const ids = idsKey.split(",");
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target.id) {
          setActiveId(visible.target.id);
        }
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0 },
    );

    for (const element of elements) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, [idsKey]);

  return activeId;
}
