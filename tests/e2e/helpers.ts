import { expect, type Page, type Request } from "@playwright/test";
import type { Phase0SerializedResult } from "@/lib/phase0";
import type { RouteId } from "@/types/compression";

export function toBase64(bytes: Uint8Array): string {
  return Buffer.from(bytes).toString("base64");
}

export async function waitForPhase0(page: Page): Promise<void> {
  await page.addInitScript(() => {
    window.__CRUSHD_E2E__ = true;
  });
  await page.goto("/");
  await page.waitForFunction(
    () => window.__CRUSHD_PHASE0__?.ready === true && window.__CRUSHD_PHASE0__?.workerReady === true,
  );
}

export async function compressInPage(
  page: Page,
  input: {
    routeId: RouteId;
    bytes: Uint8Array;
    mime?: string;
    filename?: string;
    quality?: number;
    useWorker?: boolean;
    ceilings?: {
      maxFileBytes?: number;
      maxDecodedPixels?: number;
      maxLongestEdge?: number;
    };
  },
): Promise<Phase0SerializedResult> {
  return page.evaluate(async (payload) => {
    const api = window.__CRUSHD_PHASE0__;
    if (!api) {
      throw new Error("Phase 0 API is not mounted.");
    }
    const binary = atob(payload.b64);
    const bytes = new Uint8Array(binary.length);
    for (let index = 0; index < binary.length; index += 1) {
      bytes[index] = binary.charCodeAt(index);
    }
    return api.compressSerialized({
      routeId: payload.routeId,
      bytes,
      mime: payload.mime,
      filename: payload.filename,
      useWorker: payload.useWorker,
      options: {
        quality: payload.quality,
      },
      ceilings: payload.ceilings
        ? {
            maxFileBytes: payload.ceilings.maxFileBytes ?? Number.POSITIVE_INFINITY,
            maxDecodedPixels: payload.ceilings.maxDecodedPixels ?? Number.POSITIVE_INFINITY,
            maxLongestEdge: payload.ceilings.maxLongestEdge ?? Number.POSITIVE_INFINITY,
            maxBatchBytes: Number.POSITIVE_INFINITY,
            maxBatchPixels: Number.POSITIVE_INFINITY,
            maxConcurrency: Number.POSITIVE_INFINITY,
            processingTimeoutMs: Number.POSITIVE_INFINITY,
            maxPeakMemoryBytes: Number.POSITIVE_INFINITY,
          }
        : undefined,
    });
  }, { ...input, b64: toBase64(input.bytes) });
}

export async function inspectInPage(
  page: Page,
  bytes: Uint8Array,
  declared: { mime?: string; filename?: string },
) {
  return page.evaluate(
    ({ b64, declared: nextDeclared }) => {
      const api = window.__CRUSHD_PHASE0__;
      if (!api) {
        throw new Error("Phase 0 API is not mounted.");
      }
      const binary = atob(b64);
      const values = new Uint8Array(binary.length);
      for (let index = 0; index < binary.length; index += 1) {
        values[index] = binary.charCodeAt(index);
      }
      return api.inspect(values, nextDeclared);
    },
    { b64: toBase64(bytes), declared },
  );
}

export async function readPixelInPage(
  page: Page,
  bytes: Uint8Array,
  mime: string,
  x: number,
  y: number,
) {
  return page.evaluate(
    async ({ b64, mime: nextMime, x: nextX, y: nextY }) => {
      const api = window.__CRUSHD_PHASE0__;
      if (!api) {
        throw new Error("Phase 0 API is not mounted.");
      }
      const binary = atob(b64);
      const values = new Uint8Array(binary.length);
      for (let index = 0; index < binary.length; index += 1) {
        values[index] = binary.charCodeAt(index);
      }
      return api.readPixel(values, nextMime, nextX, nextY);
    },
    { b64: toBase64(bytes), mime, x, y },
  );
}

export function isSameOrigin(url: string, origin: string): boolean {
  return url.startsWith(origin) || url.startsWith("blob:") || url.startsWith("data:");
}

export function assertNoSensitivePayload(request: Request, markers: string[]): void {
  const headerText = Object.entries(request.headers())
    .map(([name, value]) => `${name}:${value}`)
    .join(" ");
  const haystack = `${request.url()} ${headerText} ${request.postData() ?? ""}`;
  for (const marker of markers) {
    expect(haystack, `request leaked marker ${marker}`).not.toContain(marker);
  }
}

