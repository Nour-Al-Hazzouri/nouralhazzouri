import { expect, test } from "@playwright/test";

test("landing page has no projects, hero annotation, and navigates to /projects", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Nour Al Hazzouri",
  );
  await expect(page.getByText("This is me!")).toBeVisible();
  await expect(page.locator("#home svg:visible")).toHaveCount(1);

  await expect(page.getByText("Majorly")).toHaveCount(0);
  await expect(page.getByText("Pharmy")).toHaveCount(0);
  await expect(page.getByText("Battleship")).toHaveCount(0);

  // Shared footer shows clean labels and handwritten current-page indicator.
  await expect(page.locator("footer")).toContainText("Home");
  await expect(page.locator("footer")).toContainText("Resume");
  await expect(page.locator("footer")).toContainText("You're currently here");

  await page.getByRole("link", { name: "See my projects" }).click();
  await expect(page).toHaveURL(/\/projects\/?$/);
  await expect(page.getByRole("heading", { name: "Featured" })).toBeVisible();
  const featuredHeadings = await page
    .locator("#featured h3")
    .allTextContents();
  expect(featuredHeadings).toEqual(["nouralhazzouri", "Majorly", "Pharmy"]);
});

test("projects browser toggle, chip switching, and status announcements", async ({
  page,
}) => {
  await page.goto("/projects");

  const toggle = page.getByRole("button", {
    name: /Show all projects|Hide all projects/,
  });
  await expect(toggle).toHaveAttribute("aria-expanded", "false");

  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await expect(toggle).toHaveText("Hide all projects");
  await expect(page).toHaveURL(/\/projects\/internship\/?$/);
  await expect(page.getByRole("status")).toContainText("Showing Internship:");

  await page.getByRole("link", { name: "Odin" }).click();
  await expect(page).toHaveURL(/\/projects\/the-odin-project\/?$/);
  await expect(page.getByRole("status")).toContainText(
    "Showing The Odin Project:",
  );
});

test("direct load of category and detail page with Back to projects", async ({
  page,
}) => {
  await page.goto("/projects/personal");
  await expect(page.getByRole("status")).toContainText("Showing Personal:");

  await page.goto("/projects/personal/majorly");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Majorly");
  await expect(page.locator("main")).toContainText("O*NET 29.1");
  await page.getByRole("link", { name: "Back to projects" }).click();
  await expect(page).toHaveURL(/\/projects\/personal\/?$/);
  await expect(page.getByRole("status")).toContainText("Showing Personal:");
});

test("foundations uses 2-column table + stacked Repo Links on mobile", async ({
  page,
  request,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/projects/the-odin-project/foundations");

  await expect(page.getByText("Repo Links")).toBeVisible();
  await expect(
    page.locator("table thead th", { hasText: "Links" }),
  ).toBeHidden();
  await expect(
    page.locator("table tbody tr").first().locator("td").first(),
  ).toHaveText("recipes");

  const svgRes = await request.get("/lebanon-map.svg");
  expect(svgRes.status()).toBe(200);
});

for (const route of [
  "/",
  "/projects",
  "/projects/personal",
  "/projects/the-odin-project/foundations",
]) {
  test(`no horizontal scroll at 250px on ${route}`, async ({ page }) => {
    await page.setViewportSize({ width: 250, height: 600 });
    await page.goto(route);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(overflow).toBe(false);
  });
}

test("keyboard navigation works for SkipLink, My sites, Index pill, chips, and ExpandableRow", async ({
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

  await page.goto("/projects/internship");
  const pharmyRow = page.getByRole("button", { name: /Pharmy/ });
  await pharmyRow.focus();
  await page.keyboard.press("Enter");
  await expect(pharmyRow).toHaveAttribute("aria-expanded", "true");
});

test("no broken internal links across web routes", async ({ page, request }) => {
  const checked = new Set<string>();
  const seedRoutes = [
    "/",
    "/projects",
    "/projects/internship",
    "/projects/the-odin-project",
    "/projects/personal",
  ];

  for (const route of seedRoutes) {
    await page.goto(route);
    const hrefs = await page.evaluate(() =>
      Array.from(document.querySelectorAll('a[href^="/"]')).map(
        (el) => el.getAttribute("href") ?? "",
      ),
    );
    for (const href of hrefs) {
      const pathOnly = href.split("#")[0];
      if (!pathOnly || checked.has(pathOnly)) continue;
      checked.add(pathOnly);
      const res = await request.get(pathOnly);
      expect(res.status(), `broken link: ${pathOnly}`).toBe(200);
    }
  }
});
