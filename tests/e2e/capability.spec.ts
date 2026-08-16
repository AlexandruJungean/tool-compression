import { expect, test } from "@playwright/test";
import { ROUTE_IDS } from "@/types/compression";
import { compressInPage, createBrowserSource, waitForPhase0 } from "./helpers";

test("runtime probes decode and encode all three registry routes", async ({ page }) => {
  await waitForPhase0(page);
  const results = await page.evaluate(() => window.__CRUSHD_PHASE0__!.probeAll());
  expect(results.map((item) => item.routeId)).toEqual([...ROUTE_IDS]);
  for (const result of results) {
    expect(result, result.error?.message).toMatchObject({ ok: true });
    expect(result.outputMime).toMatch(/^image\/(jpeg|png|webp)$/);
  }
});

test("worker path encodes each route with a matching output signature", async ({ page }) => {
  await waitForPhase0(page);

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
      filename: `probe.${source === "jpeg" ? "jpg" : source}`,
      useWorker: true,
    });
    expect(result.ok, `${routeId}: ${result.message}`).toBe(true);
    expect(result.byteLength).toBeGreaterThan(0);
    if (routeId === "jpeg-to-jpeg") {
      expect(result.mime).toBe("image/jpeg");
      expect(result.extension).toBe(".jpg");
      expect(result.signatureHex?.startsWith("ff d8 ff")).toBe(true);
    } else if (routeId === "png-to-png") {
      expect(result.mime).toBe("image/png");
      expect(result.extension).toBe(".png");
      expect(result.signatureHex?.startsWith("89 50 4e 47")).toBe(true);
    } else {
      expect(result.mime).toBe("image/webp");
      expect(result.extension).toBe(".webp");
      expect(result.signatureHex?.startsWith("52 49 46 46")).toBe(true);
    }
  }
});
