"use client";

import { useEffect, useRef, useState } from "react";
import { useCompressor, type QueueItem } from "@/features/compressor/useCompressor";
import { bytesSaved, formatBytes, percentToQuality, qualityToPercent, reductionPercent } from "@/lib/results";

const fieldClass =
  "min-h-11 w-full rounded-lg border border-white/[0.06] bg-background-deep px-3 py-2 text-sm text-text";

function statusLabel(item: QueueItem): string {
  if (item.status === "queued") {
    return "Queued";
  }
  if (item.status === "processing") {
    return "Compressing locally…";
  }
  if (item.status === "already-optimized") {
    return item.result
      ? `Already optimized · ${item.result.width}×${item.result.height}`
      : "Already optimized";
  }
  if (item.status === "cancelled") {
    return "Cancelled";
  }
  if (item.status === "error") {
    return item.error?.message ?? "This file could not be compressed.";
  }
  if (item.result) {
    const saved = bytesSaved(item.result.inputByteLength, item.result.bytes.byteLength);
    const percent = reductionPercent(item.result.inputByteLength, item.result.bytes.byteLength);
    return `${formatBytes(item.result.inputByteLength)} → ${formatBytes(item.result.bytes.byteLength)} (${percent}% · ${formatBytes(saved)} saved) · ${item.result.width}×${item.result.height}`;
  }
  return "Ready";
}

function carriesFiles(event: DragEvent): boolean {
  const transfer = event.dataTransfer;
  if (!transfer) {
    return false;
  }
  const types = Array.from(transfer.types ?? []);
  return types.includes("Files") || (transfer.files?.length ?? 0) > 0;
}

function AddImagesIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M24 8v22" />
      <path d="M16 16l8-8 8 8" />
      <path d="M10 32v4a4 4 0 0 0 4 4h20a4 4 0 0 0 4-4v-4" />
    </svg>
  );
}

