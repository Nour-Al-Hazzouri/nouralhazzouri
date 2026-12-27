import { expect, test } from "@playwright/test";

const EXPECTED_SECTIONS = [
  "top",
  "summary",
  "experience",
  "education",
  "skills",
  "certificates",
  "languages",
  "volunteering",
  "projects",
] as const;

test("first screen shows identity, Download PDF returns 200 PDF, and no photo/tel links", async ({
  page,
  request,
}) => {
  await page.goto("/");

  const heading = page.getByRole("heading", { level: 1 });
  await expect(heading).toBeVisible();
  await expect(heading).toHaveText("Nour Al Hazzouri");

  const pdfLink = page.getByRole("link", { name: "Download PDF" });
  await expect(pdfLink).toBeVisible();
  await expect(pdfLink).toHaveAttribute("href", "/resume.pdf");

  const previewLink = page.getByRole("link", { name: "Preview PDF" });
  await expect(previewLink).toBeVisible();
  await expect(previewLink).toHaveAttribute("href", "/resume.pdf");
  await expect(previewLink).toHaveAttribute("target", "_blank");

  const pdfBox = await pdfLink.boundingBox();
  const viewport = page.viewportSize();
  expect(pdfBox).not.toBeNull();
  expect(viewport).not.toBeNull();
  expect((pdfBox?.y ?? 9999) + (pdfBox?.height ?? 0)).toBeLessThanOrEqual(
    viewport?.height ?? 0,
  );

  const pdfResponse = await request.get("/resume.pdf");
  expect(pdfResponse.status()).toBe(200);
  expect(pdfResponse.headers()["content-type"]).toContain("application/pdf");

  await expect(page.locator("img")).toHaveCount(0);
  await expect(page.locator('a[href^="tel:"]')).toHaveCount(0);
});

test("all 9 sections exist in order with tabindex=-1 and expected content rules", async ({
  page,
  request,
}) => {
  await page.goto("/");

  const sectionIds = await page.evaluate(() =>
    Array.from(document.querySelectorAll("main > section")).map((el) => ({
      id: el.id,
      tabIndex: el.getAttribute("tabindex"),
    })),
  );

  expect(sectionIds.map((s) => s.id)).toEqual([...EXPECTED_SECTIONS]);
  for (const section of sectionIds) {
    expect(section.tabIndex).toBe("-1");
  }

  // Languages on web view show names only (no fluency or EF SET score).
  const languagesText = await page.locator("#languages").innerText();
  expect(languagesText).toContain("Arabic");
  expect(languagesText).toContain("English");
  expect(languagesText).toContain("French");
  expect(languagesText).not.toContain("EF SET");
  expect(languagesText).not.toContain("Native");

  // Certificates show Verify links for Harvard/Coursera, Verify on TechTalks + Copy ID, and announcement link.
  await expect(
    page.locator("#certificates").getByRole("link", { name: "Verify", exact: true }),
  ).toHaveCount(5);
  await expect(
    page.locator("#certificates").getByRole("link", { name: "Verify on TechTalks" }),
  ).toHaveCount(2);
  await expect(
    page.locator("#certificates").getByRole("button", { name: /Copy/ }),
  ).toHaveCount(2);
  await expect(
    page.locator("#certificates").getByRole("link", { name: "View announcement" }),
  ).toHaveCount(1);

  const svgRes = await request.get("/lebanon-map.svg");
  expect(svgRes.status()).toBe(200);

  // Footer shows Last updated date from meta.lastModified.
  await expect(page.locator("footer")).toContainText("Last updated:");
});

test("SectionRail navigation works on wide screens", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto("/");

  const rail = page.locator("nav[aria-label='Page sections']");
  await expect(rail).toBeVisible();
  await rail.getByRole("link", { name: "Projects" }).or(rail.getByRole("link", { name: "Featured projects" })).click();
  await expect(page).toHaveURL(/#projects$/);
  await expect(page.locator("#projects")).toBeFocused();
});

test("IndexPill stays inside viewport, scrolls independently, and locks body scroll", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 500 });
  await page.goto("/");

  const indexBtn = page.getByRole("button", { name: /Index/ });
  await expect(indexBtn).toBeVisible();

  await indexBtn.click();
  await expect(indexBtn).toHaveAttribute("aria-expanded", "true");

  const panelId = await indexBtn.getAttribute("aria-controls");
  const panel = page.locator(`#${panelId}`);
  await expect(panel).toBeVisible();

  const box = await panel.boundingBox();
  expect(box).not.toBeNull();
  expect(box?.y ?? -1).toBeGreaterThanOrEqual(0);

  const overflowStyle = await page.evaluate(() => ({
    bodyOverflow: document.body.style.overflow,
  }));
  expect(overflowStyle.bodyOverflow).toBe("hidden");

  await page.keyboard.press("Escape");
  await expect(indexBtn).toHaveAttribute("aria-expanded", "false");
  await expect(indexBtn).toBeFocused();

  const restoredOverflow = await page.evaluate(
    () => document.body.style.overflow,
  );
  expect(restoredOverflow).toBe("");
});

for (const width of [250, 390, 768, 1280]) {
  test(`zero horizontal scroll at ${width}px on / and /404.html`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 600 });

    await page.goto("/");
    const rootOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(rootOverflow).toBe(false);

    await page.goto("/404.html");
    const notFoundOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(notFoundOverflow).toBe(false);
  });
}

test("keyboard-only navigation works for SkipLink, My sites, and Index pill", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();

  const mySitesBtn = page.getByRole("button", { name: "My sites" });
  await mySitesBtn.focus();
  await page.keyboard.press("Enter");
  await expect(mySitesBtn).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(mySitesBtn).toHaveAttribute("aria-expanded", "false");
  await expect(mySitesBtn).toBeFocused();

  const indexBtn = page.getByRole("button", { name: /Index/ });
  await indexBtn.focus();
  await page.keyboard.press("Enter");
  await expect(indexBtn).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(indexBtn).toHaveAttribute("aria-expanded", "false");
  await expect(indexBtn).toBeFocused();
});

test("themed 404 page renders with Back to resume link", async ({ page }) => {
  await page.goto("/404.html");
  await expect(page.getByText("404")).toBeVisible();
  await expect(
    page.getByRole("heading", { level: 1, name: "Page not found" }),
  ).toBeVisible();
  const backLink = page.getByRole("link", { name: "Back to resume" });
  await expect(backLink).toBeVisible();
  await expect(backLink).toHaveAttribute("href", "/");
});
