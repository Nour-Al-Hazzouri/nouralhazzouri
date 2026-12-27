import fs from "node:fs";
import path from "node:path";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { SiteFooter, Tag } from "@nour/ui";
import { CopyIdButton } from "../../apps/resume/src/components/CopyIdButton";

const ROOT = path.resolve(__dirname, "../..");

describe("lebanon-map.svg asset", () => {
  const sourcePath = path.join(ROOT, "packages/ui/assets/lebanon-map.svg");
  const webPath = path.join(ROOT, "apps/web/public/lebanon-map.svg");
  const resumePath = path.join(ROOT, "apps/resume/public/lebanon-map.svg");

  it("exists in packages/ui/assets and is synced to both app public directories", () => {
    const source = fs.readFileSync(sourcePath, "utf8");
    expect(fs.readFileSync(webPath, "utf8")).toBe(source);
    expect(fs.readFileSync(resumePath, "utf8")).toBe(source);
  });

  it("has valid SVG structure with no illegal '--' inside XML comments", () => {
    const svg = fs.readFileSync(sourcePath, "utf8");
    expect(svg).toContain("<svg");
    expect(svg).toContain("</svg>");
    const comments = svg.match(/<!--[\s\S]*?-->/g) ?? [];
    for (const comment of comments) {
      const inner = comment.slice(4, -3);
      expect(inner).not.toContain("--");
    }
  });
});

describe("pre-V1 UI additions", () => {
  it("Tag renders default cursor and comfortable mobile padding", () => {
    const html = renderToStaticMarkup(React.createElement(Tag, null, "React"));
    expect(html).toContain("cursor-default");
    expect(html).toContain("px-[0.65rem]");
    expect(html).toContain("py-[0.2rem]");
    expect(html).toContain("rounded-[var(--radius-link)]");
  });

  it("CopyIdButton displays credential ID and copy affordance", () => {
    const html = renderToStaticMarkup(
      React.createElement(CopyIdButton, { value: "TT-INT-2025-053" }),
    );
    expect(html).toContain("TT-INT-2025-053");
    expect(html).toContain("Copy");
    expect(html).toContain('type="button"');
  });

  it("SiteFooter puts current indicator and underline on the active site", () => {
    const webHtml = renderToStaticMarkup(
      React.createElement(SiteFooter, {
        currentSite: "web",
        includeNotes: false,
      }),
    );
    expect(webHtml).toContain("mt-auto");
    expect(webHtml).toContain("You&#x27;re currently here");
    expect(webHtml).toMatch(/aria-current="page"[^>]*underline[^>]*>Home<\/span>/);

    const resumeHtml = renderToStaticMarkup(
      React.createElement(SiteFooter, {
        currentSite: "resume",
        includeNotes: false,
      }),
    );
    expect(resumeHtml).toMatch(
      /aria-current="page"[^>]*underline[^>]*>Resume<\/span>/,
    );
  });
});
