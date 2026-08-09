# Crushd — implementation plan

**Repository:** `tool-compression`
**Production domain:** `https://compress.alexjungean.com`
**Status:** approved plan; implementation not started
**Last updated:** 2026-08-09

## 1. Product decision

A privacy-first image compressor whose free workflow runs entirely in the browser.

Public tagline:

> Compress files locally. Keep them private.

The product is independently implemented. Similar products may establish the
category, but their code, brand, copy, and interface are not implementation sources.

## 2. MVP scope

- Drop or select up to 20 JPEG, PNG, WebP, or AVIF images.
- Compress in-browser without uploading source files.
- Adjust quality and optional width/height while preserving aspect ratio.
- Choose a supported output format and reprocess when settings change.
- Preview before/after, bytes saved, and reduction percentage.
- Download one result or all successful results as a ZIP.
- Strip metadata by default while preserving correct visual orientation.

## 3. Explicit non-goals

- PDF and video compression in the first release.
- Accounts, billing, API keys, saved presets, or server-side queues.
- Claims of unlimited support for formats/codecs not verified in target browsers.

## 4. Routes

- `/` — compressor, instructions, privacy statement, FAQ, and footer
- `/privacy` — exact client-side processing and analytics disclosure
- `/terms` — acceptable use and warranty limitations

## 5. Technical boundaries

- **Application:** Next.js App Router, React, TypeScript, Tailwind CSS.
- **Database/Auth:** Not required for the anonymous MVP. Reserve it for future auth, presets, quotas, and API metadata.
- **Object storage:** Not required for the MVP. Reserve it for explicitly disclosed premium PDF/video jobs.
- **Hosting:** Hosts the Next.js application and static assets only for the MVP.
- **Dependencies:** use package managers to install current stable releases; never invent versions.
- **Secrets:** server-only keys must never use a `NEXT_PUBLIC_` prefix.
- **Supabase:** enable RLS for every exposed table and never expose the secret/service key.

## 6. Delivery phases

### Phase 0 — foundation

1. Scaffold Next.js with strict TypeScript, Tailwind, ESLint, tests, and Netlify config.
2. Implement portfolio-aligned tokens, shared layout, responsive footer, metadata, sitemap, and robots rules.
3. Create typed domain models and adapters before the feature UI.
4. Add `.env.example`; validate required variables at the server boundary.
5. Record exact installed versions and commands in `docs/CURRENT-STATE.md`.

### Phase 1 — vertical MVP

1. Implement one complete happy path from input to result.
2. Add validation, errors, cancellation/retry where relevant, and loading states.
3. Add unit/integration tests around the trust boundary.
4. Verify privacy claims using browser network inspection.

### Phase 2 — hardening

1. Complete the approved MVP scope.
2. Run accessibility, responsive, security, and failure-path tests.
3. Deploy a Netlify preview and verify headers/metadata.
4. Update docs with evidence; do not mark unimplemented features complete.

### Phase 3 — production release

1. Provision/attach production services only with explicit user authorization.
2. Configure `https://compress.alexjungean.com`, DNS, environment variables, and monitoring.
3. Run the release checklist and a real production smoke test.

## 7. Security/privacy requirements

- Perform processing in a Web Worker where possible so large batches do not freeze the UI.
- Validate MIME signature and decoded dimensions; do not trust the filename extension.
- Revoke object URLs when files are removed or the page unmounts.
- Never send file names, bytes, previews, or image-derived metadata to analytics.
- Load heavy codecs on demand and define memory/error handling for oversized images.

## 8. Definition of done

- A network-level test confirms source file bytes never leave the browser.
- A mixed batch produces correct per-file success/error states.
- Changing quality or dimensions invalidates and regenerates prior results.
- ZIP contents match successful output names and formats.
- Keyboard-only and mobile users can complete the full workflow.

Additional release requirements:

- `npm run lint`, `npm run typecheck`, tests, and production build all pass.
- WCAG 2.2 AA basics: keyboard workflow, visible focus, labels, contrast, and reduced motion.
- Every public page includes the exact footer attribution from `docs/FOOTER-REQUIREMENT.md`.
- No secrets, generated output, user files, or local environment values are committed.
