import { expect, test } from "@playwright/test";

const REQUIRED = {
  "x-content-type-options": "nosniff",
  "referrer-policy": "strict-origin-when-cross-origin",
  "x-frame-options": "DENY",
};

test("artifact responses carry security headers and a same-origin CSP", async ({ request }) => {
  const response = await request.get("/");
  expect(response.ok()).toBe(true);
  for (const [name, value] of Object.entries(REQUIRED)) {
    expect(response.headers()[name]).toBe(value);
  }
  const csp = response.headers()["content-security-policy"] ?? "";
  expect(csp).toContain("default-src 'self'");
  expect(csp).toContain("worker-src 'self' blob:");
  expect(csp).toContain("connect-src 'self'");
  expect(csp).toContain("img-src 'self' blob: data:");
  expect(csp).not.toMatch(/google-analytics|hotjar|sentry|segment/i);
  expect(response.headers()["cache-control"]).not.toMatch(/no-store/i);
  expect(response.headers()["permissions-policy"]).toContain("camera=()");
});

test("indexable routes publish a sitemap and do not noindex", async ({ page, request }) => {
  for (const path of ["/", "/privacy", "/terms"]) {
    await page.goto(path);
    await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
    expect(await page.content(), path).not.toMatch(/noindex/i);
  }
  const robotsTxt = await request.get("/robots.txt");
  expect(robotsTxt.ok()).toBe(true);
  expect(await robotsTxt.text()).toMatch(/Allow:\s*\//);
  expect(await robotsTxt.text()).toContain("sitemap.xml");

  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBe(true);
  const body = await sitemap.text();
  expect(body).toContain("https://compress.alexjungean.com</loc>");
  expect(body).toContain("https://compress.alexjungean.com/privacy</loc>");
  expect(body).toContain("https://compress.alexjungean.com/terms</loc>");
});
