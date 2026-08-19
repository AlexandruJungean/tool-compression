# CI/CD Implementation Guide

## Status: scaffold and tests exist; do not create workflows yet

The Next.js App Router scaffold, `package.json`, lockfile, Vitest, Playwright,
and local lint/type/unit/e2e/a11y scripts already exist and pass against the
exact `out/` artifact. Production is live via a manual exact-artifact Netlify
upload.

Do not create `.github/workflows` until that step is explicitly authorized.
Search Console verification is a separate Google UI step.

The anonymous MVP processes image bytes in the browser. Future CI/CD must
preserve that boundary; it must not introduce analytics, telemetry, third-party
scripts, Supabase, object storage, upload credentials, remote codecs, or a
server-side compression path.

## 1. Purpose and activation trigger

The future pipeline will validate the existing Node 22, Next.js App Router,
TypeScript application; create Netlify deploy previews for pull requests; and
promote an approved tagged revision to `https://compress.alexjungean.com`.

The local quality baseline already contains:

- the Next.js/TypeScript source scaffold and `package.json`;
- `package-lock.json` generated with the selected Node 22/npm versions;
- the required scripts from [`TESTING-AND-QUALITY.md`](TESTING-AND-QUALITY.md)
  plus `test:a11y`;
- Vitest and Playwright configuration with deterministic local fixtures;
- complete synthetic registry, malformed/truncated, metadata/orientation, alpha,
  animation-rejection, capability, resource-limit, object-URL, offline, and
  browser-network privacy tests;
- a production build that succeeds with
  `npm ci --ignore-scripts && npm run build`;
- a reviewed Netlify/Next.js static-export configuration; and
- a verified Netlify API/CLI path that uploads `out/` without rebuilding and
  restores an immutable deploy ID.

Still required before activating workflows: an explicit authorization to add
`.github/workflows`, plus protected `main`, required approval controls, and a
protected GitHub `production` environment.

## 2. Prerequisites

### Repository prerequisites

`package.json` must expose these stable CI commands:

```bash
npm run lint
npm run typecheck
npm test
npm run test:e2e
npm run test:a11y
npm run build
```

Use Node 22 in `engines`, local version metadata, GitHub Actions, and Netlify.
Commit `package-lock.json`; CI always installs with:

```bash
npm ci --ignore-scripts
```

If a required dependency needs an install script, review it and document the
narrow exception before changing this command. Playwright must start the built
application through its committed `webServer` configuration and use no remote
test data.

Required synthetic acceptance fixtures cover exactly `JPEG → JPEG`,
`PNG → PNG`, and `WebP → WebP`; canonical MIME/signatures/extensions; metadata
and orientations 1–8; PNG/WebP alpha; mixed valid/invalid batches; malformed and
truncated containers; APNG/animated WebP rejection; AVIF/SVG rejection; measured
resource boundaries; object URL cleanup; quality/dimension changes; output
naming/signatures; and ZIP contents.

### Platform prerequisites

- GitHub Actions with read-only default `GITHUB_TOKEN` permissions.
- A protected `main` branch and GitHub environment `production`.
- `production` requires manual maintainer approval and permits deployment only
  from version tags whose commit is on protected `main`.
- A dedicated Netlify site with both Git-triggered builds and production
  auto-publishing disabled. Preview uploads remain off until the exact-artifact
  mechanism is verified.
- The Netlify status context recorded before adding it to branch protection.
- GitHub secret scanning and push protection enabled where available.
- `compress.alexjungean.com` DNS/TLS configured only after the first approved
  production deploy is ready.

### Future GitHub Actions supply-chain baseline

This is a Node-only project. Future workflows may use only actions directly
required for checkout, Node setup, artifact transfer, and the explicitly
approved security checks; do not add Python or uv setup.

At activation, verify each action against its current official repository and
runtime, then pin it to a reviewed full 40-character commit SHA. Mutable major,
minor, tag, or branch references are forbidden. Record the human-readable
release corresponding to each SHA in a comment and let Dependabot propose,
never auto-merge, reviewed SHA updates.

---

## 3. Intended workflow files, jobs, and triggers

