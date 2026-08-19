"use client";

import { useEffect, useRef } from "react";
import { useCompressor, type QueueItem } from "@/features/compressor/useCompressor";
import { bytesSaved, formatBytes, percentToQuality, qualityToPercent, reductionPercent } from "@/lib/results";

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

export function CompressorApp() {
  const addInput = useRef<HTMLInputElement>(null);
  const compressor = useCompressor();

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

  return (
    <main id="main-content" className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 px-4 py-6">
      <header className="space-y-2">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h1 className="font-display text-3xl font-semibold tracking-tight text-text sm:text-4xl">
            File Compression
          </h1>
          <p className="text-sm font-semibold text-brand-light">by Alex Jungean</p>
        </div>
        <p className="max-w-2xl text-sm text-text-secondary">
          Compress files locally. Keep them private. Still JPEG, PNG, and WebP stay in this
          browser.{" "}
          <a href="/privacy" className="text-brand-light underline underline-offset-2">
            How files are handled
          </a>
        </p>
      </header>

      <section className="space-y-4 rounded-md bg-white/[0.03] p-4 ring-1 ring-white/5">
        <label
          data-testid="add-images-zone"
          className="flex min-h-36 cursor-pointer flex-col items-start justify-center gap-2 rounded-md border border-dashed border-brand/40 bg-[rgba(103,139,158,0.06)] px-4 py-8 text-sm text-text-secondary focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-brand"
          onDragOver={(event) => event.preventDefault()}
          onDrop={(event) => {
            event.preventDefault();
            void compressor.addFiles(Array.from(event.dataTransfer.files));
          }}
        >
          <span className="font-display text-xl font-medium text-text">Add images</span>
          <span id="add-images-help">
            Drop, choose, or paste still JPEG, PNG, or WebP files. Valid images start Smart
            compression immediately. Pasted text and URLs are ignored.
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
          <p className="rounded-md bg-product-accent/15 px-2 py-1 text-xs font-medium text-text">
            Smart mode
          </p>
          <p className="text-sm text-text-muted">
            Same format and dimensions. A smaller output has metadata stripped. If the
            candidate is not smaller, the original file is kept as-is.
          </p>
        </div>

        <details className="rounded-md border border-white/10 bg-background-deep/60 px-3 py-2 text-sm">
          <summary className="min-h-11 cursor-pointer font-medium text-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">
            Advanced settings
          </summary>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {compressor.showJpegQuality ? (
              <label className="flex flex-col gap-1 text-text-secondary">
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
                  className="min-h-11 rounded-md border border-white/10 bg-background px-3 py-2 text-text"
                />
              </label>
            ) : null}
            {compressor.showWebpQuality ? (
              <label className="flex flex-col gap-1 text-text-secondary">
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
                  className="min-h-11 rounded-md border border-white/10 bg-background px-3 py-2 text-text"
                />
              </label>
            ) : null}
            <label className="flex flex-col gap-1 text-text-secondary">
              Max width
              <input
                type="number"
                min={1}
                inputMode="numeric"
                value={compressor.maxWidth}
                aria-label="Maximum width"
                onChange={(event) => compressor.setMaxWidth(event.target.value)}
                onBlur={() => compressor.applyDimensions()}
                className="min-h-11 rounded-md border border-white/10 bg-background px-3 py-2 text-text"
              />
            </label>
            <label className="flex flex-col gap-1 text-text-secondary">
              Max height
              <input
                type="number"
                min={1}
                inputMode="numeric"
                value={compressor.maxHeight}
                aria-label="Maximum height"
                onChange={(event) => compressor.setMaxHeight(event.target.value)}
                onBlur={() => compressor.applyDimensions()}
                className="min-h-11 rounded-md border border-white/10 bg-background px-3 py-2 text-text"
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
                className="flex flex-wrap items-center gap-3 rounded-md bg-background-deep px-3 py-2 text-sm"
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
                          className="h-24 w-24 rounded-md object-cover"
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
                          className="h-24 w-24 rounded-md object-cover"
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
            className="min-h-11 rounded-md bg-brand px-4 py-2 text-sm font-semibold text-background-deep transition-colors hover:bg-brand-light disabled:opacity-40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            Download all
          </button>
          <button
            type="button"
            onClick={() => compressor.reset()}
            className="min-h-11 rounded-md border border-white/10 px-4 py-2 text-sm text-text-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
          >
            Reset
          </button>
        </div>
      </section>

      <SupportingCopy />
    </main>
  );
}

function SupportingCopy() {
  return (
    <section className="space-y-4 text-sm text-text-secondary">
      <h2 className="font-display text-xl font-medium text-text">How it works</h2>
      <p>
        File Compression compresses still JPEG, PNG, and WebP images in this browser. Files are not
        uploaded. Each image stays in its original format. Animated images, AVIF, SVG, and
        damaged files are rejected locally.
      </p>
      <details className="rounded-md border border-white/5 px-3 py-2">
        <summary className="min-h-11 cursor-pointer font-medium text-text">
          What does Smart mode do?
        </summary>
        <p className="mt-2">
          Smart mode keeps the format and pixel size, applies orientation, and preserves PNG
          and WebP transparency. A smaller candidate is written without source metadata. If
          the candidate is not smaller, the original file is kept as-is and marked already
          optimized.
        </p>
      </details>
      <details className="rounded-md border border-white/5 px-3 py-2">
        <summary className="min-h-11 cursor-pointer font-medium text-text">
          Do files leave this device?
        </summary>
        <p className="mt-2">
          No. After the page and bundled codecs load, compression works without the network.
          There is no analytics, account, or upload step.
        </p>
      </details>
      <details className="rounded-md border border-white/5 px-3 py-2">
        <summary className="min-h-11 cursor-pointer font-medium text-text">
          Why was a file rejected?
        </summary>
        <p className="mt-2">
          The file may be animated, a format File Compression does not accept, truncated, or larger
          than this browser can process locally. The error next to that file explains the
          reason. Other files in the batch continue.
        </p>
      </details>
    </section>
  );
}
