# Crushd — Compression Tool

A planned privacy-first image compressor whose free workflow will run entirely
in the browser after its release gates pass.

**Planned URL:** <https://compress.alexjungean.com>
**Local WSL path:** `~/projects/tool-compression`
**GitHub:** `git@github.com:AlexandruJungean/tool-compression.git`
**Status:** live and indexable at <https://compress.alexjungean.com>

> Compress files locally. Keep them private.

## Planned foundation

- Next.js App Router + TypeScript + Tailwind CSS will provide the application scaffold.
- Netlify is the planned preview and production host after all release gates pass.
- Dark visual system aligned with [alexjungean.com](https://alexjungean.com)
- The anonymous tool workflow will require no database, authentication, object storage,
  upload endpoint, analytics, or telemetry.

## Approved MVP contract

- The only compression registry entries will be `JPEG → JPEG`, `PNG → PNG`,
  and `WebP → WebP`; compression will never change a file's format.
- Source and derived bytes, filenames, file-linked dimensions, previews, or
  fingerprints will never leave the browser.
- Tool routes will load no analytics, telemetry, third-party scripts, remote
  codecs, or upload clients. All application assets and codecs will be bundled
  and served from the same origin.
- Quality and optional dimensions will be adjustable while aspect ratio remains
  locked by default.
- Metadata will be stripped by default after orientation is applied to pixels.
  PNG and WebP alpha will be preserved.
- Animated images, AVIF, SVG, malformed/truncated files, and every format outside
  the registry will be rejected locally.
- Successful results will be previewable and downloadable individually or in a
  client-created ZIP.

Exact file signatures, browser gates, cleanup rules, fixtures, and Phase 0
measurement requirements are normative in `docs/PRODUCT-SPEC.md`,
`docs/ARCHITECTURE.md`, and `docs/TESTING-AND-QUALITY.md`.

## Current authorization gate

The compressor is live and indexable on `https://compress.alexjungean.com`
from the exact local `out/` artifact. `robots.txt` points to
`/sitemap.xml`. Submitting that sitemap in Search Console is a Google UI
step. CI or a Git commit still requires a separate explicit authorization.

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
