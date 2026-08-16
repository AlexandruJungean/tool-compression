import { toArrayBuffer } from "@/lib/bytes";
import { PHASE1_CEILINGS } from "@/lib/ceilings";
import { SMART_DEFAULTS, decideSmartKeep } from "@/lib/defaults";
import { readJpegOrientation, stripJpegExif } from "@/lib/exif";
import { FORMATS, getRoute } from "@/lib/registry";
import {
  fail,
  gateDecodedSize,
  inspectBytes,
  inspectRoute,
  verifyOutputSignature,
} from "@/lib/validation";
import type {
  CompressOptions,
  CompressResult,
  ImageFormat,
  ResourceCeilings,
  RouteId,
} from "@/types/compression";

export type CompressRequest = {
  routeId: RouteId;
  bytes: Uint8Array;
  mime?: string;
  filename?: string;
  options?: CompressOptions;
  ceilings?: ResourceCeilings;
};

type AnyCanvas = OffscreenCanvas | HTMLCanvasElement;

function createCanvas(width: number, height: number): AnyCanvas {
  if (typeof OffscreenCanvas !== "undefined") {
    return new OffscreenCanvas(width, height);
  }
  if (typeof document !== "undefined") {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    return canvas;
  }
  throw new Error("Canvas is unavailable in this environment.");
}

async function canvasToBlob(
  canvas: AnyCanvas,
  type: string,
  quality?: number,
): Promise<Blob> {
  if ("convertToBlob" in canvas) {
    return canvas.convertToBlob({ type, quality });
  }
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) {
          resolve(blob);
        } else {
          reject(new Error("Canvas toBlob returned empty output."));
        }
      },
      type,
      quality,
    );
  });
}

function scaledSize(
  width: number,
  height: number,
  maxWidth?: number,
  maxHeight?: number,
): { width: number; height: number } {
  let nextWidth = width;
  let nextHeight = height;
  const widthScale = maxWidth && maxWidth > 0 ? maxWidth / nextWidth : 1;
  const heightScale = maxHeight && maxHeight > 0 ? maxHeight / nextHeight : 1;
  const scale = Math.min(1, widthScale, heightScale);
  if (scale < 1) {
    nextWidth = Math.max(1, Math.round(nextWidth * scale));
    nextHeight = Math.max(1, Math.round(nextHeight * scale));
  }
  return { width: nextWidth, height: nextHeight };
}

async function applyJpegOrientation(bitmap: ImageBitmap, orientation: number): Promise<ImageBitmap> {
  if (orientation <= 1 || orientation > 8) {
    return bitmap;
  }

  const swapped = orientation >= 5;
  const width = swapped ? bitmap.height : bitmap.width;
  const height = swapped ? bitmap.width : bitmap.height;
  const canvas = createCanvas(width, height);
  const context = canvas.getContext("2d") as
    | OffscreenCanvasRenderingContext2D
    | CanvasRenderingContext2D
    | null;
  if (!context) {
    throw new Error("This browser cannot apply JPEG orientation.");
  }

  switch (orientation) {
    case 2:
      context.transform(-1, 0, 0, 1, bitmap.width, 0);
      break;
    case 3:
      context.transform(-1, 0, 0, -1, bitmap.width, bitmap.height);
      break;
    case 4:
      context.transform(1, 0, 0, -1, 0, bitmap.height);
      break;
    case 5:
      context.transform(0, 1, 1, 0, 0, 0);
      break;
    case 6:
      context.transform(0, 1, -1, 0, bitmap.height, 0);
      break;
    case 7:
      context.transform(0, -1, -1, 0, bitmap.height, bitmap.width);
      break;
    case 8:
      context.transform(0, -1, 1, 0, 0, bitmap.width);
      break;
    default:
      break;
  }

  try {
    context.drawImage(bitmap, 0, 0);
    return await createImageBitmap(canvas);
  } finally {
    bitmap.close();
  }
}

export async function decodeOrientedBitmap(bytes: Uint8Array, mime: string): Promise<ImageBitmap> {
  if (mime !== "image/jpeg") {
    return createImageBitmap(new Blob([toArrayBuffer(bytes)], { type: mime }));
  }

  const orientation = readJpegOrientation(bytes);
  const decodable = orientation === 1 ? bytes : stripJpegExif(bytes);
  const blob = new Blob([toArrayBuffer(decodable)], { type: mime });

  let stored: ImageBitmap;
  try {
    stored = await createImageBitmap(blob);
  } catch {
    throw new Error("This browser cannot apply JPEG orientation.");
  }

  try {
    return await applyJpegOrientation(stored, orientation);
  } catch {
    throw new Error("This browser cannot apply JPEG orientation.");
  }
}

export function qualityFor(format: ImageFormat, override?: number): number | undefined {
  if (format === "png") {
    return undefined;
  }
  if (override !== undefined) {
    return override;
  }
  return format === "jpeg" ? SMART_DEFAULTS.jpegQuality : SMART_DEFAULTS.webpQuality;
}