Job display names are stable branch-protection interfaces. Required workflows
must run on every pull request and push to `main`.

### `.github/workflows/ci.yml`

**Triggers:** `pull_request`, pushes to `main`, and `workflow_dispatch`.

Use Node 22 and npm caching keyed by `package-lock.json`. Static checks may run
independently, but the release candidate is built exactly once:

- `CI / lint`

  ```bash
  npm run lint
  ```

- `CI / typecheck`

  ```bash
  npm run typecheck
  ```

- `CI / unit`

  ```bash
  npm test
  ```

- `CI / build`

  ```bash
  npm ci --ignore-scripts
  npm run build
  ```

- `CI / artifact-tests` — retain the content-addressed build output, start that
  exact artifact without rebuilding, and run E2E, accessibility, registry,
  browser-capability, measured-limit, cleanup, offline, and privacy-boundary
  tests against it.

The artifact handoff mechanism and artifact shape must be verified with the
installed Next.js/Netlify adapter before this workflow is created. No downstream
job or deploy provider may rebuild source.

The E2E suite must run Chromium on every pull request. Run Firefox and WebKit
on protected `main` and release tags, or on every pull request once runtime is
acceptable.

Compression-specific release blockers:

- the registry is exactly `JPEG → JPEG`, `PNG → PNG`, and `WebP → WebP`;
- network interception proves selected source bytes never leave the browser;
- metadata is stripped by default without losing correct visual orientation;
- PNG/WebP alpha is preserved and animation, AVIF, SVG, malformed/truncated
  input, MIME/extension/signature conflict, and silent encoder fallback are rejected;
- measured resource ceilings and runtime browser capability gates pass;
- all registry paths work offline after bundled same-origin assets/codecs load;
- object URLs, workers, and retained buffers are released on every cleanup path;
- mixed batches retain independent progress/error state;
- changing quality or dimensions invalidates and regenerates old results;
- downloaded individual files and ZIP entries match visible names/formats; and
- keyboard-only and narrow-viewport users can complete the workflow.

### `.github/workflows/security.yml`

**Triggers:** `pull_request`, pushes to `main`, weekly `schedule`, and
`workflow_dispatch`.

- `Security / dependency-review` — review lockfile changes and run
  `npm audit --audit-level=high` on `main`, schedule, and release.
- `Security / codeql` — analyze JavaScript/TypeScript.
- `Security / secret-scan` — run Gitleaks with redacted output over the
  pull-request range and a scheduled full-tree scan.
- `Security / privacy-boundary` — run the Playwright network privacy test and
  fail if source/derived image bytes, payload-derived fingerprints, filenames,
  file-linked dimensions, or any processing-stage/third-party request leaves
  the browser.

Configure Dependabot weekly for `npm` and `github-actions`. Pin actions to
reviewed commit SHAs; never auto-merge codec, image-processing, archive, or
Next.js updates.

### Netlify deploy previews

Netlify Git integration must not create an independent second build. Preview
automation remains blocked until current Netlify documentation and a rehearsal
prove how to upload the exact content-addressed candidate artifact without
building it again. Record the immutable deploy ID, artifact digest, and actual
status context before making that context required. Preview configuration must
contain no production-only secret.

### `.github/workflows/release.yml`

**Triggers:** tags matching `v*` and `workflow_dispatch` for a dry run.

Jobs:

1. `Release / verify` verifies that the tag commit is on protected `main`,
   version/changelog metadata match, all required checks passed once for that
   commit, and the retained artifact digest/deploy ID matches the tested
   build-once candidate. It does not rebuild or rerun artifact tests.
2. `Release / deploy-production` enters the protected `production`
   environment and promotes the exact previewed/tested immutable deploy. Do not
   rebuild or run a deploy command with a build flag. No command is specified
   here: release automation is blocked until a current, supported Netlify API
   or UI exact-deploy promotion mechanism is verified and documented.

3. `Release / smoke-production` checks the canonical HTTPS URL, redirects,
   security headers, footer attribution, primary compression path with a safe
   local fixture, browser console/network errors, and no source-byte upload.

Do not enable Netlify production auto-publish from `main`; production is the
approved release job only.

