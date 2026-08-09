# Prompt for a dedicated implementation conversation

Copy everything below the separator into a new Cursor conversation opened from
`~/projects/tool-compression`.

---

You are implementing **Crushd (Compression Tool)** in the private repository
`tool-compression`, located at `~/projects/tool-compression` in Ubuntu/WSL.

Goal: Build the complete anonymous image-compression MVP, keeping all source image processing in the browser.

Before changing files, read in full:

1. `README.md`
2. `IMPLEMENTATION-PLAN.md`
3. every file under `docs/`

Treat them as the approved scope and source of truth. If code and docs diverge,
identify the evidence and make the smallest defensible correction; do not silently
broaden the product.

Hard platform constraints:

- Next.js App Router + React + TypeScript + Tailwind CSS
- Netlify for deploy/previews
- Supabase for database/auth only where this MVP plan requires it
- Cloudflare R2 for object storage only where this MVP plan requires it
- Git origin remains SSH: `git@github.com:AlexandruJungean/tool-compression.git`
- Production domain: `https://compress.alexjungean.com`
- Use current stable dependencies installed through npm; do not invent versions
- Before implementing Supabase behavior, verify current official Supabase docs
- RLS on every table in an exposed schema; secret/service keys remain server-only
- Do not provision paid resources, alter DNS, or mutate a remote Supabase project
  without explicit user authorization

Branding requirements:

- Match alexjungean.com: backgrounds `#222222` / `#181818`, primary brand `#678b9e`,
  Clash Display headings, Inter body text, restrained product accent `#2563EB`
- The homepage is the tool—not a generic marketing page
- Responsive and keyboard-accessible; target WCAG 2.2 AA
- Every public page must show exactly “Developed by Alexandru Jungean”, with
  “Alexandru Jungean” linked to `https://alexjungean.com`, opening in a new tab
  with `rel="noopener noreferrer"`; copy the required JSX from
  `docs/FOOTER-REQUIREMENT.md` and test it

Approved MVP:

- Drop or select up to 20 JPEG, PNG, WebP, or AVIF images.
- Compress in-browser without uploading source files.
- Adjust quality and optional width/height while preserving aspect ratio.
- Choose a supported output format and reprocess when settings change.
- Preview before/after, bytes saved, and reduction percentage.
- Download one result or all successful results as a ZIP.
- Strip metadata by default while preserving correct visual orientation.

Explicitly out of scope:

- PDF and video compression in the first release.
- Accounts, billing, API keys, saved presets, or server-side queues.
- Claims of unlimited support for formats/codecs not verified in target browsers.



Work autonomously through the local MVP while staying inside this scope:

1. Inspect the repository and report any pre-existing changes before editing.
2. Scaffold the app with strict TypeScript, lint, typecheck, Vitest, Playwright,
   Tailwind, metadata, robots/sitemap, environment validation, and Netlify support.
3. Implement the shared portfolio-aligned shell and mandatory footer.
4. Build one end-to-end vertical path first, then complete the approved MVP.
5. Add product-specific validation, safe error handling, loading/progress states,
   unit/component tests, and at least one relevant E2E happy path plus failure path.
6. Verify privacy/security claims with tests and browser/network evidence.
7. Run lint, typecheck, tests, E2E where environment permits, and production build.
8. Update `docs/CURRENT-STATE.md` and `docs/ROADMAP.md` with exact evidence,
   remaining limitations, setup commands, and next step.

Do not add premium features, payments, fake testimonials/statistics, unimplemented
SEO claims, or unrelated refactors. Do not commit secrets or user-generated data.
If credentials are unavailable, implement local adapters/migrations and document the
exact blocked remote step instead of faking it.

At completion, summarize changed files, commands and results, privacy/security
evidence, and any remaining blocker. Do not create a Git commit unless I explicitly
ask for one in that conversation.

---
