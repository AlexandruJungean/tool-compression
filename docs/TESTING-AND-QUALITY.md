# Testing and quality

## Required scripts

```json
{
  "scripts": {
    "lint": "eslint .",
    "typecheck": "tsc --noEmit",
    "test": "vitest run",
    "test:e2e": "playwright test",
    "test:a11y": "playwright test tests/e2e/a11y.spec.ts",
    "build": "next build"
  }
}
```

Install current stable tools through npm; the snippet defines command names, not versions.

## Test pyramid

- Unit: registry invariants, MIME/extension/signature validation, container and
  animation detection, limit checks, calculations, naming, and cleanup state.
- Component: file selection, settings, actionable per-file errors, keyboard flow,
  result state, and footer contract.
- Integration: bundled worker/codec decode/encode, orientation normalization,
  metadata stripping, alpha preservation, ZIP assembly, cancellation, and object URLs.
- E2E: supported paths, mixed failures, offline operation, network interception,
  accessibility, mobile layout, and resource-boundary behavior.

## Synthetic fixture contract

Fixtures must be small, deterministic, redistributable, generated/synthetic, and
stored locally. Never use customer, personal, remotely fetched, or secret-bearing files.

Required fixture families:

- Valid still JPEG (`image/jpeg`, `.jpg`/`.jpeg`, `FF D8 FF`), PNG
  (`image/png`, `.png`, the eight-byte PNG signature), and WebP (`image/webp`,
  `.webp`, `RIFF....WEBP`) inputs and expected same-format outputs.
- EXIF orientations 1–8, including mirrored cases, plus known pixel/color markers
  that prove visual orientation is retained while EXIF/XMP/IPTC/GPS/comments/
  thumbnails are absent from output.
- Transparent and semi-transparent PNG/WebP edges that prove alpha preservation.
- Empty MIME and missing extension positive cases; declared MIME/extension
  conflicts as negative cases.
- Malformed headers/chunks, inconsistent container lengths, and files truncated
  at representative decode stages.
- APNG `acTL`, animated WebP `ANIM`/`ANMF`, AVIF-brand, SVG/XML, and unrelated
  format signatures, all with rejection expectations.
- Output checks for canonical MIME, exact signature, `.jpg`/`.png`/`.webp`
  extension, non-empty content, dimensions, and no silent encoder fallback.
- At-limit and over-limit byte, decoded-pixel, longest-edge, aggregate-batch,
  concurrency, timeout, and memory scenarios after Phase 0 establishes exact values.

Tests must compare visual results with explicit tolerances appropriate to lossy
JPEG/WebP; they must not claim byte-for-byte or lossless equivalence.

## Phase 0 measurement gate

Before Phase 1, measure per-file encoded bytes, decoded pixel area, longest edge,
aggregate batch bytes/pixels, safe concurrency, processing timeout, and peak
memory on the approved browser/device matrix. Record exact browser/OS versions,
fixture IDs, commands, results, failure thresholds, and the safety margin used
for each proposed ceiling. No fixed capacity claim or batch count is valid before approval.

Each registry row also requires a runtime synthetic-fixture probe that proves
full decode and requested-format encode with matching output MIME/signature.
Failure must disable the format without a server or alternate-format fallback.

## Product acceptance cases

- The registry is exactly `JPEG → JPEG`, `PNG → PNG`, and `WebP → WebP`.
- MIME/signature/extension, full decode, still-image, metadata/orientation,
  alpha, malformed/truncated input, capability, and measured resource rules pass.
- A network-level test confirms source/derived bytes, filenames, file-linked
  dimensions, previews, and fingerprints never leave the browser.
- A mixed batch produces correct per-file success/error states.
- Changing quality or dimensions invalidates and regenerates prior results.
- ZIP contents match successful output names and formats.
- Keyboard-only and mobile users can complete the full workflow.

## Network and offline tests

1. Intercept from navigation onward and allow only expected same-origin document,
   script, style, font, worker, and codec GETs. Fail on every third-party request,
   analytics/telemetry call, remote codec, upload, beacon, WebSocket, or unexpected fetch.
2. During file selection through download, require zero requests. Inspect request
   URLs, headers, and bodies for synthetic fixture markers without printing payloads.
3. Load the route and all bundled same-origin codec assets, set the browser
   context offline, then run each registry row, preview, retry, and download/ZIP path.
4. Assert object URLs are revoked and workers/buffers are released after item
   replacement/removal, download cleanup, cancellation, reset, and route unmount.

## Cross-project release checks

- Chromium, Firefox, and WebKit coverage for browser-dependent features.
- Mobile viewport and keyboard-only workflow.
- Automated accessibility scan plus manual focus/order review.
- No unexpected console errors, hydration errors, or failed network calls.
- A clean local production build succeeds. Netlify preview remains a future gate
  and must consume the exact locally tested artifact without rebuilding.
- Security headers and indexing directives match route sensitivity.
- Footer link contract passes.

## First-page efficiency acceptance suite

- At 360×800 and 1366×768, the file input/drop surface is usable without
  scrolling past marketing content.
- Adding one valid file reaches processing/results with zero extra clicks.
- **Advanced settings** is closed initially, keyboard operable, and does not
  block the default workflow.
- Smart mode uses only benchmark-approved per-format settings, keeps
  dimensions/format, and never replaces an input with a larger candidate.
- Changing quality/dimensions invalidates and regenerates only affected
  outputs; **Reset to Smart** restores measured defaults.
- Clipboard image files follow the same signature/decode checks; pasted URLs
  cause no fetch.
- Heavy processing does not block keyboard interaction or progress updates
  beyond the measured responsiveness budget.
