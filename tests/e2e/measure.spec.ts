import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { expect, test } from "@playwright/test";
import { ENCODER_CANDIDATES } from "@/lib/defaults";
import { ROUTE_IDS } from "@/types/compression";
import { compressInPage, createBrowserSource, meanChannelDelta, waitForPhase0 } from "./helpers";

type MemoryInfo = { usedJSHeapSize?: number };

function fromBase64(value: string | undefined): Uint8Array {
  expect(value).toBeTruthy();
  return Uint8Array.from(Buffer.from(value!, "base64"));
}

test("records capability, encoder, size, and concurrency measurements", async ({ page, browserName }, testInfo) => {
  test.setTimeout(180_000);
  await waitForPhase0(page);
  const userAgent = await page.evaluate(() => navigator.userAgent);
  const probes = await page.evaluate(() => window.__CRUSHD_PHASE0__!.probeAll());

  const jpegSource = await createBrowserSource(page, "jpeg", 256);
  const pngSource = await createBrowserSource(page, "png", 256);
  const webpSource = await createBrowserSource(page, "webp", 256);

  const qualitySamples = [];
  for (const quality of ENCODER_CANDIDATES) {
    const started = Date.now();
    const jpeg = await compressInPage(page, {
      routeId: "jpeg-to-jpeg",
      bytes: jpegSource,
      mime: "image/jpeg",
      filename: "measure.jpg",
      quality,
    });
    const webp = await compressInPage(page, {
      routeId: "webp-to-webp",
      bytes: webpSource,
      mime: "image/webp",
      filename: "measure.webp",
      quality,
    });
    qualitySamples.push({
      quality,
      jpegBytes: jpeg.byteLength,
      jpegOk: jpeg.ok,
      jpegAlreadyOptimized: jpeg.alreadyOptimized,
      jpegMae: jpeg.ok ? await meanChannelDelta(page, jpegSource, "image/jpeg", fromBase64(jpeg.bytesBase64), "image/jpeg") : null,
      webpBytes: webp.byteLength,
      webpOk: webp.ok,
      webpAlreadyOptimized: webp.alreadyOptimized,
      webpMae: webp.ok ? await meanChannelDelta(page, webpSource, "image/webp", fromBase64(webp.bytesBase64), "image/webp") : null,
      elapsedMs: Date.now() - started,
    });
  }

  const pngStarted = Date.now();
  const png = await compressInPage(page, {
    routeId: "png-to-png",
    bytes: pngSource,
    mime: "image/png",
    filename: "measure.png",
  });
  const pngSample = {
    sourceBytes: pngSource.byteLength,
    outputBytes: png.byteLength,
    ok: png.ok,
    alreadyOptimized: png.alreadyOptimized,
    mae: png.ok ? await meanChannelDelta(page, pngSource, "image/png", fromBase64(png.bytesBase64), "image/png") : null,
    elapsedMs: Date.now() - pngStarted,
  };

  const sizeSamples = [];
  for (const size of [64, 256, 512, 1024, 2048]) {
    const source = await createBrowserSource(page, "png", size);
    const heapBefore = await page.evaluate(() => {
      const memory = (performance as Performance & { memory?: MemoryInfo }).memory;
      return memory?.usedJSHeapSize ?? null;
    });
    const started = Date.now();
    const result = await compressInPage(page, {
      routeId: "png-to-png",
      bytes: source,
      mime: "image/png",
      filename: `size-${size}.png`,
    });
    const heapAfter = await page.evaluate(() => {
      const memory = (performance as Performance & { memory?: MemoryInfo }).memory;
      return memory?.usedJSHeapSize ?? null;
    });
    sizeSamples.push({
      size,
      sourceBytes: source.byteLength,
      decodedPixels: size * size,
      ok: result.ok,
      message: result.message,
      outputBytes: result.byteLength,
      elapsedMs: Date.now() - started,
      heapBefore,
      heapAfter,
      heapDelta: heapBefore !== null && heapAfter !== null ? heapAfter - heapBefore : null,
    });
  }

  const concurrencySamples = [];
  const batchSource = await createBrowserSource(page, "jpeg", 512);
  for (const concurrency of [1, 2, 4]) {
    const started = Date.now();
    const jobs = Array.from({ length: concurrency }, () =>
      compressInPage(page, {
        routeId: "jpeg-to-jpeg",
        bytes: batchSource,
        mime: "image/jpeg",
        filename: "batch.jpg",
      }),
    );
    const results = await Promise.all(jobs);
    concurrencySamples.push({
      concurrency,
      ok: results.every((item) => item.ok),
      elapsedMs: Date.now() - started,
      failures: results.filter((item) => !item.ok).map((item) => item.message),
    });
  }

  const evidence = {
    recordedAt: new Date().toISOString(),
    browserName,
    project: testInfo.project.name,
    userAgent,
    viewport: testInfo.project.use.viewport,
    probes,
    qualitySamples,
    pngSample,
    sizeSamples,
    concurrencySamples,
  };

  const directory = path.join(process.cwd(), "tests/evidence");
  await mkdir(directory, { recursive: true });
  const filename = `measure-${testInfo.project.name}.json`;
  await writeFile(path.join(directory, filename), `${JSON.stringify(evidence, null, 2)}\n`);

  expect(probes.every((item) => item.ok)).toBe(true);
  expect(qualitySamples.every((item) => item.jpegOk && item.webpOk)).toBe(true);
  expect(pngSample.ok).toBe(true);
  expect(sizeSamples.every((item) => item.ok)).toBe(true);
  expect(concurrencySamples.every((item) => item.ok)).toBe(true);
  expect(ROUTE_IDS).toHaveLength(3);
});
