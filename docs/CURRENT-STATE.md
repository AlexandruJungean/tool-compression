# Current state

**Date:** 2026-08-14
**Stage:** documentation scaffold; no application code
**Next action:** run the Phase 0-only `START-PROMPT.md`; do not start the full MVP

| Item | Status |
|---|---|
| GitHub repo | private `AlexandruJungean/tool-compression` |
| Local WSL path | `~/projects/tool-compression` |
| `origin` | `git@github.com:AlexandruJungean/tool-compression.git` |
| Next.js app | not started |
| Typed compression registry | specified in docs; not implemented |
| Browser capability matrix | not measured |
| Resource ceilings | not measured or approved |
| Privacy/offline evidence | not run |
| Automated tests | not started |
| Supabase project/schema | not provisioned |
| Cloudflare R2 | not provisioned |
| Netlify site | not linked |
| Production domain | planned `https://compress.alexjungean.com` |

Documentation completion does not mean the MVP is implemented.

## Approved source of truth

- The future registry will contain exactly `JPEG → JPEG`, `PNG → PNG`, and
  `WebP → WebP`.
- AVIF, SVG, animation, conversion, and every other input/output path are disabled.
- Tool routes will be 100% local and will load only bundled same-origin
  assets/codecs. No analytics, telemetry, third-party script, upload, filename,
  file-linked dimension, fingerprint, source byte, or derived byte may leave
  the browser.
- Orientation will be applied before metadata is stripped; PNG/WebP alpha will
  be preserved.

Only Phase 0 scaffold/registry work is authorized. Phase 1 remains blocked until
synthetic fixtures, browser capability results, measured resource ceilings,
object-URL lifecycle tests, network interception, offline processing, and a clean
local build are recorded and separately approved. No workflow, CI, deploy,
remote resource, commit, or push is authorized by the current prompt.

## Interaction contract status

The tool-first UX and progressive-disclosure rules are documented in
`docs/UX-AND-INTERACTION.md`. Numeric Smart-mode parameters and public
resource limits remain intentionally unset until Phase 0 browser measurements
are recorded. No Phase 1 interface currently exists.
