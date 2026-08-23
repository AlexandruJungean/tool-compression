import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";
import { stillJpeg, stillPng, svgStub } from "../fixtures/images";

test("Add images is above the fold and Advanced settings starts closed", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto("/");
  const zone = page.getByTestId("add-images-zone");
  await expect(zone).toBeInViewport();
  await expect(page.getByRole("link", { name: "File Compression" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Other tools" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "File Compression" })).toHaveCount(1);
  await expect(page.getByRole("heading", { name: "How it works" })).toHaveCount(0);
  await expect(page.locator("details").first()).not.toHaveAttribute("open");
  await expect(page.locator("#add-images")).toBeFocused();
});

test("a valid JPEG starts Smart compression without an extra click", async ({ page }) => {
  await page.goto("/");
  await page.locator("#add-images").setInputFiles({
    name: "photo.jpg",
    mimeType: "image/jpeg",
    buffer: Buffer.from(stillJpeg()),
  });
  await expect(page.getByText("photo.jpg").first()).toBeVisible({ timeout: 15_000 });
  await expect(page.getByRole("link", { name: "Download" })).toBeVisible();
  await expect(page.getByText(/Already optimized|saved/)).toBeVisible();
});

test("a mixed batch keeps a valid PNG and rejects SVG independently", async ({ page }) => {
  await page.goto("/");
  await page.locator("#add-images").setInputFiles([
    { name: "keep.png", mimeType: "image/png", buffer: Buffer.from(stillPng()) },
    { name: "skip.svg", mimeType: "image/svg+xml", buffer: Buffer.from(svgStub()) },
  ]);
  await expect(page.getByText("keep.png").first()).toBeVisible({ timeout: 15_000 });
  await expect(page.getByText(/SVG files are not accepted/)).toBeVisible();
  await expect(page.getByRole("link", { name: "Download" })).toBeVisible();
});

test("changing max width regenerates the affected result", async ({ page }) => {
  await page.goto("/");
  await page.locator("#add-images").setInputFiles({
    name: "sized.jpg",
    mimeType: "image/jpeg",
    buffer: Buffer.from(stillJpeg(256, 256)),
  });
  await expect(page.getByRole("link", { name: "Download" })).toBeVisible({ timeout: 15_000 });

  await page.getByText("Advanced settings").click();
  await page.getByLabel("Maximum width").fill("8");
  await page.getByLabel("Maximum width").blur();
  await expect(page.getByText(/8×8/)).toBeVisible({ timeout: 15_000 });
});

test("Download all saves a ZIP with the visible output names", async ({ page }) => {
  await page.goto("/");
  await page.locator("#add-images").setInputFiles([
    { name: "one.jpg", mimeType: "image/jpeg", buffer: Buffer.from(stillJpeg()) },
    { name: "two.png", mimeType: "image/png", buffer: Buffer.from(stillPng()) },
  ]);
  await expect(page.getByRole("link", { name: "Download" })).toHaveCount(2, { timeout: 15_000 });

  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "Download all" }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("file-compression-images.zip");

  const path = await download.path();
  expect(path).toBeTruthy();
  const bytes = await readFile(path!);
  expect(bytes[0]).toBe(0x50);
  expect(bytes[1]).toBe(0x4b);
  const latin1 = bytes.toString("latin1");
  expect(latin1).toContain("one.jpg");
  expect(latin1).toContain("two.png");
});

test("pasted text does not trigger a network fetch", async ({ page }) => {
  const requests: string[] = [];
  page.on("request", (request) => {
    requests.push(request.url());
  });
  await page.goto("/");
  await expect(page.locator("[data-worker-ready=true]")).toBeVisible();
  await page.waitForLoadState("networkidle");
  const before = requests.length;
  await page.evaluate(() => {
    const event = new ClipboardEvent("paste", { bubbles: true, cancelable: true });
    Object.defineProperty(event, "clipboardData", {
      value: {
        files: [],
        getData: () => "https://example.com/photo.jpg",
      },
    });
    window.dispatchEvent(event);
  });
  await page.waitForTimeout(250);
  expect(requests.slice(before)).toEqual([]);
});
