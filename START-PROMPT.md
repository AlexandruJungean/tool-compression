# Prompt for a dedicated implementation conversation

Copy everything below the separator into a new Cursor conversation opened from
`~/projects/tool-compression`.

---

You are implementing **Crushd (Compression Tool)** in the private repository
`tool-compression`, located at `~/projects/tool-compression` in Ubuntu/WSL.

Goal: Complete **Phase 0 only**: scaffold the local application and establish
the typed registry, synthetic fixtures, browser capability evidence, privacy
proofs, and measured resource ceilings. Do not implement or publish the full MVP.

Before changing files, read in full:

1. `README.md`
2. `IMPLEMENTATION-PLAN.md`
3. every file under `docs/`

Treat them as the approved scope and source of truth. If code and docs diverge,
identify the evidence and make the smallest defensible correction; do not silently
broaden the product.

Hard platform constraints:

- Next.js App Router + React + TypeScript + Tailwind CSS
- `netlify.toml` is a non-runnable planning scaffold; do not deploy or create a
  Netlify site until package, lockfile, scripts, local build, tests, and release
  controls exist and pass
- No Supabase, Cloudflare R2, database, auth, storage, upload endpoint, remote
  processing service, or remote resource is part of Phase 0 or the anonymous MVP
- Git origin remains SSH: `git@github.com:AlexandruJungean/tool-compression.git`
- Production domain: `https://compress.alexjungean.com`
- Use current stable dependencies installed through npm; do not invent versions
- Do not provision paid resources, alter DNS, or mutate a remote Supabase project
  without explicit user authorization
- Do not create workflows, CI, or deployment automation. Do not commit or push
  unless the user explicitly authorizes that separate action

Branding requirements:

- Match alexjungean.com: backgrounds `#222222` / `#181818`, primary brand `#678b9e`,
  Clash Display headings, Inter body text, restrained product accent `#2563EB`
- The homepage is the tool—not a generic marketing page
- Responsive and keyboard-accessible; target WCAG 2.2 AA
- Every public page must show exactly “Developed by Alexandru Jungean”, with
  “Alexandru Jungean” linked to `https://alexjungean.com`, opening in a new tab
  with `rel="noopener noreferrer"`; copy the required JSX from
  `docs/FOOTER-REQUIREMENT.md` and test it

Approved product contract (documentation/registry source of truth):

- The registry is exactly `JPEG → JPEG`, `PNG → PNG`, and `WebP → WebP`.
- Tool routes are 100% local: no analytics, telemetry, third-party scripts,
  remote codecs, uploads, fingerprints, filenames, file-linked dimensions,
  source bytes, or derived bytes may leave the browser.
- Assets and codecs must be bundled and served from the same origin.
- Preserve visual orientation while stripping metadata by default; preserve PNG
  and WebP alpha.
- Reject animation, AVIF, SVG, malformed/truncated input, unsupported MIME/
  signature/extension combinations, failed capability probes, and resources
  above measured ceilings. Never fall back to a server or another format.

Explicitly out of scope:

- Any Phase 1 product UI beyond the minimum local harness needed to prove Phase 0.
- Format conversion, animation, AVIF, SVG, PDF/video compression, accounts,
  billing, API keys, saved presets, server-side queues, analytics, and telemetry.
- Any support/privacy/capacity claim without browser and network evidence.



Work autonomously only through this local Phase 0 scope:

1. Inspect the repository and report any pre-existing changes before editing.
2. Scaffold strict TypeScript, lint, typecheck, Vitest, Playwright, Tailwind, and
   the minimum local worker/codec harness needed for measurements. Use current
   stable npm dependencies; create or regenerate `package-lock.json`, verify it
   matches `package.json`, and prove `npm ci` works in Phase 0. Creating or
   verifying the lockfile does not authorize a commit or push.
3. Implement one typed registry containing only the three approved same-format
   rows and the exact MIME/signature/extension rules in `docs/PRODUCT-SPEC.md`.
4. Create only synthetic, redistributable fixtures; cover full decode, malformed/
   truncated files, metadata/orientation, alpha, animation rejection, AVIF/SVG
   rejection, MIME/extension mismatch, and output signature checks.
5. Probe decode and encode in the approved browser/device matrix. Measure
   per-file bytes, decoded pixels, longest edge, batch totals, concurrency,
   timeout, and peak memory, then propose conservative ceilings from evidence.
6. Intercept every tool-route request. Prove initial requests are same-origin,
   no file-linked data or fingerprint is emitted, and all registry paths work
   offline after bundled assets/codecs load.
7. Run local lint, typecheck, tests, and a clean production build. Do not invoke
   Netlify or add workflow files.
8. Update `docs/CURRENT-STATE.md` and `docs/ROADMAP.md` with exact versions,
   commands, measurements, pass/fail evidence, and unresolved gates.
9. Stop and request explicit approval before any Phase 1/full-MVP work.

Do not add premium features, payments, fake testimonials/statistics, unimplemented
SEO claims, or unrelated refactors. Do not commit secrets or user-generated data.
No credentials or remote adapters are required or permitted for Phase 0.

At completion, summarize changed files, commands/results, compatibility and
resource measurements, privacy/offline evidence, and every remaining gate. Do
not create a Git commit unless I explicitly ask for one in that conversation.

First-page efficiency contract to preserve in Phase 0 decisions:

- Phase 1 will put the image drop/picker first on `/`; valid files will
  begin Smart compression automatically without another start button.
- Advanced quality/dimension controls will be collapsed by default and
  setting changes will reprocess affected files in place.
- Smart mode will preserve format/dimensions, orient pixels, strip metadata,
  preserve alpha, and retain the original when no smaller valid output exists.
- Phase 0 must benchmark and record the per-format encoder parameters,
  concurrency, and resource ceilings that make Smart mode defensible.
  Do not guess those numeric defaults and do not build the full Phase 1 UI.
- Treat `docs/UX-AND-INTERACTION.md` as the normative later-interaction
  contract and update it if measurement evidence requires a correction.

---
