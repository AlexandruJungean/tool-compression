export const IMAGE_FORMATS = ["jpeg", "png", "webp"] as const;

export type ImageFormat = (typeof IMAGE_FORMATS)[number];

export const ROUTE_IDS = ["jpeg-to-jpeg", "png-to-png", "webp-to-webp"] as const;

export type RouteId = (typeof ROUTE_IDS)[number];

export type RejectionCode =
  | "unsupported-format"
  | "svg-rejected"
  | "avif-rejected"
  | "animation-rejected"
  | "unregistered-route"
  | "mime-mismatch"
  | "extension-mismatch"
  | "signature-mismatch"
  | "malformed-input"
  | "truncated-input"
  | "decode-failed"
  | "encode-failed"
  | "encoder-fallback"
  | "capability-failed"
  | "over-file-bytes"
  | "over-decoded-pixels"
  | "over-longest-edge"
  | "over-batch-bytes"
  | "over-batch-pixels"
  | "timeout"
  | "cancelled";

export type CompressionError = {
  code: RejectionCode;
  message: string;
};

export type InspectSuccess = {
  ok: true;
  format: ImageFormat;
  mime: string;
  extension: string | null;
  byteLength: number;
};

export type InspectFailure = {
  ok: false;
  error: CompressionError;
};

export type InspectResult = InspectSuccess | InspectFailure;

export type CompressOptions = {
  quality?: number;
  maxWidth?: number;
  maxHeight?: number;
  keepOriginalIfNotSmaller?: boolean;
};

export type CompressSuccess = {
  ok: true;
  routeId: RouteId;
  blob: Blob;
  bytes: Uint8Array;
  mime: string;
  extension: string;
  width: number;
  height: number;
  sourceWidth: number;
  sourceHeight: number;
  orientation: number;
  inputByteLength: number;
  alreadyOptimized: boolean;
};

export type CompressResult = CompressSuccess | InspectFailure;

export type ProbeResult = {
  routeId: RouteId;
  ok: boolean;
  error?: CompressionError;
  outputMime?: string;
  width?: number;
  height?: number;
  elapsedMs: number;
};

export type ResourceCeilings = {
  maxFileBytes: number;
  maxDecodedPixels: number;
  maxLongestEdge: number;
  maxBatchBytes: number;
  maxBatchPixels: number;
  maxConcurrency: number;
  processingTimeoutMs: number;
  maxPeakMemoryBytes: number;
};