export function CompressorApp() {
  const addInput = useRef<HTMLInputElement>(null);
  const compressor = useCompressor();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [pageDrag, setPageDrag] = useState(false);
  const dragDepth = useRef(0);

  useEffect(() => {
    addInput.current?.focus();
  }, []);

  const addFiles = compressor.addFiles;

  useEffect(() => {
    function onPaste(event: ClipboardEvent) {
      const files = event.clipboardData ? Array.from(event.clipboardData.files) : [];
      if (files.length === 0) {
        return;
      }
      event.preventDefault();
      void addFiles(files);
    }
    window.addEventListener("paste", onPaste);
    return () => window.removeEventListener("paste", onPaste);
  }, [addFiles]);

  useEffect(() => {
    function onDragEnter(event: DragEvent) {
      if (!carriesFiles(event)) {
        return;
      }
      event.preventDefault();
      dragDepth.current += 1;
      setPageDrag(true);
    }

    function onDragOver(event: DragEvent) {
      if (!carriesFiles(event)) {
        return;
      }
      event.preventDefault();
      if (event.dataTransfer) {
        event.dataTransfer.dropEffect = "copy";
      }
    }

    function onDragLeave(event: DragEvent) {
      if (!carriesFiles(event)) {
        return;
      }
      dragDepth.current = Math.max(0, dragDepth.current - 1);
      if (dragDepth.current === 0) {
        setPageDrag(false);
      }
    }

    function onDrop(event: DragEvent) {
      if (!carriesFiles(event)) {
        return;
      }
      event.preventDefault();
      dragDepth.current = 0;
      setPageDrag(false);
      const files = event.dataTransfer ? Array.from(event.dataTransfer.files) : [];
      if (files.length > 0) {
        void addFiles(files);
      }
    }

    window.addEventListener("dragenter", onDragEnter);
    window.addEventListener("dragover", onDragOver);
    window.addEventListener("dragleave", onDragLeave);
    window.addEventListener("drop", onDrop);
    return () => {
      window.removeEventListener("dragenter", onDragEnter);
      window.removeEventListener("dragover", onDragOver);
      window.removeEventListener("dragleave", onDragLeave);
      window.removeEventListener("drop", onDrop);
    };
  }, [addFiles]);

  const compactPreview = settingsOpen && compressor.items.length > 0;

  return (
    <>
      {pageDrag ? (
        <div
          data-testid="page-drop-overlay"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-3 bg-background-deep/80 px-6 text-center"
          role="status"
        >
          <AddImagesIcon className="h-16 w-16 text-text" />
          <p className="font-display text-2xl font-medium leading-none text-text sm:text-3xl">
            Drop files here
          </p>
        </div>
      ) : null}

    <div
      data-worker-ready={compressor.workerReady ? "true" : "false"}
      className="grid grid-cols-1 gap-6 md:grid-cols-2 md:items-start"
    >
      <section className="order-1 min-w-0 space-y-4 md:col-start-1 md:row-start-1">
        <label
          data-testid="add-images-zone"
          className={`flex min-h-36 cursor-pointer flex-col items-start justify-center gap-2 rounded-lg border border-dashed px-4 py-8 text-sm text-text-secondary focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-brand ${
            pageDrag
              ? "border-brand bg-brand/10"
              : "border-brand/40 bg-[rgba(103,139,158,0.06)]"
          }`}
        >
          <span className="font-display text-xl font-medium text-text">Add images</span>
          <span id="add-images-help">
            Drop anywhere on this page, or choose or paste still JPEG, PNG, or WebP files. Valid
            images start Smart compression immediately. Pasted text and URLs are ignored.
          </span>
          <input
            ref={addInput}
            id="add-images"
            className="sr-only"
            type="file"
            multiple
            accept={compressor.accept}
            disabled={compressor.allDisabled}
            aria-label="Add images"
            aria-describedby="add-images-help"
            onChange={(event) => {
              void compressor.addFiles(Array.from(event.target.files ?? []));
              event.target.value = "";
            }}
          />
        </label>

        <div className="flex flex-wrap items-center gap-3">
          <p className="rounded-lg bg-white/[0.03] px-2 py-1 text-xs font-medium text-text">
            Smart mode
          </p>
          <p className="text-sm text-text-muted">
            Same format and dimensions. A smaller output has metadata stripped. If the
            candidate is not smaller, the original file is kept as-is.
          </p>
        </div>
      </section>

      <section className="order-3 min-w-0 space-y-4 md:order-none md:col-start-1 md:row-start-2">
        <details
          className="rounded-lg bg-white/[0.03] px-3 py-2 text-sm"
          open={settingsOpen}
          onToggle={(event) => setSettingsOpen(event.currentTarget.open)}
        >
          <summary className="min-h-11 cursor-pointer font-medium text-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">
            Advanced settings
          </summary>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {compressor.showJpegQuality ? (
              <label className="flex flex-col gap-1 text-sm font-semibold text-text">
                JPEG quality
                <input
                  type="number"
                  min={10}
                  max={100}
                  step={5}
                  value={qualityToPercent(compressor.jpegQuality)}
                  aria-label="JPEG quality"
                  onChange={(event) => compressor.setJpegQuality(percentToQuality(Number(event.target.value)))}
                  onBlur={() => compressor.applyQuality()}
                  className={fieldClass}
                />
              </label>
            ) : null}
            {compressor.showWebpQuality ? (
              <label className="flex flex-col gap-1 text-sm font-semibold text-text">
                WebP quality
                <input
                  type="number"
                  min={10}
                  max={100}
                  step={5}
                  value={qualityToPercent(compressor.webpQuality)}
                  aria-label="WebP quality"
                  onChange={(event) => compressor.setWebpQuality(percentToQuality(Number(event.target.value)))}
                  onBlur={() => compressor.applyQuality()}
                  className={fieldClass}
                />
              </label>
            ) : null}
            <label className="flex flex-col gap-1 text-sm font-semibold text-text">
              Max width
              <input
                type="number"
                min={1}
                inputMode="numeric"
                value={compressor.maxWidth}
                aria-label="Maximum width"
                onChange={(event) => compressor.setMaxWidth(event.target.value)}
                onBlur={() => compressor.applyDimensions()}
                className={fieldClass}
              />
            </label>
            <label className="flex flex-col gap-1 text-sm font-semibold text-text">
              Max height
              <input
                type="number"
                min={1}
                inputMode="numeric"
                value={compressor.maxHeight}
                aria-label="Maximum height"
                onChange={(event) => compressor.setMaxHeight(event.target.value)}
                onBlur={() => compressor.applyDimensions()}
                className={fieldClass}
              />
            </label>
          </div>
          <p className="mt-2 text-xs text-text-muted">
            Width and height stay proportional. Empty fields keep the original size.
          </p>
          <button
            type="button"
            onClick={() => compressor.resetToSmart()}
            className="mt-3 min-h-11 text-sm text-brand-light underline-offset-2 hover:underline"
          >
            Reset to Smart
          </button>
        </details>

        {compressor.capabilityMessage ? (
          <p className="text-sm text-error" role="alert">
            {compressor.capabilityMessage}
          </p>
        ) : null}
      </section>

      <div
        className={`order-2 min-w-0 space-y-4 md:order-none md:col-start-2 md:row-start-1 md:row-span-2 md:sticky md:top-3 md:self-start ${
          compactPreview ? "sticky top-0 z-10 bg-background/95 py-2 md:bg-transparent md:py-0" : ""
        }`}
      >
        <p className="text-sm text-text-secondary" aria-live="polite" aria-busy={compressor.busy}>
          {compressor.items.length === 0
            ? "No images yet."
            : `${compressor.successCount} ready, ${compressor.errorCount} with errors${compressor.busy ? ", compressing…" : ""}`}
        </p>

        {compressor.items.length > 0 ? (
          <ul className="space-y-2" aria-label="Compression results">
            {compressor.items.map((item) => (
              <li
                key={item.id}
                className="flex flex-wrap items-center gap-3 rounded-lg border border-white/[0.06] px-3 py-2 text-sm"
              >
                {item.sourcePreviewUrl || item.previewUrl ? (
                  <div className="flex gap-2">
                    {item.sourcePreviewUrl ? (
                      <figure className="space-y-1">
                        {/* Blob previews are local object URLs, not remote images. */}
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.sourcePreviewUrl}
                          alt={`Original ${item.filename}`}
                          className={`rounded-lg object-cover ${
                            compactPreview ? "h-16 w-16 md:h-24 md:w-24" : "h-24 w-24"
                          }`}
                        />
                        <figcaption className="text-[11px] text-text-muted">Before</figcaption>
                      </figure>
                    ) : null}
                    {item.previewUrl ? (
                      <figure className="space-y-1">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={item.previewUrl}
                          alt={`Compressed ${item.downloadName ?? item.filename}`}
                          className={`rounded-lg object-cover ${
                            compactPreview ? "h-16 w-16 md:h-24 md:w-24" : "h-24 w-24"
                          }`}
                        />
                        <figcaption className="text-[11px] text-text-muted">After</figcaption>
                      </figure>
                    ) : null}
                  </div>
                ) : null}
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-text">{item.downloadName ?? item.filename}</p>
                  <p
                    className={item.status === "error" ? "text-error" : "text-text-muted"}
                    role={item.status === "error" ? "alert" : undefined}
                  >
                    {statusLabel(item)}
                  </p>
                </div>
                {item.downloadUrl && item.downloadName ? (
                  <a
                    href={item.downloadUrl}
                    download={item.downloadName}
                    className="inline-flex min-h-11 min-w-11 items-center text-brand-light underline-offset-2 hover:underline"
                  >
                    Download
                  </a>
                ) : null}
                {compressor.canRetryItem(item) ? (
                  <button
                    type="button"
                    onClick={() => compressor.retryItem(item.id)}
                    className="min-h-11 text-text-secondary"
                  >
                    Retry
                  </button>
                ) : null}
                <button
                  type="button"
                  onClick={() => compressor.removeItem(item.id)}
                  className="min-h-11 text-text-muted"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        ) : null}

        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => compressor.downloadZip()}
            disabled={compressor.successCount === 0}
            className="min-h-11 rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-background-deep transition-colors hover:bg-brand-light disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-brand focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            Download all
          </button>
          {compressor.items.length > 0 ? (
            <button
              type="button"
              onClick={() => compressor.reset()}
              className="min-h-11 rounded-lg border border-white/[0.12] px-4 py-2 text-sm text-text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              Reset
            </button>
          ) : null}
        </div>
      </div>
    </div>
    </>
  );
}
