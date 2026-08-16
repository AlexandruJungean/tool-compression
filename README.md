# Crushd — Compression Tool

A privacy-first image compressor. The free workflow runs entirely in the
browser after the page and bundled codecs load.

**URL:** <https://compress.alexjungean.com>
**Local WSL path:** `~/projects/tool-compression`
**GitHub:** `git@github.com:AlexandruJungean/tool-compression.git`
**Status:** live and indexable at <https://compress.alexjungean.com>

> Compress files locally. Keep them private.

## Foundation

- Next.js App Router + TypeScript + Tailwind CSS, exported as a static `out/` artifact.
- Netlify hosts the exact local artifact. Git-triggered builds stay disconnected.
- Dark visual system aligned with [alexjungean.com](https://alexjungean.com)
- The anonymous tool workflow has no database, authentication, object storage,
  upload endpoint, analytics, or telemetry.

## Approved MVP contract

- The only compression registry entries are `JPEG → JPEG`, `PNG → PNG`,
  and `WebP → WebP`; compression never changes a file's format.
- Source and derived bytes, filenames, file-linked dimensions, previews, or
  fingerprints never leave the browser.
- Tool routes load no analytics, telemetry, third-party scripts, remote
  codecs, or upload clients. All application assets and codecs are bundled
  and served from the same origin.
- Quality and optional dimensions are adjustable while aspect ratio remains
  locked by default. Values apply when the field is committed, not on every keystroke.
- Metadata is stripped by default after orientation is applied to pixels.
  PNG and WebP alpha is preserved.
- Animated images, AVIF, SVG, malformed/truncated files, and every format outside
  the registry are rejected locally.
- Successful results are previewable and downloadable individually or in a
  client-created ZIP.

Exact file signatures, browser gates, cleanup rules, fixtures, and Phase 0
measurement requirements are normative in `docs/PRODUCT-SPEC.md`,
`docs/ARCHITECTURE.md`, and `docs/TESTING-AND-QUALITY.md`.

## Current authorization gate

The compressor is live and indexable on `https://compress.alexjungean.com`
from the exact local `out/` artifact. `robots.txt` points to
`/sitemap.xml`. Submitting that sitemap in Search Console is a Google UI
step. CI workflows or a Git commit still require a separate explicit authorization.

## Read before implementation

1. [IMPLEMENTATION-PLAN.md](IMPLEMENTATION-PLAN.md)
2. [START-PROMPT.md](START-PROMPT.md)
3. [docs/PRODUCT-SPEC.md](docs/PRODUCT-SPEC.md)
4. [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)
5. [docs/SECURITY-AND-PRIVACY.md](docs/SECURITY-AND-PRIVACY.md)
6. [docs/BRANDING-AND-DESIGN-SYSTEM.md](docs/BRANDING-AND-DESIGN-SYSTEM.md)
7. [docs/FOOTER-REQUIREMENT.md](docs/FOOTER-REQUIREMENT.md)
8. [docs/SEO-AND-CONTENT.md](docs/SEO-AND-CONTENT.md)
9. [docs/TESTING-AND-QUALITY.md](docs/TESTING-AND-QUALITY.md)
10. [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)
11. [docs/CI-CD-IMPLEMENTATION-GUIDE.md](docs/CI-CD-IMPLEMENTATION-GUIDE.md)
12. [docs/ROADMAP.md](docs/ROADMAP.md)
13. [docs/CURRENT-STATE.md](docs/CURRENT-STATE.md)

## Open in Cursor

```bash
cd ~/projects/tool-compression
cursor .
```

Start a dedicated AI conversation by pasting the contents of `START-PROMPT.md`.

## Required footer attribution

Every public page must render:

> Developed by [Alexandru Jungean](https://alexjungean.com)

The exact implementation contract is in `docs/FOOTER-REQUIREMENT.md`.

## First-page efficiency contract

The homepage opens directly on the image drop/picker surface. Adding valid
images starts **Smart compression automatically**; there is no extra start
button on the default path. A collapsed **Advanced settings** disclosure
allows quality and dimensions to be changed, then regenerates affected
results without navigation.

The numeric encoder defaults and resource ceilings are release decisions
produced by Phase 0 browser benchmarks, not guessed values. The complete
normative interaction contract is in
[`docs/UX-AND-INTERACTION.md`](docs/UX-AND-INTERACTION.md).
