import { expect, test } from "@playwright/test";
import { ROUTE_IDS } from "@/types/compression";
import { compressInPage, createBrowserSource, waitForPhase0 } from "./helpers";

test("all three routes work after bundled assets load with the network disabled", async ({ page, context }) => {
  await waitForPhase0(page);
  await page.waitForLoadState("networkidle");
  await page.evaluate(() => window.__CRUSHD_PHASE0__!.preloadWorker());
  await page.waitForTimeout(250);
  await context.setOffline(true);

  const sources = {
    jpeg: await createBrowserSource(page, "jpeg"),
    png: await createBrowserSource(page, "png"),
    webp: await createBrowserSource(page, "webp"),
  };

  for (const routeId of ROUTE_IDS) {
    const source = routeId.startsWith("jpeg") ? "jpeg" : routeId.startsWith("png") ? "png" : "webp";
    const result = await compressInPage(page, {
      routeId,
      bytes: sources[source],
      mime: source === "jpeg" ? "image/jpeg" : source === "png" ? "image/png" : "image/webp",
      filename: `offline.${source === "jpeg" ? "jpg" : source}`,
      useWorker: true,
    });
    expect(result.ok, `${routeId}: ${result.message}`).toBe(true);
    expect(result.byteLength).toBeGreaterThan(0);
  }

  await context.setOffline(false);
});
