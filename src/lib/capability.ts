import { compressImage } from "@/lib/compress";
import { FORMATS, ROUTES } from "@/lib/registry";
import type { CompressResult, ImageFormat, ProbeResult, RouteId } from "@/types/compression";

export type ProbeCompress = (input: {
  routeId: RouteId;
  bytes: Uint8Array;
  mime?: string;
  filename?: string;
}) => Promise<CompressResult>;

export type SyntheticSourceFactory = (format: ImageFormat) => Promise<Uint8Array>;

async function canvasSource(format: ImageFormat): Promise<Uint8Array> {
  const canvas = document.createElement("canvas");
  canvas.width = 8;
  canvas.height = 8;
  const context = canvas.getContext("2d", { alpha: true });
  if (!context) {
    throw new Error("2D canvas context is unavailable.");
  }
  context.clearRect(0, 0, 8, 8);
  context.fillStyle = "rgba(255, 0, 0, 0.5)";
  context.fillRect(0, 0, 4, 8);
  context.fillStyle = "rgba(0, 0, 255, 1)";
  context.fillRect(4, 0, 4, 8);

  const mime = FORMATS[format].canonicalMime;
  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((value) => {
      if (value) {
        resolve(value);
      } else {
        reject(new Error(`Could not encode probe source as ${mime}.`));
      }
    }, mime);
  });
  if (blob.type && blob.type !== mime) {
    throw new Error(`Probe source encoder fell back to ${blob.type}.`);
  }
  return new Uint8Array(await blob.arrayBuffer());
}

export async function probeRoute(
  routeId: RouteId,
  makeSource?: SyntheticSourceFactory,
  compress?: ProbeCompress,
): Promise<ProbeResult> {
  const sourceFactory = makeSource ?? canvasSource;
  const runCompress = compress ?? compressImage;
  const route = ROUTES.find((item) => item.id === routeId);
  if (!route) {
    return {
      routeId,
      ok: false,
      error: { code: "unregistered-route", message: "Unknown route." },
      elapsedMs: 0,
    };
  }

  const started = performance.now();
  let result: CompressResult;
  try {
    const bytes = await sourceFactory(route.source);
    result = await runCompress({
      routeId,
      bytes,
      mime: FORMATS[route.source].canonicalMime,
      filename: `probe.${route.source === "jpeg" ? "jpg" : route.source}`,
    });
  } catch (error) {
    return {
      routeId,
      ok: false,
      error: {
        code: "capability-failed",
        message: error instanceof Error ? error.message : "Capability probe failed.",
      },
      elapsedMs: Math.round(performance.now() - started),
    };
  }

  const elapsedMs = Math.round(performance.now() - started);
  if (!result.ok) {
    return { routeId, ok: false, error: result.error, elapsedMs };
  }

  return {
    routeId,
    ok: true,
    outputMime: result.mime,
    width: result.width,
    height: result.height,
    elapsedMs,
  };
}

export async function probeAllRoutes(
  makeSource?: SyntheticSourceFactory,
  compress?: ProbeCompress,
): Promise<ProbeResult[]> {
  const results: ProbeResult[] = [];
  for (const route of ROUTES) {
    results.push(await probeRoute(route.id, makeSource, compress));
  }
  return results;
}
