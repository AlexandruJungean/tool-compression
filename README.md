# File Compression

A privacy-first image compressor. After the page and bundled codecs load, the
free workflow runs entirely in the browser.

**URL:** <https://compress.alexjungean.com>
**GitHub:** `https://github.com/AlexandruJungean/tool-compression.git`

> Compress files locally. Keep them private.

Next.js App Router + TypeScript + Tailwind CSS, exported as a static `out/`
artifact. Netlify hosts those exact bytes; Git-triggered builds stay
disconnected. The anonymous tool has no database, auth, object storage, upload
endpoint, analytics, or telemetry.

The registry is exactly `JPEG → JPEG`, `PNG → PNG`, and `WebP → WebP`. Signatures,
ceilings, cleanup, fixtures, and interaction rules live in the docs below—not
in this README.

## Commands

```bash
npm ci --ignore-scripts
npm run lint
npm run typecheck
npm test
npm run build
npm start
npm run test:e2e
npm run test:a11y
npm run smoke
```

`npm start` serves the built `out/` artifact, not the Next.js dev server.

## Docs

| File | Role |
|---|---|
| [docs/PRODUCT-SPEC.md](docs/PRODUCT-SPEC.md) | Registry, rejection rules, routes, public copy |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Runtime, privacy boundary, headers |
| [docs/UX-AND-INTERACTION.md](docs/UX-AND-INTERACTION.md) | Tool-first path, Smart defaults, states |
| [docs/BRANDING-AND-DESIGN-SYSTEM.md](docs/BRANDING-AND-DESIGN-SYSTEM.md) | Tokens, type, footer |
| [docs/TESTING-AND-QUALITY.md](docs/TESTING-AND-QUALITY.md) | Fixtures and required proofs |
| [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) | Exact-artifact Netlify path |
| [docs/CURRENT-STATE.md](docs/CURRENT-STATE.md) | Live IDs, local unreleased work, open gates |

Every public page must show **Developed by [Alexandru Jungean](https://alexjungean.com)**.
The markup rules are in the branding doc.
