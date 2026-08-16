import { IMAGE_FORMATS, ROUTE_IDS, type ImageFormat, type RouteId } from "@/types/compression";

export const JPEG_SIGNATURE = [0xff, 0xd8, 0xff] as const;
export const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a] as const;

export type FormatSpec = {
  id: ImageFormat;
  label: "JPEG" | "PNG" | "WebP";
  canonicalMime: `image/${"jpeg" | "png" | "webp"}`;
  acceptedExtensions: readonly string[];
  outputExtension: ".jpg" | ".png" | ".webp";
};

export const FORMATS: Record<ImageFormat, FormatSpec> = {
  jpeg: {
    id: "jpeg",
    label: "JPEG",
    canonicalMime: "image/jpeg",
    acceptedExtensions: [".jpg", ".jpeg"],
    outputExtension: ".jpg",
  },
  png: {
    id: "png",
    label: "PNG",
    canonicalMime: "image/png",
    acceptedExtensions: [".png"],
    outputExtension: ".png",
  },
  webp: {
    id: "webp",
    label: "WebP",
    canonicalMime: "image/webp",
    acceptedExtensions: [".webp"],
    outputExtension: ".webp",
  },
};

export type CompressionRoute = {
  id: RouteId;
  source: ImageFormat;
  target: ImageFormat;
  label: string;
};

function route(format: ImageFormat): CompressionRoute {
  const spec = FORMATS[format];
  return {
    id: `${format}-to-${format}` as RouteId,
    source: format,
    target: format,
    label: `${spec.label} → ${spec.label}`,
  };
}

export const ROUTES: readonly CompressionRoute[] = [
  route("jpeg"),
  route("png"),
  route("webp"),
] as const;

export const ROUTE_BY_ID: Record<RouteId, CompressionRoute> = Object.fromEntries(
  ROUTES.map((item) => [item.id, item]),
) as Record<RouteId, CompressionRoute>;

export function isImageFormat(value: string): value is ImageFormat {
  return (IMAGE_FORMATS as readonly string[]).includes(value);
}

export function isRouteId(value: string): value is RouteId {
  return (ROUTE_IDS as readonly string[]).includes(value);
}

export function getRoute(id: RouteId): CompressionRoute {
  return ROUTE_BY_ID[id];
}

export function findRoute(source: ImageFormat, target: ImageFormat): CompressionRoute | undefined {
  return ROUTES.find((item) => item.source === source && item.target === target);
}

export function routeFor(format: ImageFormat): CompressionRoute {
  const found = findRoute(format, format);
  if (!found) {
    throw new Error(`Missing same-format route for ${format}`);
  }
  return found;
}

export function routeCount(): number {
  return ROUTES.length;
}
