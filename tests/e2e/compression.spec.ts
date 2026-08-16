import { expect, test } from "@playwright/test";
import { outputHasSourceMetadata } from "@/lib/exif";
import {
  alphaPng,
  animatedWebpStub,
  apng,
  avifStub,
  jpegWithOrientation,
  pngWithText,
  stillJpeg,
  stillPng,
  svgStub,
  truncate,
} from "../fixtures/images";
import { compressInPage, createBrowserAlphaSource, readPixelInPage, waitForPhase0 } from "./helpers";

function fromBase64(value: string | undefined): Uint8Array {
  expect(value).toBeTruthy();
  return Uint8Array.from(Buffer.from(value!, "base64"));
}

function near(value: number, expected: number, tolerance: number): void {
  expect(Math.abs(value - expected)).toBeLessThanOrEqual(tolerance);
}

test.describe("browser compression contract", () => {
  test.beforeEach(async ({ page }) => {
    await waitForPhase0(page);
  });

  test("applies JPEG orientation and strips metadata", async ({ page }) => {
    const source = jpegWithOrientation(6, 32, 32);
    expect(outputHasSourceMetadata(source, "jpeg")).toBe(true);

    const result = await compressInPage(page, {
      routeId: "jpeg-to-jpeg",
      bytes: source,
      mime: "image/jpeg",
      filename: "oriented.jpg",
      quality: 0.92,
    });
    expect(result.ok, result.message).toBe(true);
    expect(result.width).toBe(32);
    expect(result.height).toBe(32);
    expect(result.orientation).toBe(6);

    const output = fromBase64(result.bytesBase64);
    expect(outputHasSourceMetadata(output, "jpeg")).toBe(false);

    const topRight = await readPixelInPage(page, output, "image/jpeg", 29, 2);
    near(topRight.r, 255, 45);
    near(topRight.g, 0, 45);
    near(topRight.b, 0, 45);

    expect(await page.evaluate(() => window.__CRUSHD_PHASE0__!.objectUrlCount())).toBeGreaterThan(0);
    await page.evaluate(() => window.__CRUSHD_PHASE0__!.revokeAll());
    expect(await page.evaluate(() => window.__CRUSHD_PHASE0__!.objectUrlCount())).toBe(0);
  });

  test("applies mirrored JPEG orientation 7 on a non-square image", async ({ page }) => {
    const source = jpegWithOrientation(7, 32, 16);
    const result = await compressInPage(page, {
      routeId: "jpeg-to-jpeg",
      bytes: source,
      mime: "image/jpeg",
      filename: "mirror.jpg",
      quality: 0.92,
    });
    expect(result.ok, result.message).toBe(true);
    expect(result.width).toBe(16);
    expect(result.height).toBe(32);
    expect(result.orientation).toBe(7);

    const output = fromBase64(result.bytesBase64);
    expect(outputHasSourceMetadata(output, "jpeg")).toBe(false);
    const topRight = await readPixelInPage(page, output, "image/jpeg", 13, 2);
    near(topRight.r, 0, 45);
    near(topRight.g, 255, 45);
    near(topRight.b, 0, 45);
  });

  test("strips PNG text by compressing the file that contains it", async ({ page }) => {
    const pngSource = pngWithText("Comment", "phase0-png-text\n".repeat(80));
    expect(outputHasSourceMetadata(pngSource, "png")).toBe(true);
    const pngOut = await compressInPage(page, {
      routeId: "png-to-png",
      bytes: pngSource,
      mime: "image/png",
      filename: "captioned.png",
    });
    expect(pngOut.ok, pngOut.message).toBe(true);
    expect(pngOut.alreadyOptimized).toBeFalsy();
    const pngBytes = fromBase64(pngOut.bytesBase64);
    expect(outputHasSourceMetadata(pngBytes, "png")).toBe(false);
  });

  test("preserves PNG and WebP alpha and writes WebP without EXIF", async ({ page }) => {
    const pngOut = await compressInPage(page, {
      routeId: "png-to-png",
      bytes: alphaPng(),
      mime: "image/png",
      filename: "alpha.png",
    });
    expect(pngOut.ok, pngOut.message).toBe(true);
    const pngBytes = fromBase64(pngOut.bytesBase64);
    const leftPng = await readPixelInPage(page, pngBytes, "image/png", 2, 8);
    expect(leftPng.a).toBeLessThan(25);

    const webpSource = await createBrowserAlphaSource(page, "webp");
    const webpOut = await compressInPage(page, {
      routeId: "webp-to-webp",
      bytes: webpSource,
      mime: "image/webp",
      filename: "alpha.webp",
    });
    expect(webpOut.ok, webpOut.message).toBe(true);
    const webpBytes = fromBase64(webpOut.bytesBase64);
    expect(outputHasSourceMetadata(webpBytes, "webp")).toBe(false);
    const leftWebp = await readPixelInPage(page, webpBytes, "image/webp", 2, 8);
    expect(leftWebp.a).toBeLessThan(25);
  });

  test("rejects animation, AVIF, SVG, and truncated input in the browser", async ({ page }) => {
    const cases = [
      { bytes: apng(), mime: "image/png", filename: "a.png", routeId: "png-to-png" as const, code: "animation-rejected" },
      {
        bytes: animatedWebpStub(),
        mime: "image/webp",
        filename: "a.webp",
        routeId: "webp-to-webp" as const,
        code: "animation-rejected",
      },
      { bytes: avifStub(), mime: "image/avif", filename: "a.avif", routeId: "png-to-png" as const, code: "avif-rejected" },
      { bytes: svgStub(), mime: "image/svg+xml", filename: "a.svg", routeId: "png-to-png" as const, code: "svg-rejected" },
      {
        bytes: truncate(stillPng(), 24),
        mime: "image/png",
        filename: "a.png",
        routeId: "png-to-png" as const,
        code: "truncated-input",
      },
      {
        bytes: truncate(stillJpeg(), 10),
        mime: "image/jpeg",
        filename: "a.jpg",
        routeId: "jpeg-to-jpeg" as const,
        code: "truncated-input",
      },
    ];

    for (const item of cases) {
      const result = await compressInPage(page, item);
      expect(result.ok, item.filename).toBe(false);
      expect(result.code).toBe(item.code);
    }
  });
});