## 4. Exact staged implementation checklist

### Stage A — create the quality baseline

- [x] Scaffold Next.js App Router + TypeScript under Node 22.
- [x] Add `package.json` and `package-lock.json` locally. A Git commit of the
      lockfile still requires separate authorization.
- [x] Add the six stable scripts listed above.
- [x] Configure Vitest and Playwright with deterministic local fixtures.
- [x] Add unit tests for validators, settings, result calculations, file names,
      and ZIP assembly.
- [x] Add codec/metadata/orientation regression fixtures.
- [x] Add alpha, animation/AVIF/SVG rejection, malformed/truncated, capability,
      measured-limit, and object URL lifecycle fixtures/tests.
- [x] Add browser network interception that fails on any processing request or
      third-party resource and an offline registry-path suite.
- [x] Add E2E and accessibility coverage for the complete anonymous workflow.
- [x] Run all scripts and one clean production build locally in WSL; run
      artifact tests against that exact output without rebuilding.

### Stage B — add non-deploying automation

- [ ] Add `ci.yml` and `security.yml` with minimal permissions.
- [ ] Pin every action to a commit SHA and enable concurrency cancellation.
- [ ] Run a redacted full-history secret scan before requiring the check.
- [ ] Open a test pull request and record exact check names.
- [ ] Deliberately inject one lint, type, unit, E2E, a11y, audit-fixture, and
      network-boundary failure; confirm each intended job blocks.
- [ ] Make checks required only after they have completed once.

### Stage C — enable previews

- [ ] Verify from current Netlify documentation and a rehearsal how the exact
      tested candidate artifact becomes an immutable preview deploy.
- [ ] Link the separate Netlify site only after that mechanism is approved.
- [ ] Confirm Node 22 and the build/publish behavior with the current Next.js
      adapter.
- [ ] Enable exact-artifact preview uploads, but keep Git builds and production
      auto-publish disabled.
- [ ] Verify a preview on Chromium, Firefox, WebKit, mobile, and keyboard flow.
- [ ] Confirm preview headers, indexing policy, footer, and no app secrets.

### Stage D — enable production releases

- [ ] Create the protected `production` environment and reviewers.
- [ ] Add Netlify credentials only to that environment.
- [ ] Verify and document the current API/UI mechanism that promotes the exact
      tested preview deploy to production without rebuilding; do not invent a CLI command.
- [ ] Add release automation only after that mechanism passes a rehearsal.
- [ ] Dry-run `Release / verify` without deployment.
- [ ] Test a first approved deploy and production smoke.
- [ ] Rehearse promoting and restoring immutable Netlify deploy IDs without rebuilding.
- [ ] Configure DNS/TLS and canonical redirects after the site is ready.

## 5. Required branch protection checks

Protect `main` with pull requests, at least one approval, stale-approval
dismissal, resolved conversations, linear history, and blocked force pushes and
deletions.

Required checks:

- `CI / lint`
- `CI / typecheck`
- `CI / unit`
- `CI / build`
- `CI / artifact-tests`
- `Security / dependency-review`
- `Security / codeql`
- `Security / secret-scan`
- `Security / privacy-boundary`
- the confirmed Netlify deploy-preview context

Release jobs are environment/tag gates, not merge checks.

## 6. Dependency, security, and secret scanning

- Install exactly from `package-lock.json`; manifest/lock drift fails.
- Run dependency review on every lockfile change and `npm audit` weekly and on
  releases.
- Treat codecs, canvas/image libraries, ZIP creation, file parsing, Next.js,
  and Netlify adapter changes as high-review dependencies.
- Run CodeQL for JavaScript/TypeScript and Gitleaks with `--redact`.
- Enable GitHub push protection; never paste a finding into logs or issues.
- Verify CSP/security headers prohibit analytics, telemetry, remote logging,
  third-party scripts, remote codecs, and upload calls on tool routes.
- Fail if any request receives filenames, source/derived bytes, dimensions tied
  to a file, previews, or payload fingerprints.
- Generate an SBOM for releases if the selected Netlify build path supports a
  retained artifact; attach it to release evidence, not the public UI.

