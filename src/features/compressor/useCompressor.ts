"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { toArrayBuffer } from "@/lib/bytes";
import { probeAllRoutes } from "@/lib/capability";
import { PHASE1_CEILINGS } from "@/lib/ceilings";
import { compressImage } from "@/lib/compress";
import { SMART_DEFAULTS } from "@/lib/defaults";
import { createLimiter } from "@/lib/limiter";
import { canRetryItem, canUseMainThreadFallback } from "@/lib/errors";
import { acceptAttribute, outputFilename, uniqueOutputNames, zipFilename } from "@/lib/names";
import { ObjectUrlRegistry, ZIP_DOWNLOAD_REVOKE_MS } from "@/lib/object-urls";
import { FORMATS, routeFor } from "@/lib/registry";
import { fail, gateBatchTotals, gateDecodedSize, inspectBytes } from "@/lib/validation";
import { CompressionWorkerClient } from "@/lib/worker-client";
import { createZip } from "@/lib/zip";
import type {
  CompressOptions,
  CompressResult,
  CompressSuccess,
  CompressionError,
  ImageFormat,
} from "@/types/compression";

export type QueueStatus =
  | "queued"
  | "processing"
  | "ready"
  | "already-optimized"
  | "cancelled"
  | "error";

export type QueueItem = {
  id: string;
  filename: string;
  mime: string;
  bytes: Uint8Array;
  format?: ImageFormat;
  status: QueueStatus;
  error?: CompressionError;
  result?: CompressSuccess;
  sourcePreviewUrl?: string;
  previewUrl?: string;
  downloadUrl?: string;
  downloadName?: string;
  decodedPixels?: number;
};

type CompressorState = {
  items: QueueItem[];
  jpegQuality: number;
  webpQuality: number;
  maxWidth: string;
  maxHeight: string;
  disabledFormats: ImageFormat[];
  capabilityMessage?: string;
};

const INITIAL: CompressorState = {
  items: [],
  jpegQuality: SMART_DEFAULTS.jpegQuality,
  webpQuality: SMART_DEFAULTS.webpQuality,
  maxWidth: "",
  maxHeight: "",
  disabledFormats: [],
};

function nextId(): string {
  return `item-${crypto.randomUUID()}`;
}

function parseDimension(value: string): number | undefined {
  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    return undefined;
  }
  return Math.round(parsed);
}

function qualityForFormat(format: ImageFormat, jpegQuality: number, webpQuality: number): number | undefined {
  if (format === "jpeg") {
    return jpegQuality;
  }
  if (format === "webp") {
    return webpQuality;
  }
  return undefined;
}

function optionsFor(
  format: ImageFormat,
  settings: Pick<CompressorState, "jpegQuality" | "webpQuality" | "maxWidth" | "maxHeight">,
): CompressOptions {
  return {
    quality: qualityForFormat(format, settings.jpegQuality, settings.webpQuality),
    maxWidth: parseDimension(settings.maxWidth),
    maxHeight: parseDimension(settings.maxHeight),
    keepOriginalIfNotSmaller: true,
  };
}

async function decodeSize(bytes: Uint8Array, mime: string): Promise<{ width: number; height: number }> {
  const bitmap = await createImageBitmap(new Blob([toArrayBuffer(bytes)], { type: mime }), {
    imageOrientation: "from-image",
  }).catch(() => createImageBitmap(new Blob([toArrayBuffer(bytes)], { type: mime })));
  const size = { width: bitmap.width, height: bitmap.height };
  bitmap.close();
  return size;
}

