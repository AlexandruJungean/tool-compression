# Testing and quality

```bash
npm run lint
npm run typecheck
npm test
npm run test:e2e
npm run test:a11y
npm run build
```

`npm run build` writes `out/` and copies Netlify headers onto the artifact.

## Pyramid

- Unit: registry, MIME/signature/extension, animation, limits, naming, cleanup.
- Component: file selection, settings, per-file errors, keyboard flow, results,
  footer contract.
- E2E: supported paths, mixed failures, offline, network interception,
  accessibility, mobile layout, resource boundaries.

## Fixtures

Small, deterministic, synthetic, stored in-repo. Never use customer, personal,
remote, or secret-bearing files.

Required families:

- Valid still JPEG / PNG / WebP inputs and same-format outputs (signatures in
  `docs/PRODUCT-SPEC.md`).
- EXIF orientations 1–8, including mirrored cases, with pixel markers that
  prove orientation is applied and EXIF/XMP/IPTC/GPS/comments/thumbnails are
  absent from output.
- Transparent and semi-transparent PNG/WebP edges.
- Empty MIME / missing extension (pass) and declared conflicts (fail).
- Malformed headers, inconsistent lengths, and truncated files.
- APNG `acTL`, animated WebP `ANIM`/`ANMF`, AVIF-brand, SVG/XML, and unrelated
  signatures — all rejected.
- Output checks: canonical MIME, signature, `.jpg` / `.png` / `.webp`,
  non-empty body, no silent encoder fallback.
- At-limit and over-limit byte, pixel, edge, batch, concurrency, timeout, and
  memory cases using the ceilings in `docs/CURRENT-STATE.md`.

Compare lossy JPEG/WebP with explicit tolerances. Do not require byte-identical
or lossless output.

## Network and cleanup

1. From navigation, allow only expected same-origin document, script, style,
   font, worker, and static GETs. Fail on third-party, analytics, remote codec,
   upload, beacon, WebSocket, or unexpected fetch.
2. From file select through download, require zero requests. Inspect URLs,
   headers, and bodies for fixture markers without printing payloads.
3. After same-origin assets load, go offline and run each registry row,
   preview, retry, and download/ZIP path.
4. After remove, reset, cancel, download cleanup, or unmount, no live object
   URL or worker remains.

## Interaction suite

- At 360×800 and 1366×768 the drop/picker is usable without scrolling past
  marketing content.
- One valid file reaches processing with zero extra clicks.
- **Advanced settings** starts closed and is keyboard operable.
- Smart mode keeps format/dimensions and never replaces an input with a larger
  candidate. **Reset to Smart** restores measured defaults.
- Clipboard image files use the same checks; pasted URLs cause no fetch.
- Keyboard and 360×800 paths complete the full workflow.

## Release checks

Chromium and Firefox are required. WebKit remains an open gate in
`docs/CURRENT-STATE.md`. Also: mobile viewport, keyboard-only, axe plus a
manual focus pass, no unexpected console/hydration errors, a clean local
`out/` build, security headers on the artifact, and the footer contract.

Netlify must upload that local artifact. A host rebuild is a failed release.
