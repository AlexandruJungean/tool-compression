# Roadmap

## Now — Phase 0 complete, waiting for review

- [x] Private GitHub repository `AlexandruJungean/tool-compression`
- [x] WSL folder `~/projects/tool-compression`
- [x] SSH `origin`
- [x] Product, architecture, security, branding, SEO, testing, and deployment plans
- [x] Dedicated `START-PROMPT.md`
- [x] Phase 0 Next.js application scaffold and typed registry
- [x] Synthetic fixtures for signatures, MIME/extensions, malformed/truncated
      inputs, orientation/metadata, alpha, animation, AVIF/SVG rejection, and
      object URL cleanup
- [x] Decode/encode capability results on Chromium 151, Firefox 153, and
      mobile Chromium 151
- [x] Proposed per-file pixel/edge, concurrency, and timeout ceilings from
      evidence
- [x] Same-origin-only loading, zero processing requests, and offline
      processing after bundled assets/codecs load
- [x] Local lint, typecheck, unit tests, e2e, and a clean production build

## Next — Phase 0 review

- [ ] Approve or correct the proposed Smart defaults (JPEG 0.8, WebP 0.85,
      PNG re-encode-or-keep) and resource ceilings
- [ ] Decide whether WebKit and photographic byte/memory ceilings must pass
      before Phase 1
- [ ] Explicitly authorize Phase 1

## Phase 1 — blocked pending approval

- [ ] Compress batches locally with independently recoverable errors.
- [ ] Adjust quality and optional dimensions while preserving aspect ratio by default.
- [ ] Preserve visual orientation, strip metadata by default, and preserve PNG/WebP alpha.
- [ ] Preview results and download individual files or a client-created ZIP.
- [ ] Enforce measured ceilings, runtime capability gates, and complete cleanup.

Phase 1 is not authorized until every Phase 0 gate passes and the user approves it.

## Release — future, gated

- [ ] Netlify preview validated
- [ ] Required automated checks pass
- [ ] Security/privacy claims verified
- [ ] Production services provisioned with approval
- [ ] `compress.alexjungean.com` DNS and TLS verified
- [ ] Search Console/sitemap configured for indexable routes

## Outside the approved roadmap

AVIF, SVG, animation, format conversion, PDF/video compression, accounts,
billing, API keys, saved presets, server-side queues, remote codecs, uploads,
analytics, and telemetry are prohibitions—not future checklist items. They
remain unavailable unless a separate product/security proposal, browser evidence,
and explicit approval establish a new release scope.

## Interaction-efficiency gates

- [x] Document the tool-first, automatic Smart-mode interaction contract.
- [x] Benchmark per-format Smart defaults, concurrency, and resource ceilings.
- [ ] Approve those numeric defaults.
- [ ] Prove above-fold access, zero-extra-click processing, keyboard flow,
  mobile flow, and non-blocking worker behavior before Phase 1 release.