export function useCompressor() {
  const urls = useMemo(() => new ObjectUrlRegistry(), []);
  const worker = useMemo(() => new CompressionWorkerClient(), []);
  const limiter = useMemo(() => createLimiter(PHASE1_CEILINGS.maxConcurrency), []);
  const generation = useRef(0);
  const jobs = useRef(new Map<string, { requestId: string; cancel: () => void }>());
  const [state, setState] = useState<CompressorState>(INITIAL);
  const stateRef = useRef(state);

  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  const disposeDerived = useCallback(
    (item: QueueItem) => {
      if (item.previewUrl) {
        urls.revoke(item.previewUrl);
      }
      if (item.downloadUrl && item.downloadUrl !== item.previewUrl) {
        urls.revoke(item.downloadUrl);
      }
    },
    [urls],
  );

  const disposeAll = useCallback(
    (item: QueueItem) => {
      disposeDerived(item);
      if (item.sourcePreviewUrl) {
        urls.revoke(item.sourcePreviewUrl);
      }
    },
    [disposeDerived, urls],
  );

  const itemIsCurrent = useCallback((id: string, gen: number) => {
    return generation.current === gen && stateRef.current.items.some((entry) => entry.id === id);
  }, []);

  const applyResult = useCallback(
    (id: string, result: CompressResult) => {
      setState((current) => ({
        ...current,
        items: current.items.map((entry) => {
          if (entry.id !== id) {
            return entry;
          }
          disposeDerived(entry);
          if (!result.ok) {
            return { ...entry, status: "error", error: result.error, result: undefined };
          }
          const previewUrl = urls.create(result.blob);
          return {
            ...entry,
            status: result.alreadyOptimized ? "already-optimized" : "ready",
            error: undefined,
            result,
            previewUrl,
            downloadUrl: previewUrl,
            downloadName: outputFilename(entry.filename, result.extension),
          };
        }),
      }));
    },
    [disposeDerived, urls],
  );

  const cancelAllJobs = useCallback(() => {
    for (const job of jobs.current.values()) {
      job.cancel();
    }
    jobs.current.clear();
  }, []);

  const compressOne = useCallback(
    async (item: QueueItem, settings: CompressorState, gen: number) => {
      if (!item.format) {
        return;
      }

      await limiter.acquire();
      let released = false;
      const release = () => {
        if (!released) {
          released = true;
          limiter.release();
        }
      };

      if (generation.current !== gen) {
        release();
        return;
      }

      setState((current) => ({
        ...current,
        items: current.items.map((entry) =>
          entry.id === item.id ? { ...entry, status: "processing", error: undefined } : entry,
        ),
      }));

      const request = {
        routeId: routeFor(item.format).id,
        bytes: item.bytes,
        mime: item.mime,
        filename: item.filename,
        options: optionsFor(item.format, settings),
        ceilings: PHASE1_CEILINGS,
        timeoutMs: PHASE1_CEILINGS.processingTimeoutMs,
      };

      const begun = await worker.begin(request);
      if (!begun.started) {
        release();
        if (!itemIsCurrent(item.id, gen)) {
          return;
        }
        if (canUseMainThreadFallback(begun.error, false)) {
          const fallback = await compressImage(request);
          if (!itemIsCurrent(item.id, gen)) {
            return;
          }
          applyResult(item.id, fallback);
          return;
        }
        applyResult(item.id, { ok: false, error: begun.error });
        return;
      }

      jobs.current.set(item.id, { requestId: begun.requestId, cancel: begun.cancel });

      let result: CompressResult;
      try {
        const timeoutMs = request.timeoutMs;
        if (timeoutMs && Number.isFinite(timeoutMs)) {
          let timeoutHandle: number | undefined;
          const timeoutPromise = new Promise<CompressResult>((resolve) => {
            timeoutHandle = self.setTimeout(() => {
              begun.cancel();
              resolve({
                ok: false,
                error: fail("timeout", `Compression exceeded ${timeoutMs} ms.`),
              });
            }, timeoutMs);
          });
          result = await Promise.race([begun.result, timeoutPromise]);
          if (timeoutHandle !== undefined) {
            self.clearTimeout(timeoutHandle);
          }
          void begun.result.finally(release);
        } else {
          result = await begun.result;
          release();
        }
      } catch (error) {
        release();
        throw error;
      } finally {
        const tracked = jobs.current.get(item.id);
        if (tracked?.requestId === begun.requestId) {
          jobs.current.delete(item.id);
        }
      }

      if (!itemIsCurrent(item.id, gen)) {
        return;
      }
      if (!result.ok && result.error.code === "cancelled") {
        return;
      }
      applyResult(item.id, result);
    },
    [applyResult, itemIsCurrent, limiter, worker],
  );

  const reprocess = useCallback(
    (predicate: (item: QueueItem) => boolean) => {
      const gen = ++generation.current;
      cancelAllJobs();
      const settings = stateRef.current;
      setState((current) => {
        const nextItems = current.items.map((item) => {
          if (!item.format || !predicate(item)) {
            return item;
          }
          disposeDerived(item);
          return {
            ...item,
            status: "queued" as const,
            error: undefined,
            result: undefined,
            previewUrl: undefined,
            downloadUrl: undefined,
            downloadName: undefined,
          };
        });
        queueMicrotask(() => {
          for (const item of nextItems) {
            if (item.status === "queued" && item.format && predicate(item)) {
              void compressOne(item, { ...current, ...settings, items: nextItems }, gen);
            }
          }
        });
        return { ...current, items: nextItems };
      });
    },
    [cancelAllJobs, compressOne, disposeDerived],
  );

  const addFiles = useCallback(
    async (files: File[]) => {
      const current = stateRef.current;
      if (current.disabledFormats.length === 3) {
        return;
      }
      const gen = generation.current;
      const additions: QueueItem[] = [];
      let batchPixels = current.items.reduce((sum, item) => sum + (item.decodedPixels ?? 0), 0);
      let batchBytes = current.items.reduce(
        (sum, item) => sum + (item.decodedPixels != null ? item.bytes.byteLength : 0),
        0,
      );

      const abandonAdditions = () => {
        for (const item of additions) {
          disposeAll(item);
        }
      };

      for (const file of files) {
        const bytes = new Uint8Array(await file.arrayBuffer());
        if (generation.current !== gen) {
          abandonAdditions();
          return;
        }
        const filename = file.name || "untitled";
        const inspected = inspectBytes(bytes, { mime: file.type, filename }, PHASE1_CEILINGS);
        if (!inspected.ok) {
          additions.push({
            id: nextId(),
            filename,
            mime: file.type,
            bytes,
            status: "error",
            error: inspected.error,
          });
          continue;
        }
        if (current.disabledFormats.includes(inspected.format)) {
          additions.push({
            id: nextId(),
            filename,
            mime: file.type || inspected.mime,
            bytes,
            format: inspected.format,
            status: "error",
            error: fail(
              "capability-failed",
              `${FORMATS[inspected.format].label} compression is unavailable in this browser.`,
            ),
          });
          continue;
        }

        let size: { width: number; height: number };
        try {
          size = await decodeSize(bytes, inspected.mime);
        } catch {
          additions.push({
            id: nextId(),
            filename,
            mime: file.type || inspected.mime,
            bytes,
            format: inspected.format,
            status: "error",
            error: fail("decode-failed", "The image could not be fully decoded and was not repaired."),
          });
          continue;
        }

        const sizeError = gateDecodedSize(size.width, size.height, PHASE1_CEILINGS);
        if (sizeError) {
          additions.push({
            id: nextId(),
            filename,
            mime: file.type || inspected.mime,
            bytes,
            format: inspected.format,
            status: "error",
            error: sizeError,
          });
          continue;
        }

        const nextBytes = batchBytes + bytes.byteLength;
        const nextPixels = batchPixels + size.width * size.height;
        const batchError = gateBatchTotals({ bytes: nextBytes, pixels: nextPixels }, PHASE1_CEILINGS);
        if (batchError) {
          additions.push({
            id: nextId(),
            filename,
            mime: file.type || inspected.mime,
            bytes,
            format: inspected.format,
            status: "error",
            error: batchError,
          });
          continue;
        }

        batchBytes = nextBytes;
        batchPixels = nextPixels;
        additions.push({
          id: nextId(),
          filename,
          mime: file.type || inspected.mime,
          bytes,
          format: inspected.format,
          status: "queued",
          sourcePreviewUrl: urls.create(new Blob([toArrayBuffer(bytes)], { type: inspected.mime })),
          decodedPixels: size.width * size.height,
        });
      }

      if (generation.current !== gen) {
        abandonAdditions();
        return;
      }

      setState((latest) => {
        const next = { ...latest, items: [...latest.items, ...additions] };
        stateRef.current = next;
        return next;
      });
      const settings = stateRef.current;
      for (const item of additions) {
        if (item.status === "queued") {
          void compressOne(item, settings, gen);
        }
      }
    },
    [compressOne, disposeAll, urls],
  );

  const setJpegQuality = useCallback(
    (jpegQuality: number) => {
      setState((current) => ({ ...current, jpegQuality }));
      stateRef.current = { ...stateRef.current, jpegQuality };
      reprocess((item) => item.format === "jpeg");
    },
    [reprocess],
  );

  const setWebpQuality = useCallback(
    (webpQuality: number) => {
      setState((current) => ({ ...current, webpQuality }));
      stateRef.current = { ...stateRef.current, webpQuality };
      reprocess((item) => item.format === "webp");
    },
    [reprocess],
  );

  const setMaxWidth = useCallback((maxWidth: string) => {
    setState((current) => ({ ...current, maxWidth }));
    stateRef.current = { ...stateRef.current, maxWidth };
    reprocess((item) => Boolean(item.format));
  }, [reprocess]);

  const setMaxHeight = useCallback((maxHeight: string) => {
    setState((current) => ({ ...current, maxHeight }));
    stateRef.current = { ...stateRef.current, maxHeight };
    reprocess((item) => Boolean(item.format));
  }, [reprocess]);

  const applyDimensions = useCallback(() => {
    reprocess((item) => Boolean(item.format));
  }, [reprocess]);

  const resetToSmart = useCallback(() => {
    const next = {
      jpegQuality: SMART_DEFAULTS.jpegQuality,
      webpQuality: SMART_DEFAULTS.webpQuality,
      maxWidth: "",
      maxHeight: "",
    };
    setState((current) => ({ ...current, ...next }));
    stateRef.current = { ...stateRef.current, ...next };
    reprocess((item) => Boolean(item.format));
  }, [reprocess]);

  const removeItem = useCallback(
    (id: string) => {
      jobs.current.get(id)?.cancel();
      jobs.current.delete(id);
      setState((current) => {
        const item = current.items.find((entry) => entry.id === id);
        if (item) {
          disposeAll(item);
        }
        return { ...current, items: current.items.filter((entry) => entry.id !== id) };
      });
    },
    [disposeAll],
  );

  const retryItem = useCallback(
    (id: string) => {
      const item = stateRef.current.items.find((entry) => entry.id === id);
      if (!item || !canRetryItem(item)) {
        return;
      }
      void compressOne(item, stateRef.current, generation.current);
    },
    [compressOne],
  );

  const reset = useCallback(() => {
    generation.current += 1;
    cancelAllJobs();
    for (const item of stateRef.current.items) {
      disposeAll(item);
    }
    urls.revokeAll();
    worker.terminate();
    void worker.start();
    setState((current) => ({
      ...INITIAL,
      disabledFormats: current.disabledFormats,
      capabilityMessage: current.capabilityMessage,
    }));
  }, [cancelAllJobs, disposeAll, urls, worker]);

  const downloadZip = useCallback(() => {
    const successful = stateRef.current.items.filter(
      (item) => (item.status === "ready" || item.status === "already-optimized") && item.result,
    );
    if (successful.length === 0) {
      return;
    }
    const names = uniqueOutputNames(
      successful.map((item) => item.downloadName ?? outputFilename(item.filename, item.result!.extension)),
    );
    const zip = createZip(
      successful.map((item, index) => ({
        name: names[index] ?? item.filename,
        bytes: item.result!.bytes,
      })),
    );
    const blob = new Blob([toArrayBuffer(zip)], { type: "application/zip" });
    const url = urls.create(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = zipFilename();
    anchor.click();
    self.setTimeout(() => urls.revoke(url), ZIP_DOWNLOAD_REVOKE_MS);
  }, [urls]);

  useEffect(() => {
    void worker.start();
    void probeAllRoutes().then((results) => {
      const failed = results.filter((item) => !item.ok);
      setState((current) => ({
        ...current,
        disabledFormats: disabledFormatsFromProbes(results),
        capabilityMessage:
          failed.length === 3
            ? "Image compression is unavailable in this browser."
            : failed.length > 0
              ? failed.map((item) => item.error?.message ?? item.routeId).join(" ")
              : undefined,
      }));
    });
    return () => {
      generation.current += 1;
      cancelAllJobs();
      urls.revokeAll();
      worker.terminate();
    };
  }, [cancelAllJobs, urls, worker]);

  const presentFormats = state.items
    .map((item) => item.format)
    .filter((format): format is ImageFormat => Boolean(format));
  const showJpegQuality = presentFormats.length === 0 || presentFormats.includes("jpeg");
  const showWebpQuality = presentFormats.length === 0 || presentFormats.includes("webp");
  const successCount = state.items.filter(
    (item) => item.status === "ready" || item.status === "already-optimized",
  ).length;
  const errorCount = state.items.filter((item) => item.status === "error").length;
  const busy = state.items.some((item) => item.status === "queued" || item.status === "processing");
  const allDisabled = state.disabledFormats.length === 3;

  return {
    ...state,
    accept: acceptAttribute(),
    showJpegQuality,
    showWebpQuality,
    successCount,
    errorCount,
    busy,
    allDisabled,
    addFiles,
    setJpegQuality,
    setWebpQuality,
    setMaxWidth,
    setMaxHeight,
    applyDimensions,
    resetToSmart,
    removeItem,
    retryItem,
    canRetryItem,
    reset,
    downloadZip,
  };
}

function disabledFormatsFromProbes(
  results: Array<{ routeId: string; ok: boolean }>,
): ImageFormat[] {
  const disabled: ImageFormat[] = [];
  for (const result of results) {
    if (result.ok) {
      continue;
    }
    if (result.routeId.startsWith("jpeg")) {
      disabled.push("jpeg");
    } else if (result.routeId.startsWith("png")) {
      disabled.push("png");
    } else if (result.routeId.startsWith("webp")) {
      disabled.push("webp");
    }
  }
  return disabled;
}
