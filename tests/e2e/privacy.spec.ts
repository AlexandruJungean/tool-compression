import { expect, test, type Request } from "@playwright/test";
import { stillJpeg } from "../fixtures/images";
import { assertNoSensitivePayload, compressInPage, isSameOrigin, waitForPhase0 } from "./helpers";

const MARKERS = ["phase0-fixture-comment", "secret-filename.jpg"];

test("initial tool-route requests stay same-origin and processing emits none", async ({ page }) => {
  const requests: Request[] = [];
  page.on("request", (request) => {
    requests.push(request);
  });

  await waitForPhase0(page);
  await page.evaluate(() => window.__CRUSHD_PHASE0__!.probeAll());
  await compressInPage(page, {
    routeId: "jpeg-to-jpeg",
    bytes: stillJpeg(),
    mime: "image/jpeg",
    filename: "warmup.jpg",
  });
  await page.waitForLoadState("networkidle");

  const origin = new URL(page.url()).origin;
  const loadRequests = [...requests];
  for (const request of loadRequests) {
    expect(isSameOrigin(request.url(), origin), request.url()).toBe(true);
    expect(["GET", "HEAD"]).toContain(request.method());
    expect(request.url()).not.toMatch(/google-analytics|hotjar|sentry|segment|mixpanel|plausible/i);
    assertNoSensitivePayload(request, MARKERS);
  }

  const before = requests.length;
  const result = await compressInPage(page, {
    routeId: "jpeg-to-jpeg",
    bytes: stillJpeg(),
    mime: "image/jpeg",
    filename: "secret-filename.jpg",
  });
  expect(result.ok, result.message).toBe(true);

  const processing = requests.slice(before);
  expect(processing, processing.map((item) => item.url()).join(", ")).toEqual([]);
});

test("the file picker compresses a secret filename without new network requests", async ({
  page,
}) => {
  const requests: Request[] = [];
  page.on("request", (request) => {
    requests.push(request);
  });

  await page.goto("/");
  await expect(page.locator("[data-worker-ready=true]")).toBeVisible();
  await page.waitForLoadState("networkidle");
  const origin = new URL(page.url()).origin;
  for (const request of requests) {
    expect(isSameOrigin(request.url(), origin), request.url()).toBe(true);
    assertNoSensitivePayload(request, MARKERS);
  }

  const before = requests.length;
  await page.locator("#add-images").setInputFiles({
    name: "secret-filename.jpg",
    mimeType: "image/jpeg",
    buffer: Buffer.from(stillJpeg()),
  });
  await expect(page.getByRole("link", { name: "Download" })).toBeVisible({ timeout: 15_000 });
  await expect(page.getByText("secret-filename.jpg").first()).toBeVisible();

  const processing = requests.slice(before);
  const networked = processing.filter((item) => /^https?:/i.test(item.url()));
  expect(networked, networked.map((item) => item.url()).join(", ")).toEqual([]);
  for (const request of processing) {
    assertNoSensitivePayload(request, MARKERS);
  }
});
