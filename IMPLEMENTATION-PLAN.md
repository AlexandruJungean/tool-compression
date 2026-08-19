# File Compression — implementation plan

**Repository:** `tool-compression`
**Production domain:** `https://compress.alexjungean.com`
**Status:** Phase 3 production is live on `https://compress.alexjungean.com`
**Last updated:** 2026-08-16

## 1. Product decision

The planned product will be a privacy-first image compressor whose free
workflow runs entirely in the browser.

Public tagline:

> Compress files locally. Keep them private.

The product will be independently implemented. Similar products may establish the
category, but their code, brand, copy, and interface are not implementation sources.

## 2. MVP scope

- Implement exactly three same-format registry entries: `JPEG → JPEG`,
  `PNG → PNG`, and `WebP → WebP`.
- Process source files and create previews, outputs, and ZIPs entirely in the
  browser. No source/derived bytes, filenames, file-linked dimensions, or
  fingerprints may leave the browser.
- Adjust quality and optional width/height while preserving aspect ratio by default.
- Preview before/after, bytes saved, and reduction percentage.
- Download one result or all successful results as a client-created ZIP.
- Apply orientation to pixels and then strip metadata by default. Preserve alpha
  for PNG and WebP.
- Enforce the MIME/signature, animation, capability, cleanup, and measured
  resource-limit contracts in the product, architecture, security, and testing docs.

## 3. Explicit non-goals

- Format conversion of any kind.
- AVIF or SVG support; both remain disabled unless a separate, browser-tested
  release is explicitly approved.
- Animated PNG or WebP; animation must be rejected rather than reduced to one frame.
- PDF/video compression, accounts, billing, API keys, saved presets, server-side
  queues, uploads, remote codecs, analytics, or telemetry on tool routes.
- Claims of support, privacy, or resource capacity not backed by recorded tests.

## 4. Routes

- `/` — compressor, instructions, privacy statement, FAQ, and footer
- `/privacy` — exact client-side processing and no-analytics disclosure
- `/terms` — acceptable use and warranty limitations

## 5. Technical boundaries

- **Application:** Next.js App Router, React, TypeScript, Tailwind CSS.
- **Tool-route boundary:** `/` will be 100% local after same-origin application
  assets/codecs load. It will use no third-party script, analytics, telemetry,
  remote codec, upload, database, storage, or processing endpoint.
- **Database/Auth/Object storage:** Not part of this MVP and not present in its
  environment contract. Any future use requires separate product/security approval
  and must not silently change the local tool route.
- **Hosting:** Will host the Next.js application and bundled same-origin assets/codecs only.
- **Dependencies:** use package managers to install current stable releases; never invent versions.
- **Secrets:** The anonymous MVP requires no application secret. Any future
  secret requires separate scope and must never enter a public bundle or tool route.

## 6. Delivery phases

### Phase 0 — foundation

Phase 0 is complete:

1. Scaffold Next.js with strict TypeScript, Tailwind, ESLint, local tests, and
   the existing non-runnable Netlify planning scaffold.
2. Create the typed format registry with only `JPEG → JPEG`, `PNG → PNG`, and
   `WebP → WebP`, plus input-signature and unsupported-format rejection rules.
3. Add redistributable synthetic fixtures and local capability probes for decode,
   encode, orientation, metadata stripping, alpha, animation rejection, malformed
   and truncated input, and output MIME/signature verification.
4. Measure per-file bytes, decoded pixel area, longest edge, batch totals,
   concurrency, processing timeout, and peak memory across the approved browser
   and device matrix. Record exact evidence and choose conservative ceilings;
   do not invent limits before measurement.
5. Prove with network interception that initial tool loading requests only
   same-origin assets and that processing emits no requests. After the route and
   codec assets load, prove every registry path works with networking disabled.
6. Record versions, measurements, browser results, commands, and unresolved
   failures in `docs/CURRENT-STATE.md`, then stop for user review.

### Phase 1 — vertical MVP

