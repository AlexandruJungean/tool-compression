# Current state

**Date:** 2026-08-16 (docs consolidated 2026-08-20)
**Stage:** Production is indexable on the compress subdomain
**Next action:** verify the Search Console property and submit `sitemap.xml` in the Google UI; WebKit and photographic ceilings remain open

| Item | Status |
|---|---|
| GitHub repo | private `AlexandruJungean/tool-compression` |
| Local WSL path | `~/projects/tool-compression` |
| `origin` | `git@github.com:AlexandruJungean/tool-compression.git` |
| Netlify site | `crushd-compress` (`c8e363e3-40c3-4158-8e90-887502f7e280`) |
| Production URL | `https://compress.alexjungean.com` |
| Default Netlify URL | `https://crushd-compress.netlify.app` |
| Published deploy | `6a81e72409294f0c102c8fab` (exact local `out/`, no Netlify rebuild) |
| Git-triggered builds | not connected |
| GitHub Actions | not added |
| Supabase / R2 | not provisioned |

No GitHub workflow, commit, or push was performed for the live deploy.
The exact-artifact steps are in `docs/DEPLOYMENT.md`.

## Production evidence

| Check | Result |
|---|---|
| Draft smoke | pass — `https://6a81e72409294f0c102c8fab--crushd-compress.netlify.app` |
| Restore of that deploy ID | published 2026-08-16T16:37:55Z |
| `https://compress.alexjungean.com` smoke | pass |
| `https://crushd-compress.netlify.app` smoke | pass |
| HTTP → HTTPS | 301 to `https://compress.alexjungean.com/` |
| TLS | existing `*.alexjungean.com` certificate, expires 2026-11-14 |
| Security headers | CSP, `nosniff`, `X-Frame-Options: DENY` present on production |
| Indexing | pages are indexable; `robots.txt` allows `/` and points to `sitemap.xml` |
| Sitemap | `https://compress.alexjungean.com/sitemap.xml` (`/`, `/privacy`, `/terms`, `/cookies`, `/legal`, `/accessibility`) |
| Search Console DNS TXT | present on `compress.alexjungean.com` |

Smoke is HTTP-only: no script execution and no file upload.

This deploy includes the critical cancel/timeout, Smart keep-original,
Phase 0 harness gate, and object-URL cleanup fixes. The public route does
not mount `window.__CRUSHD_PHASE0__` unless Playwright sets `__CRUSHD_E2E__`.

## Local unreleased work (not in the published deploy)

Medium findings M1–M10 are implemented locally and are not yet the live
artifact:

- JPEG decode fails closed when EXIF orientation cannot be applied
- Quality and dimension fields apply on blur, not every keystroke
- JPEG truncation walks markers instead of trusting a trailing EOI
- Capability probes run in the worker after `start()`
- PNG text-strip, privacy body/header inspection, ZIP download, and
  CompressorApp component tests
- `public/favicon.ico`, `public/favicon.png`, `public/apple-touch-icon.png`, `public/logo.webp`, and `public/og.png`
- Larger before/after previews
- Complete bilingual legal pack on `/privacy`, `/terms`, `/cookies`, `/legal`, and `/accessibility`

Do not treat these as production evidence until a new exact-artifact deploy.

## Local hardening evidence

- Add images stays above the fold at 360×800 and 1366×768 and is focused on load.
- Keyboard users can open **Advanced settings**, change quality, and reach Download.
- **Reset to Smart** restores JPEG quality `80`.
- SVG, AVIF, APNG, animated WebP, and truncated JPEG show per-file errors and no Retry.
- Pasted image files compress locally; pasted text/URLs still cause no `http(s)` fetch.
- Unknown routes render the local 404 page with the required footer.
- Artifact responses include a same-origin CSP (`worker-src 'self' blob:`,
  `connect-src 'self'`) and do not set `no-store`.
- Muted text token is `#9a9a9a` so body hints meet 4.5:1 on the lifted tool surface.

## Adopted ceilings

| Setting | Value |
|---|---|
| JPEG quality | 0.8 |
| WebP quality | 0.85 |
| PNG | re-encode or keep original |
| Max decoded pixels / longest edge | 4,194,304 / 2048 |
| Max batch pixels | 4,194,304 |
| Concurrency | 2 |
| Timeout | 8,000 ms |
| Per-file bytes, batch bytes, peak memory | unset |

## Last local run (2026-08-20)

| Command | Result |
|---|---|
| `npm run lint` | pass |
| `npm run typecheck` | pass |
| `npm test` | 17 files, 54 tests pass |
| `npm run build` | pass — `out/` includes `_headers` and the five legal routes |
| `npm run test:e2e` | 120 tests pass (Chromium, Firefox, mobile Chromium) |
| `npm run test:a11y` | included in e2e; all published routes pass |
| Local artifact smoke | pass against the same `out/` |

## Unresolved gates

1. Click **Verify** and add `https://compress.alexjungean.com/sitemap.xml` in Search Console
2. WebKit capability, privacy, and offline proofs
3. Photographic per-file byte and peak-memory ceilings
4. Node 24 local vs documented Netlify/CI Node 22 (static artifact; no server runtime)
5. GitHub workflows still not added
