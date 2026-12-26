import { expect, test } from "@playwright/test";

test("serves the static web export", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("body")).not.toBeEmpty();
});
