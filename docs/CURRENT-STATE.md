# Current state

**Date:** 2026-08-16
**Stage:** Phase 2 local hardening complete; Netlify preview not authorized
**Next action:** review the local hardening evidence, then authorize a Netlify preview separately if wanted

| Item | Status |
|---|---|
| GitHub repo | private `AlexandruJungean/tool-compression` |
| Local WSL path | `~/projects/tool-compression` |
| `origin` | `git@github.com:AlexandruJungean/tool-compression.git` |
| Next.js app | Phase 2 static-export compressor (`next@16.3.1`, React 19.2.8) |
| Typed compression registry | `JPEG → JPEG`, `PNG → PNG`, `WebP → WebP` |
| Browser capability matrix | pass on Chromium 151, Firefox 153, mobile Chromium 151 |
| Resource ceilings | Phase 1 enforces measured pixel/edge/concurrency/timeout values |
| Privacy/offline evidence | pass on the measured browsers, including the Phase 1 UI |
| Accessibility | axe WCAG 2 A/AA/2.2 AA pass on `/`, `/privacy`, `/terms`, and a mixed batch |
| Security headers | present on the local static artifact (CSP, nosniff, DENY, Permissions-Policy) |
| Automated tests | lint, typecheck, 36 unit/component, 84 e2e, 12 a11y, production build |
| Supabase / R2 / Netlify | not provisioned |
| Production domain | planned `https://compress.alexjungean.com` |

No GitHub workflow, commit, or push was performed. `netlify.toml` remains a
comment-only planning scaffold.

## Phase 2 local evidence

- Add images stays above the fold at 360×800 and 1366×768 and is focused on load.
- Keyboard users can open **Advanced settings**, change quality, and reach Download.
- **Reset to Smart** restores JPEG quality `80`.
- SVG, AVIF, APNG, animated WebP, and truncated JPEG show per-file errors and no Retry.
- Pasted image files compress locally; pasted text/URLs still cause no `http(s)` fetch.
- Unknown routes render the local 404 page with the required footer.
- Artifact responses include a same-origin CSP (`worker-src 'self' blob:`,
  `connect-src 'self'`) and do not set `no-store`.
- Pages remain `noindex`; `robots.txt` disallows `/`.
- Muted text token is `#9a9a9a` so body hints meet 4.5:1 on the lifted tool surface.

## Phase 1 behavior

`/` is the compressor. Adding still JPEG, PNG, or WebP files starts Smart
compression immediately. Smart mode keeps format and dimensions, applies
orientation, strips metadata, preserves PNG/WebP alpha, and keeps the original
when the candidate is not smaller. Advanced settings stay closed and regenerate
affected files when quality or max width/height change. Successful files can be
downloaded individually or as a client-created ZIP.

## Adopted Phase 0 defaults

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

## Commands

```bash
npm ci --ignore-scripts
npm run lint
npm run typecheck
npm test
npm run build
npm run test:e2e
npm run test:a11y
```

| Command | Result (2026-08-16) |
|---|---|
| `npm run lint` | pass |
| `npm run typecheck` | pass |
| `npm test` | 12 files, 36 tests pass |
| `npm run build` | pass |
| `npm run test:e2e` | 84 tests pass (Chromium, Firefox, mobile Chromium) |
| `npm run test:a11y` | 12 tests pass (same browsers) |

## Unresolved gates

1. Netlify preview, site, DNS, and production deploy remain separately authorized
2. WebKit capability, privacy, and offline proofs
3. Photographic per-file byte and peak-memory ceilings
4. Node 24 local vs documented Netlify/CI Node 22
5. No workflow or CI
6. Pages remain `noindex` until a release is authorized
