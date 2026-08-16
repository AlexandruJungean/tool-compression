import type { CompressionError, ImageFormat, RejectionCode } from "@/types/compression";

const RETRYABLE_CODES = new Set<RejectionCode>([
  "decode-failed",
  "encode-failed",
  "encoder-fallback",
  "capability-failed",
  "timeout",
  "cancelled",
]);

export function canRetryItem(item: {
  format?: ImageFormat;
  status: string;
  error?: CompressionError;
}): boolean {
  return item.status === "error" && Boolean(item.format) && Boolean(item.error && RETRYABLE_CODES.has(item.error.code));
}

export function canUseMainThreadFallback(error: CompressionError, jobStarted: boolean): boolean {
  return !jobStarted && error.code === "capability-failed";
}
