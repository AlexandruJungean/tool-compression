# Current state

**Date:** 2026-08-16
**Stage:** Phase 0 local harness complete; Phase 1 blocked pending approval
**Next action:** review Phase 0 evidence, then authorize Phase 1 separately

| Item | Status |
|---|---|
| GitHub repo | private `AlexandruJungean/tool-compression` |
| Local WSL path | `~/projects/tool-compression` |
| `origin` | `git@github.com:AlexandruJungean/tool-compression.git` |
| Next.js app | Phase 0 static-export harness (`next@16.3.1`, React 19.2.8) |
| Typed compression registry | implemented: `JPEG → JPEG`, `PNG → PNG`, `WebP → WebP` |
| Browser capability matrix | pass on Chromium 151, Firefox 153, mobile Chromium 151 |
| Resource ceilings | proposed from evidence; not approved for Phase 1 |
| Privacy/offline evidence | pass on the measured browsers |
| Automated tests | lint, typecheck, 23 unit/component, 33 e2e, production build |
| Supabase project/schema | not provisioned |
| Cloudflare R2 | not provisioned |
| Netlify site | not linked |
| Production domain | planned `https://compress.alexjungean.com` |

No GitHub workflow, commit, or push was performed.

## Versions and commands

| Tool | Version |
|---|---|
| Node | 24.19.0 (local WSL; `engines.node` is `>=22`) |
| npm | 11.17.0 |
| Next.js | 16.3.1 |
| React / React DOM | 19.2.8 |
| TypeScript | 6.0.3 |
| Tailwind CSS | 4.3.3 |
| Vitest | 4.1.10 |
| Playwright | 1.62.1 |
| Chromium (Playwright) | 151.0.7922.34 |
| Firefox (Playwright) | 153.0 |

```bash
npm ci --ignore-scripts
npm run lint
npm run typecheck
npm test
npm run build
npm run test:e2e
```

`npm ci --ignore-scripts` installs from the generated `package-lock.json`.
`unrs-resolver` reports an uncovered install script; it was not approved.

Local quality results on 2026-08-16:

| Command | Result |
|---|---|
| `npm run lint` | pass |
| `npm run typecheck` | pass |
| `npm test` | 6 files, 23 tests pass |
| `npm run build` | pass — static export of `/`, `/privacy`, `/terms`, `/robots.txt` |
| `npm run test:e2e` | 33 tests pass (Chromium, Firefox, mobile Chromium) |

E2E serves the exact `out/` artifact on `127.0.0.1:3017` so it does not collide with other local Next.js apps on port 3000.

## Capability matrix

Runtime synthetic probes completed full decode and same-format encode with matching output MIME/signature:

| Project | User agent | JPEG → JPEG | PNG → PNG | WebP → WebP |
|---|---|---|---|---|
| chromium | Chrome/151.0.7922.34 | pass (87 ms) | pass (9 ms) | pass (28 ms) |
| firefox | Firefox/153.0 | pass (6 ms) | pass (23 ms) | pass (41 ms) |
| mobile-chromium | Chrome/151.0.7922.34 Mobile, 393×727 | pass (64 ms) | pass (15 ms) | pass (29 ms) |
| webkit | not measured | — | — | — |

WebKit 26.5 downloaded, but the WSL host is missing GTK/GStreamer and related libraries. `E2E_WEBKIT=1` is available when those deps exist.

## Encoder samples (256×256 canvas sources)

Mean channel error is the average absolute RGBA delta after decode. Canvas sources are already compact, so many candidates are marked already-optimized.

| Browser | Quality | JPEG bytes / MAE / keep original | WebP bytes / MAE / keep original |
|---|---:|---|---|
| Chromium 151 | 0.70 | 1351 / 0.45 / yes | 810 / 0.26 / yes |
| Chromium 151 | 0.80 | 1393 / 0.20 / yes | 814 / 0.22 / yes |
| Chromium 151 | 0.85 | 1411 / 0.21 / yes | 800 / 0.20 / yes |
| Chromium 151 | 0.92 | 1531 / 0.18 / yes | 852 / 0.19 / yes |
| Firefox 153 | 0.70 | 1746 / 0.42 / no | 356 / 0.58 / yes |
| Firefox 153 | 0.80 | 1762 / 0.17 / no | 348 / 0.61 / yes |
| Firefox 153 | 0.85 | 1762 / 0.17 / no | 336 / 0.56 / yes |
| Firefox 153 | 0.92 | 2690 / 0.00 / yes | 358 / 0.56 / yes |

PNG canvas re-encode was byte-identical (Chromium 2377→2377, Firefox 1396→1396, MAE 0).

**Proposed Smart defaults (not approved):** JPEG quality `0.8`, WebP quality `0.85`, PNG re-encode-or-keep. JPEG 0.8 is the first quality where MAE drops below 0.21 without the Firefox 0.92 size jump. WebP 0.85 was the smallest valid output in both browsers.

## Resource measurements

Largest successful synthetic decode/encode: **2048×2048** (4,194,304 pixels). Chromium PNG source 88,730 bytes in 660 ms; Firefox 26,197 bytes in 321 ms. Concurrency 1, 2, and 4 all succeeded. Chromium `performance.memory` stayed at 10.6 MB.

**Proposed ceilings (not approved):**

| Ceiling | Proposed value | Safety note |
|---|---|---|
| `maxDecodedPixels` | 4,194,304 | largest successful size; higher sizes untested |
| `maxLongestEdge` | 2048 | same |
| `maxBatchPixels` | 4,194,304 | one measured image of decoded memory |
| `maxConcurrency` | 2 | 4 worked; 2 is the conservative mobile default |
| `processingTimeoutMs` | 8000 | >10× the slowest 2048² sample |
| `maxFileBytes` | unset | photographic byte exhaustion not observed |
| `maxBatchBytes` | unset | same |
| `maxPeakMemoryBytes` | unset | heap signal was not usable |

## Privacy and offline

- Initial `/` requests were same-origin GET/HEAD only. No analytics, telemetry, or third-party hosts.
- After worker/codec warmup, processing `secret-filename.jpg` emitted zero requests. Fixture markers did not appear in URLs or headers.
- After the route and bundled assets loaded, all three registry paths succeeded with the browser context offline.

## Interaction contract status

The tool-first UX remains documented in `docs/UX-AND-INTERACTION.md`. Phase 0 proposed numeric Smart defaults and ceilings above; they are not shipping values until approved. The Phase 0 page is a measurement harness, not the Phase 1 drop/picker UI.

## Unresolved gates

1. Explicit user approval before any Phase 1 / full-MVP work
2. WebKit capability, privacy, and offline proofs
3. Photographic per-file byte and peak-memory ceilings
4. Node 24 local vs documented Netlify/CI Node 22
5. Approval of the proposed Smart defaults and resource ceilings
6. No workflow, CI, Netlify site, DNS, or production deploy
