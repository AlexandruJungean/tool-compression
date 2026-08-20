import { expect, test } from "@playwright/test";

const pages = ["/", "/privacy", "/terms", "/cookies", "/legal", "/accessibility"] as const;

for (const pathname of pages) {
  test(`footer attribution is exact on ${pathname}`, async ({ page }) => {
    await page.goto(pathname);
    await expect(page).toHaveTitle(/File Compression/);
    const footer = page.locator("footer");
    await expect(footer).toHaveText("Developed by Alexandru Jungean");
    const link = footer.getByRole("link", { name: "Alexandru Jungean" });
    await expect(link).toHaveAttribute("href", "https://alexjungean.com");
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });
}
