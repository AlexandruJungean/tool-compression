import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { stillJpeg, svgStub } from "../fixtures/images";

const ROUTES = ["/", "/privacy", "/terms", "/cookies", "/legal", "/accessibility"] as const;

for (const path of ROUTES) {
  test(`${path} has no serious accessibility violations`, async ({ page }) => {
    await page.goto(path);
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag22aa"]).analyze();
    expect(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([]);
  });
}

test("/ with a mixed batch has no serious accessibility violations", async ({ page }) => {
  await page.goto("/");
  await page.locator("#add-images").setInputFiles([
    { name: "photo.jpg", mimeType: "image/jpeg", buffer: Buffer.from(stillJpeg()) },
    { name: "skip.svg", mimeType: "image/svg+xml", buffer: Buffer.from(svgStub()) },
  ]);
  await expect(page.getByRole("link", { name: "Download" })).toBeVisible({ timeout: 15_000 });
  await expect(page.getByText(/SVG files are not accepted/)).toBeVisible();

  const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag22aa"]).analyze();
  expect(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([]);
});
