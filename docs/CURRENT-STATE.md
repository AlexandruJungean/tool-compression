# Current state

**Date:** 2026-08-16
**Stage:** Phase 1 vertical MVP complete locally; Phase 2 not authorized
**Next action:** review the tool-first compressor, then authorize Phase 2 hardening separately

| Item | Status |
|---|---|
| GitHub repo | private `AlexandruJungean/tool-compression` |
| Local WSL path | `~/projects/tool-compression` |
| `origin` | `git@github.com:AlexandruJungean/tool-compression.git` |
| Next.js app | Phase 1 static-export compressor (`next@16.3.1`, React 19.2.8) |
| Typed compression registry | `JPEG → JPEG`, `PNG → PNG`, `WebP → WebP` |
| Browser capability matrix | pass on Chromium 151, Firefox 153, mobile Chromium 151 |
| Resource ceilings | Phase 1 enforces measured pixel/edge/concurrency/timeout values |
| Privacy/offline evidence | pass on the measured browsers, including the Phase 1 UI |
| Automated tests | lint, typecheck, 30 unit/component, 48 e2e, production build |
| Supabase / R2 / Netlify | not provisioned |
| Production domain | planned `https://compress.alexjungean.com` |

No GitHub workflow, commit, or push was performed.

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
```

| Command | Result (2026-08-16) |
|---|---|
| `npm run lint` | pass |
| `npm run typecheck` | pass |
| `npm test` | 9 files, 30 tests pass |
| `npm run build` | pass |
| `npm run test:e2e` | 48 tests pass (Chromium, Firefox, mobile Chromium) |

## Unresolved gates

1. Explicit user approval before Phase 2 hardening or any deploy
2. WebKit capability, privacy, and offline proofs
3. Photographic per-file byte and peak-memory ceilings
4. Node 24 local vs documented Netlify/CI Node 22
5. No workflow, CI, Netlify site, DNS, or production deploy
6. Pages remain `noindex` until a release is authorized
