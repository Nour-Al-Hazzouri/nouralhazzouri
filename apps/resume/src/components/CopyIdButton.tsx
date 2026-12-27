"use client";

import { useState } from "react";

export function CopyIdButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      title="Click to copy certificate ID"
      className="inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--radius-link)] border border-[var(--line)] bg-[var(--bg)] px-2.5 py-1 font-mono text-[0.85rem] text-[var(--text)] transition-colors hover:border-[var(--accent)]"
    >
      <span>{value}</span>
      <span className="font-sans text-[0.75rem] font-semibold text-[var(--accent)]">
        {copied ? "Copied!" : "Copy"}
      </span>
    </button>
  );
}