export async function createBrowserAlphaSource(
  page: Page,
  format: "png" | "webp",
  width = 32,
  height = 16,
): Promise<Uint8Array> {
  const b64 = await page.evaluate(async ({ format: nextFormat, width: nextWidth, height: nextHeight }) => {
    const canvas = document.createElement("canvas");
    canvas.width = nextWidth;
    canvas.height = nextHeight;
    const context = canvas.getContext("2d", { alpha: true });
    if (!context) {
      throw new Error("2D context unavailable.");
    }
    context.clearRect(0, 0, nextWidth, nextHeight);
    context.fillStyle = "rgba(255, 0, 0, 0)";
    context.fillRect(0, 0, nextWidth / 2, nextHeight);
    context.fillStyle = "rgba(0, 255, 0, 0.5)";
    context.fillRect(nextWidth / 2, 0, 2, nextHeight);
    context.fillStyle = "rgba(0, 0, 255, 1)";
    context.fillRect(nextWidth / 2 + 2, 0, nextWidth / 2 - 2, nextHeight);
    const mime = nextFormat === "png" ? "image/png" : "image/webp";
    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob((value) => (value ? resolve(value) : reject(new Error("toBlob failed"))), mime);
    });
    if (blob.type && blob.type !== mime) {
      throw new Error(`Encoder fallback to ${blob.type}`);
    }
    const buffer = new Uint8Array(await blob.arrayBuffer());
    let binary = "";
    for (const byte of buffer) {
      binary += String.fromCharCode(byte);
    }
    return btoa(binary);
  }, { format, width, height });
  return Uint8Array.from(Buffer.from(b64, "base64"));
}

export async function createBrowserSource(
  page: Page,
  format: "jpeg" | "png" | "webp",
  size = 16,
): Promise<Uint8Array> {
  const b64 = await page.evaluate(async ({ format: nextFormat, size: nextSize }) => {
    const canvas = document.createElement("canvas");
    canvas.width = nextSize;
    canvas.height = nextSize;
    const context = canvas.getContext("2d", { alpha: true });
    if (!context) {
      throw new Error("2D context unavailable.");
    }
    context.clearRect(0, 0, nextSize, nextSize);
    context.fillStyle = "rgba(255, 0, 0, 0.4)";
    context.fillRect(0, 0, nextSize / 2, nextSize);
    context.fillStyle = "#0000ff";
    context.fillRect(nextSize / 2, 0, nextSize / 2, nextSize);
    const mime = nextFormat === "jpeg" ? "image/jpeg" : nextFormat === "png" ? "image/png" : "image/webp";
    const blob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob((value) => (value ? resolve(value) : reject(new Error("toBlob failed"))), mime);
    });
    if (blob.type && blob.type !== mime) {
      throw new Error(`Encoder fallback to ${blob.type}`);
    }
    const buffer = new Uint8Array(await blob.arrayBuffer());
    let binary = "";
    for (const byte of buffer) {
      binary += String.fromCharCode(byte);
    }
    return btoa(binary);
  }, { format, size });
  return Uint8Array.from(Buffer.from(b64, "base64"));
}

export async function meanChannelDelta(
  page: Page,
  source: Uint8Array,
  sourceMime: string,
  output: Uint8Array,
  outputMime: string,
): Promise<number> {
  return page.evaluate(
    async ({ sourceB64, sourceMime: nextSourceMime, outputB64, outputMime: nextOutputMime }) => {
      const decode = async (b64: string, mime: string) => {
        const binary = atob(b64);
        const bytes = new Uint8Array(binary.length);
        for (let index = 0; index < binary.length; index += 1) {
          bytes[index] = binary.charCodeAt(index);
        }
        const bitmap = await createImageBitmap(new Blob([bytes], { type: mime }));
        const canvas = document.createElement("canvas");
        canvas.width = bitmap.width;
        canvas.height = bitmap.height;
        const context = canvas.getContext("2d");
        if (!context) {
          bitmap.close();
          throw new Error("2D context unavailable.");
        }
        context.drawImage(bitmap, 0, 0);
        const data = context.getImageData(0, 0, bitmap.width, bitmap.height).data;
        bitmap.close();
        return { data, width: canvas.width, height: canvas.height };
      };

      const left = await decode(sourceB64, nextSourceMime);
      const right = await decode(outputB64, nextOutputMime);
      const length = Math.min(left.data.length, right.data.length);
      let total = 0;
      for (let index = 0; index < length; index += 1) {
        total += Math.abs((left.data[index] ?? 0) - (right.data[index] ?? 0));
      }
      return total / length;
    },
    {
      sourceB64: toBase64(source),
      sourceMime,
      outputB64: toBase64(output),
      outputMime,
    },
  );
}