## 7. Environments and approvals

| Environment | Purpose | Approval |
|-------------|---------|----------|
| Local WSL | Development and all local-processing tests | Developer |
| Netlify Deploy Preview | Per-pull-request review | Automatic, no production secrets |
| `production` | `compress.alexjungean.com` | Manual maintainer approval from protected tag |

There is no Supabase or R2 environment for the anonymous MVP.

## 8. Secrets and credentials inventory

Record names only; never values.

| Name | Stored in | Scope |
|------|-----------|-------|
| `GITHUB_TOKEN` | GitHub-provided | Read-only CI; release metadata only if explicitly granted |
| `NETLIFY_AUTH_TOKEN` | GitHub `production` secret | Deploy this Netlify site only |
| `NETLIFY_SITE_ID` | GitHub `production` variable/secret | File Compression site identifier |

Do not create unused Supabase, R2, codec-service, or upload credentials. Public
site URL and feature limits are configuration, not secrets.

## 9. Release and rollback procedure

### Release

1. Merge a fully reviewed pull request with all required non-deploying checks.
2. Update version/changelog and create an annotated, unique `vX.Y.Z` tag on
   protected `main`.
3. For that tag, install from the lockfile, build the release candidate once,
   run the complete artifact test suite once against that exact output, and
   create an immutable non-production deploy from the same bytes.
4. Let `Release / verify` validate the retained check evidence, artifact digest,
   and deploy ID without rebuilding or rerunning the artifact suite.
5. Approve promotion of the exact tested immutable deploy only through the
   separately verified current Netlify API/UI mechanism.
6. Require `Release / smoke-production` before publishing release notes.
7. Record tag, commit, Netlify deploy ID, Node/npm/lockfile versions, test
   summary, and known limitations.

Never move or reuse a failed release tag.

### Rollback

Use only the separately verified current Netlify API/UI mechanism to restore the
last known-good immutable deploy ID without rebuilding it. Release automation
and rollback remain blocked until that mechanism is documented and rehearsed.
After restoration, run production smoke checks, revert the faulty change through
a pull request, and issue a new patch release. Never rebuild old source and call
it the same release.

## 10. First-run validation checklist

- [ ] Node 22 and `npm ci --ignore-scripts` are visible in every job.
- [ ] Exact required check names appear on a test pull request.
- [ ] A fork pull request receives no `production` secret.
- [ ] Lint, type, unit, build, and artifact-test (E2E/accessibility/privacy)
      failures block merge.
- [ ] A source-byte network request fails `Security / privacy-boundary`.
- [ ] Metadata/orientation and ZIP fixtures pass in all supported browsers.
- [ ] Exact registry, alpha, animation/AVIF/SVG rejection, malformed/truncated
      input, capability, measured-limit, and cleanup fixtures pass.
- [ ] Every registry path passes offline after same-origin assets/codecs load.
- [ ] Netlify preview is generated and contains no production credential.
- [ ] Preview deploy ID/digest matches the build-once artifact and production
      promotion does not rebuild it.
- [ ] Pushing to `main` does not publish production.
- [ ] A release tag pauses for `production` approval.
- [ ] Canonical URL, TLS, redirects, headers, footer, and local processing pass
      the production smoke.
- [ ] The previous Netlify deploy can be republished and reverified.

## 11. Maintenance ownership

The repository maintainer owns branch rules, workflow/action pins, Node/npm
baseline, Netlify access, releases, and quarterly credential review. The
feature owner owns codec fixtures and privacy-boundary assertions. The design
owner reviews accessibility and keyboard/mobile acceptance before release.

Review Dependabot/security findings weekly, pinned actions and Netlify adapter
behavior monthly, supported browser/codec fixtures each release, and rollback
after material deployment changes.

## Final activation guard

**Do not create workflow files yet.** The Next.js/TypeScript scaffold, local
scripts, fixtures, and exact-artifact production path already exist. Add
`.github/workflows` only after an explicit authorization. Protected `main`,
required checks, and GitHub-driven preview/release automation remain future
steps. Production deploys continue through the documented Netlify
exact-artifact restore path.
