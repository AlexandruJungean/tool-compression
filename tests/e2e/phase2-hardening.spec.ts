import { expect, test } from "@playwright/test";
import {
  animatedWebpStub,
  apng,
  avifStub,
  stillJpeg,
  svgStub,
  truncate,
} from "../fixtures/images";

test("Add images stays above the fold at 360×800", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");
  await expect(page.locator("#add-images")).toBeFocused();
  await expect(page.getByTestId("add-images-zone")).toBeInViewport();
  await expect(page.getByRole("link", { name: "File Compression" })).toBeInViewport();
  await expect(page.locator("details").first()).not.toHaveAttribute("open");
});

test("dragging files over the page shows a drop overlay", async ({ page }) => {
  await page.goto("/");
  const dataTransfer = await page.evaluateHandle(() => {
    const transfer = new DataTransfer();
    transfer.items.add(new File(["x"], "drag.jpg", { type: "image/jpeg" }));
    return transfer;
  });
  await page.dispatchEvent("body", "dragenter", { dataTransfer });
  await expect(page.getByTestId("page-drop-overlay")).toBeVisible();
  await expect(page.getByText("Drop files here")).toBeVisible();
});

test("keyboard users can open Advanced settings and reach downloads", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#add-images")).toBeFocused();

  await page.keyboard.press("Tab");
  await expect(page.getByText("Advanced settings")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("details").first()).toHaveAttribute("open");
  await expect(page.getByLabel("JPEG quality")).toBeVisible();

  await page.locator("#add-images").setInputFiles({
    name: "photo.jpg",
    mimeType: "image/jpeg",
    buffer: Buffer.from(stillJpeg()),
  });
  const download = page.getByRole("link", { name: "Download" });
  await expect(download).toBeVisible({ timeout: 15_000 });
  await download.focus();
  await expect(download).toBeFocused();
  await expect(page.getByRole("button", { name: "Download all" })).toBeEnabled();
});

test("Reset to Smart restores measured defaults after a quality change", async ({ page }) => {
  await page.goto("/");
  await page.locator("#add-images").setInputFiles({
    name: "photo.jpg",
    mimeType: "image/jpeg",
    buffer: Buffer.from(stillJpeg()),
  });
  await expect(page.getByRole("link", { name: "Download" })).toBeVisible({ timeout: 15_000 });

  await page.getByText("Advanced settings").click();
  const quality = page.getByLabel("JPEG quality");
  await quality.fill("50");
  await expect(quality).toHaveValue("50");
  await page.getByRole("button", { name: "Reset to Smart" }).click();
  await expect(quality).toHaveValue("80");
});

test("rejected files show actionable errors and hide Retry", async ({ page }) => {
  await page.goto("/");
  await page.locator("#add-images").setInputFiles([
    { name: "keep.jpg", mimeType: "image/jpeg", buffer: Buffer.from(stillJpeg()) },
    { name: "skip.svg", mimeType: "image/svg+xml", buffer: Buffer.from(svgStub()) },
    { name: "skip.avif", mimeType: "image/avif", buffer: Buffer.from(avifStub()) },
    { name: "anim.png", mimeType: "image/png", buffer: Buffer.from(apng()) },
    { name: "anim.webp", mimeType: "image/webp", buffer: Buffer.from(animatedWebpStub()) },
    { name: "cut.jpg", mimeType: "image/jpeg", buffer: Buffer.from(truncate(stillJpeg(), 8)) },
  ]);

  await expect(page.getByText("keep.jpg").first()).toBeVisible({ timeout: 15_000 });
  await expect(page.getByText(/SVG files are not accepted/)).toBeVisible();
  await expect(page.getByText(/AVIF is unpublished/)).toBeVisible();
  await expect(page.getByText(/Animated PNG/)).toBeVisible();
  await expect(page.getByText(/Animated WebP/)).toBeVisible();
  await expect(page.getByText(/This JPEG is truncated/)).toBeVisible();
  await expect(page.getByRole("button", { name: "Retry" })).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Download" })).toBeVisible();
});

test("pasted image files use the local compression path", async ({ page }) => {
  const requests: string[] = [];
  page.on("request", (request) => {
    requests.push(request.url());
  });
  await page.goto("/");
  await expect(page.locator("[data-worker-ready=true]")).toBeVisible();
  await page.waitForLoadState("networkidle");
  const before = requests.length;
  const bytes = Array.from(stillJpeg());

  await page.evaluate((payload) => {
    const file = new File([new Uint8Array(payload)], "pasted.jpg", { type: "image/jpeg" });
    const event = new ClipboardEvent("paste", { bubbles: true, cancelable: true });
    Object.defineProperty(event, "clipboardData", {
      value: {
        files: [file],
        getData: () => "",
      },
    });
    window.dispatchEvent(event);
  }, bytes);

  await expect(page.getByText("pasted.jpg").first()).toBeVisible({ timeout: 15_000 });
  await expect(page.getByRole("link", { name: "Download" })).toBeVisible();
  expect(requests.slice(before).filter((url) => /^https?:/i.test(url))).toEqual([]);
});

test("the Phase 0 test harness is not mounted on the public tool route", async ({ page }) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  expect(await page.evaluate(() => window.__CRUSHD_PHASE0__)).toBeUndefined();
  expect(await page.evaluate(() => window.__CRUSHD_E2E__)).toBeUndefined();
});

test("unknown routes render the local 404 page with the required footer", async ({ page }) => {
  const response = await page.goto("/missing-page");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
  await expect(page.locator("footer")).toContainText("Developed by Alexandru Jungean");
});