Phase 1 is complete locally.

1. After approval, implement one complete same-format happy path from input to result.
2. Add validation, errors, cancellation/retry where relevant, and loading states.
3. Add unit/integration tests around the trust boundary.
4. Verify privacy claims using browser network inspection.

### Phase 2 — hardening

Phase 2 local hardening is complete. A Netlify preview was not deployed.

1. Complete the approved MVP scope.
2. Run accessibility, responsive, security, and failure-path tests.
3. Deploy a Netlify preview and verify headers/metadata — still a separately
   authorized step. Local artifact headers and `noindex` metadata are verified.
4. Update docs with evidence; do not mark unimplemented features complete.

### Phase 3 — production release

Phase 3 production is live and indexable on `https://compress.alexjungean.com`.
Search Console still needs a Verify + sitemap submit in the Google UI.

1. Provision/attach production services only with explicit user authorization.
2. Configure `https://compress.alexjungean.com`, DNS, approved public
   environment values, and external availability checks that load no script and
   receive no file-linked data.
3. Run the release checklist and a real production smoke test.

## 7. Security/privacy requirements

- Perform processing in a Web Worker where supported by the approved capability matrix.
- Accept only files whose declared MIME/extension, byte signature, full decode,
  still-image state, and measured resource ceilings satisfy the product contract.
- Apply orientation before re-encoding, copy no metadata, and preserve PNG/WebP alpha.
- Revoke object URLs after replacement/removal/download cleanup, batch reset, and
  unmount; terminate workers and release retained buffers on cancellation/reset.
- Bundle assets/codecs same-origin. Tool routes must make no analytics, telemetry,
  remote-codec, upload, logging, or other processing requests.
- Reject unavailable capabilities, oversized resources, malformed/truncated data,
  animation, AVIF, and SVG locally with actionable per-file errors; never fall back
  to a server or another output format.

## 8. Definition of done

- The implemented registry is exactly `JPEG → JPEG`, `PNG → PNG`, and `WebP → WebP`.
- Network interception confirms no source/derived bytes, filenames, file-linked
  dimensions, or fingerprints leave the browser and no third-party request occurs.
- Each registry path succeeds offline after its same-origin assets/codecs are loaded.
- Signatures, MIME values, extensions, orientation, metadata removal, alpha, animation
  rejection, malformed/truncated rejection, capability gates, object URL cleanup,
  and measured ceilings pass synthetic-fixture tests.
- A mixed batch produces correct per-file success/error states.
- Changing quality or dimensions invalidates and regenerates prior results.
- ZIP contents match successful output names and formats.
- Keyboard-only and mobile users can complete the full workflow.

Additional release requirements:

- `npm run lint`, `npm run typecheck`, tests, and production build all pass.
- WCAG 2.2 AA basics: keyboard workflow, visible focus, labels, contrast, and reduced motion.
- Every public page includes the exact footer attribution from `docs/FOOTER-REQUIREMENT.md`.
- No secrets, generated output, user files, or local environment values are committed.

## 9. First-page interaction contract

- `/` begins with the drop/picker surface above the fold; supporting
  instructions, FAQ, and legal copy remain below the tool.
- Adding valid images starts Smart compression immediately. No additional
  “Compress” click is required for the default path.
- Smart mode preserves the format and dimensions, applies orientation,
  strips metadata, preserves PNG/WebP alpha, and keeps the original when a
  candidate output is not smaller.
- Per-format encoder parameters, concurrency, and limits must come from
  Phase 0 measurements. Phase 1 cannot ship a guessed numeric default.
- **Advanced settings** is closed by default and exposes only controls
  relevant to the selected formats: quality and optional dimensions.
  Changing a setting invalidates and regenerates affected outputs.
- Clipboard image files may use the same local validation path. Text/URL
  paste must never trigger remote fetching.

`docs/UX-AND-INTERACTION.md` is normative for layout, states, focus,
mobile behavior, default calibration, and performance.
