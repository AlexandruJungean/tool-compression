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
  for (const path of ["/", "/privacy", "/terms", "/cookies", "/legal", "/accessibility"]) {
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
  expect(body).toContain("https://compress.alexjungean.com/cookies</loc>");
  expect(body).toContain("https://compress.alexjungean.com/legal</loc>");
  expect(body).toContain("https://compress.alexjungean.com/accessibility</loc>");
});

test("brand assets are published without user data", async ({ request }) => {
  const favicon = await request.get("/favicon.ico");
  expect(favicon.ok()).toBe(true);
  expect((await favicon.body())[0]).toBe(0x00);

  const faviconPng = await request.get("/favicon.png");
  expect(faviconPng.ok()).toBe(true);
  expect(faviconPng.headers()["content-type"]).toMatch(/image\/png/);

  const apple = await request.get("/apple-touch-icon.png");
  expect(apple.ok()).toBe(true);
  expect(apple.headers()["content-type"]).toMatch(/image\/png/);

  const logo = await request.get("/logo.webp");
  expect(logo.ok()).toBe(true);

  const og = await request.get("/og.png");
  expect(og.ok()).toBe(true);
  const ogBytes = await og.body();
  expect(ogBytes.subarray(0, 8)).toEqual(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
  expect(Buffer.from(ogBytes).includes(Buffer.from("secret-filename"))).toBe(false);
});
