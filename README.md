# Crushd — Compression Tool

A privacy-first image compressor whose free workflow runs entirely in the browser.

**Planned URL:** <https://compress.alexjungean.com>
**Local WSL path:** `~/projects/tool-compression`
**GitHub:** `git@github.com:AlexandruJungean/tool-compression.git`
**Status:** planning/documentation scaffold; application code is not started

> Compress files locally. Keep them private.

## Approved foundation

- Next.js App Router + TypeScript + Tailwind CSS
- Supabase for database/auth when the approved scope requires persistence
- Cloudflare R2 for private object storage when the approved scope requires blobs
- Netlify for previews and production deployment
- Dark visual system aligned with [alexjungean.com](https://alexjungean.com)
- Anonymous primary workflow; accounts/premium features are later phases

## MVP

- Drop or select up to 20 JPEG, PNG, WebP, or AVIF images.
- Compress in-browser without uploading source files.
- Adjust quality and optional width/height while preserving aspect ratio.
- Choose a supported output format and reprocess when settings change.
- Preview before/after, bytes saved, and reduction percentage.
- Download one result or all successful results as a ZIP.
- Strip metadata by default while preserving correct visual orientation.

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