export async function compressImage(request: CompressRequest): Promise<CompressResult> {
  const route = getRoute(request.routeId);
  const routeError = inspectRoute(route.source, route.target);
  if (routeError) {
    return { ok: false, error: routeError };
  }

  const ceilings = request.ceilings ?? PHASE1_CEILINGS;
  const inspected = inspectBytes(
    request.bytes,
    { mime: request.mime, filename: request.filename },
    ceilings,
  );
  if (!inspected.ok) {
    return inspected;
  }
  if (inspected.format !== route.source) {
    return {
      ok: false,
      error: fail(
        "unregistered-route",
        `This file is ${FORMATS[inspected.format].label}, not ${FORMATS[route.source].label}.`,
      ),
    };
  }

  let bitmap: ImageBitmap;
  try {
    bitmap = await decodeOrientedBitmap(request.bytes, inspected.mime);
  } catch {
    return {
      ok: false,
      error: fail("decode-failed", "The image could not be fully decoded and was not repaired."),
    };
  }

  const sourceWidth = bitmap.width;
  const sourceHeight = bitmap.height;
  const sizeError = gateDecodedSize(sourceWidth, sourceHeight, ceilings);
  if (sizeError) {
    bitmap.close();
    return { ok: false, error: sizeError };
  }

  const outputSize = scaledSize(
    sourceWidth,
    sourceHeight,
    request.options?.maxWidth,
    request.options?.maxHeight,
  );

  let canvas: AnyCanvas;
  let context: OffscreenCanvasRenderingContext2D | CanvasRenderingContext2D | null;
  try {
    canvas = createCanvas(outputSize.width, outputSize.height);
    context = canvas.getContext("2d", { alpha: route.target !== "jpeg" }) as
      | OffscreenCanvasRenderingContext2D
      | CanvasRenderingContext2D
      | null;
  } catch {
    bitmap.close();
    return {
      ok: false,
      error: fail("capability-failed", "This browser cannot allocate a canvas for compression."),
    };
  }

  if (!context) {
    bitmap.close();
    return {
      ok: false,
      error: fail("capability-failed", "This browser cannot create a 2D canvas context."),
    };
  }

  if (route.target === "jpeg") {
    context.fillStyle = "#FFFFFF";
    context.fillRect(0, 0, outputSize.width, outputSize.height);
  } else {
    context.clearRect(0, 0, outputSize.width, outputSize.height);
  }

  context.drawImage(bitmap, 0, 0, outputSize.width, outputSize.height);
  bitmap.close();

  const targetSpec = FORMATS[route.target];
  const quality = qualityFor(route.target, request.options?.quality);

  let blob: Blob;
  try {
    blob = await canvasToBlob(canvas, targetSpec.canonicalMime, quality);
  } catch {
    return {
      ok: false,
      error: fail("encode-failed", `Encoding to ${targetSpec.label} failed.`),
    };
  }

  if (blob.type && blob.type !== targetSpec.canonicalMime) {
    return {
      ok: false,
      error: fail(
        "encoder-fallback",
        `The encoder produced ${blob.type || "an empty type"} instead of ${targetSpec.canonicalMime}.`,
      ),
    };
  }

  const outputBytes = new Uint8Array(await blob.arrayBuffer());
  if (outputBytes.byteLength === 0) {
    return {
      ok: false,
      error: fail("encode-failed", `Encoding to ${targetSpec.label} produced an empty file.`),
    };
  }

  const signatureError = verifyOutputSignature(outputBytes, route.target);
  if (signatureError) {
    return { ok: false, error: signatureError };
  }

  const verifiedBlob =
    blob.type === targetSpec.canonicalMime
      ? blob
      : new Blob([toArrayBuffer(outputBytes)], { type: targetSpec.canonicalMime });

  const { keepOriginal, alreadyOptimized } = decideSmartKeep(
    request.bytes.byteLength,
    outputBytes.byteLength,
    Boolean(request.options?.keepOriginalIfNotSmaller),
  );

  if (keepOriginal) {
    const originalBlob = new Blob([toArrayBuffer(request.bytes)], { type: inspected.mime });
    return {
      ok: true,
      routeId: route.id,
      blob: originalBlob,
      bytes: request.bytes,
      mime: inspected.mime,
      extension: targetSpec.outputExtension,
      width: sourceWidth,
      height: sourceHeight,
      sourceWidth,
      sourceHeight,
      orientation: route.source === "jpeg" ? readJpegOrientation(request.bytes) : 1,
      inputByteLength: request.bytes.byteLength,
      alreadyOptimized: true,
    };
  }

  return {
    ok: true,
    routeId: route.id,
    blob: verifiedBlob,
    bytes: outputBytes,
    mime: targetSpec.canonicalMime,
    extension: targetSpec.outputExtension,
    width: outputSize.width,
    height: outputSize.height,
    sourceWidth,
    sourceHeight,
    orientation: route.source === "jpeg" ? readJpegOrientation(request.bytes) : 1,
    inputByteLength: request.bytes.byteLength,
    alreadyOptimized,
  };
}
