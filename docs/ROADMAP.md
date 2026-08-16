# Roadmap

## Now — production live, waiting for review

- [x] Phase 0 scaffold, registry, fixtures, measurements, and privacy proofs
- [x] Approve Phase 0 Smart defaults and measured ceilings for Phase 1
- [x] Compress batches locally with independently recoverable errors
- [x] Adjust quality and optional dimensions while preserving aspect ratio
- [x] Preserve visual orientation, strip metadata, and preserve PNG/WebP alpha
- [x] Preview results and download individual files or a client-created ZIP
- [x] Enforce measured ceilings, runtime capability gates, and cleanup
- [x] Prove above-fold access, zero-extra-click processing, and mixed-batch errors
- [x] Accessibility scan, keyboard/mobile review, security headers, and failure-path polish
- [x] Netlify exact-artifact preview and production on `compress.alexjungean.com`

## Next — Search Console UI and remaining gates

- [x] Pages are indexable; `sitemap.xml` and `robots.txt` are live
- [ ] Verify the URL-prefix property and submit the sitemap in Search Console

## Phase 1 — done locally

- [x] Compress batches locally with independently recoverable errors.
- [x] Adjust quality and optional dimensions while preserving aspect ratio by default.
- [x] Preserve visual orientation, strip metadata by default, and preserve PNG/WebP alpha.
- [x] Preview results and download individual files or a client-created ZIP.
- [x] Enforce measured ceilings, runtime capability gates, and complete cleanup.

## Release — production live, remaining gates

- [x] Netlify preview validated
- [x] Required local automated checks pass
- [x] Security headers and HTTP-only production smoke verified
- [x] Production services provisioned with approval (Netlify site only)
- [x] `compress.alexjungean.com` DNS and TLS verified
- [x] Sitemap and robots published on the production host
- [ ] Search Console property verified and sitemap submitted in the Google UI

## Outside the approved roadmap

AVIF, SVG, animation, format conversion, PDF/video compression, accounts,
billing, API keys, saved presets, server-side queues, remote codecs, uploads,
analytics, and telemetry are prohibitions—not future checklist items. They
remain unavailable unless a separate product/security proposal, browser evidence,
and explicit approval establish a new release scope.

## Interaction-efficiency gates

- [x] Document the tool-first, automatic Smart-mode interaction contract.
- [x] Benchmark per-format Smart defaults, concurrency, and resource ceilings.
- [x] Adopt those numeric defaults for Phase 1.
- [x] Prove above-fold access, zero-extra-click processing, and mixed-batch recovery.
- [x] Keyboard and 360×800 acceptance review for the primary workflow.
