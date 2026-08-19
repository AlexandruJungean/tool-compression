# Product specification

## Product

**Name:** File Compression
**Category:** Compression Tool
**Domain:** `https://compress.alexjungean.com`

The released product will be a privacy-first image compressor whose free
workflow runs entirely in the browser.

## User promise

> Compress files locally. Keep them private.

Copy must describe only behavior that is implemented and tested. Never invent
traffic, user counts, testimonials, security certifications, file limits, or guarantees.

## Primary users

- A visitor who needs the core task immediately without creating an account.
- A small business owner or developer who values a clean, understandable workflow.
- A mobile visitor who must complete the task without a desktop-only control.

## Required MVP behavior

1. Accept batches only within the measured and approved Phase 0 ceilings.
2. Compress in-browser using exactly `JPEG → JPEG`, `PNG → PNG`, and
   `WebP → WebP`; there is no output-format selector.
3. Adjust quality and optional width/height while preserving aspect ratio by default.
4. Preview before/after, bytes saved, and reduction percentage.
5. Download one result or all successful results as a client-created ZIP.
6. Apply source orientation to pixels, then strip metadata by default.
7. Preserve alpha for PNG and WebP. Reject animated input rather than selecting
   or flattening a frame.

## Normative format registry

- **JPEG:** canonical MIME `image/jpeg`; accepted case-insensitive extensions
  `.jpg` and `.jpeg`; bytes must begin `FF D8 FF`; output must be JPEG with
  MIME `image/jpeg` and extension `.jpg`.
- **PNG:** canonical MIME `image/png`; accepted extension `.png`; bytes must
  begin `89 50 4E 47 0D 0A 1A 0A`; output must be PNG with MIME `image/png`
  and extension `.png`.
- **WebP:** canonical MIME `image/webp`; accepted extension `.webp`; bytes must
  have `RIFF` at offsets 0–3 and `WEBP` at offsets 8–11, with a structurally
  valid container length; output must be WebP with MIME `image/webp` and
  extension `.webp`.

The byte signature and successful full decode are authoritative. A declared
`File.type`, when present, must equal the canonical MIME. A filename extension,
when present, must be one of the matching accepted extensions. Any declared
conflict is rejected locally; a missing MIME or extension may be accepted only
when signature, full decode, still-image status, and resource gates all pass.
Output Blob MIME, signature, and extension must be verified before preview or
download. A browser encoder fallback to another format is an error.

## Input, pixels, and metadata

- A container that fails structural validation or full decode, including a
  malformed or truncated file, is rejected per file. Partial decode, repair,
  first-frame fallback, and remote fallback are forbidden; other batch items may continue.
- APNG (`acTL`) and animated WebP (`ANIM`/`ANMF`) are rejected. JPEG is treated
  as still-only.
- AVIF (`image/avif`, `.avif`, or ISO-BMFF AVIF/AVIS brands), SVG
  (`image/svg+xml`, `.svg`, or SVG/XML content), and every unregistered format
  are rejected without decoding or DOM injection.
- AVIF and SVG remain disabled unless a separate product/security review,
  target-browser test matrix, and explicitly approved release replace this contract.
- EXIF orientation, including mirrored orientations, is applied to decoded
  pixels before resize/encode. Output dimensions describe the visually oriented image.
- No EXIF, XMP, IPTC, GPS, comments, thumbnails, or other source metadata is
  copied to output. Orientation is normalized into pixels, not retained as metadata.
- PNG/WebP transparency and edge alpha are preserved. JPEG has no alpha.

## Out of scope

- Format conversion, animation, AVIF, SVG, and all non-registry formats.
- PDF/video compression, accounts, billing, API keys, saved presets, and
  server-side queues.
- Analytics, telemetry, remote codecs, third-party scripts, uploads, or any
  request containing source/derived bytes, filenames, file-linked dimensions,
  previews, or fingerprints.
- Claims of support, privacy, performance, or capacity not verified in target browsers.

## UX principles

- The homepage is the tool; do not bury it below a generic marketing hero.
- One dominant action per state.
- Explain privacy at the point where users select sensitive data/files.
- Preserve unaffected batch items through recoverable errors; release source and
  derived references on removal, reset, cancellation, and unmount.
- Show exact, actionable errors instead of generic “Something went wrong.”
- Do not require login for the MVP primary workflow.

## Required routes

- `/` — compressor, instructions, privacy statement, FAQ, and footer
- `/privacy` — exact client-side processing and no-analytics disclosure
- `/terms` — acceptable use and warranty limitations

## Completion criteria

- The registry and all UI/test choices contain exactly the three approved same-format rows.
- Initial tool-route requests are same-origin static requests only. During
  processing, no network request occurs and no source/derived byte, filename,
  file-linked dimension, preview, or fingerprint leaves the browser.
- After the route and bundled codecs load, all three registry paths pass with
  network access disabled.
- Runtime probes verify full decode and requested-format encode before a format
  is enabled; failure disables it with a local, actionable message.
- Exact resource ceilings for per-file bytes, decoded pixels, longest edge,
  batch totals, concurrency, timeout, and peak memory are measured in Phase 0,
  documented, enforced, and tested at both sides of each boundary.
- Object URLs are revoked after replacement/removal/download cleanup, reset,
  and unmount without breaking active previews/downloads; workers and retained
  buffers are released on reset/cancellation.
- A mixed batch produces correct per-file success/error states.
- Changing quality or dimensions invalidates and regenerates prior results.
- ZIP contents match successful output names and formats.
- Keyboard-only and mobile users can complete the full workflow.

## First-page efficiency contract

The default path is: **drop/pick images → automatic Smart processing →
inspect/download results**. The tool is the first substantial element on
`/`; no marketing CTA or configuration gate precedes it.

Smart mode is a policy, not an unverified fixed quality number:

1. keep the input format and original pixel dimensions;
2. normalize orientation and strip metadata;
3. preserve PNG/WebP alpha;
4. use the per-format parameters selected by the Phase 0 benchmark;
5. emit the candidate only when it is valid and smaller, otherwise mark the
   original as already optimized.

Quality and resize controls live in a collapsed **Advanced settings**
disclosure. **Reset to Smart** restores the measured defaults. Detailed
states and acceptance criteria are in `docs/UX-AND-INTERACTION.md`.
