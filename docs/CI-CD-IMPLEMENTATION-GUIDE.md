# CI/CD Implementation Guide

## Status: do not activate yet

This runbook applies when the Crushd application implementation begins. Do not
create the workflow files yet: the repository has no Next.js source scaffold,
`package.json`, lockfile, test configuration, or automated tests. CI must not
be enabled until those inputs exist and pass locally.

The anonymous MVP processes image bytes in the browser. CI/CD must preserve
that boundary; it must not introduce Supabase, R2, upload credentials, or a
server-side compression path.

## 1. Purpose and activation trigger

The future pipeline will validate a Node 22, Next.js App Router, TypeScript
application; create Netlify deploy previews for pull requests; and promote an
approved tagged revision to `https://compress.alexjungean.com`.

Activate it only after the implementation pull request contains:

- the Next.js/TypeScript source scaffold and `package.json`;
- `package-lock.json` generated with the selected Node 22/npm versions;
- the required scripts from [`TESTING-AND-QUALITY.md`](TESTING-AND-QUALITY.md)
  plus `test:a11y`;
- Vitest and Playwright configuration with deterministic local fixtures;
- at least one unit, E2E, accessibility, and browser-network privacy test;
- a production build that succeeds with
  `npm ci --ignore-scripts && npm run build`; and
- a reviewed Netlify/Next.js adapter configuration.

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

Required acceptance fixtures cover JPEG, PNG, WebP, and AVIF only where the
implemented codec is supported; metadata/orientation; mixed valid/invalid
batches; quality and dimension changes; output naming; and ZIP contents.

### Platform prerequisites

- GitHub Actions with read-only default `GITHUB_TOKEN` permissions.
- A protected `main` branch and GitHub environment `production`.
- `production` requires manual maintainer approval and permits deployment only
  from version tags whose commit is on protected `main`.
- Netlify Git integration linked to this repository with deploy previews on and
  production auto-publishing from `main` off.
- The Netlify status context recorded before adding it to branch protection.
- GitHub secret scanning and push protection enabled where available.
- `compress.alexjungean.com` DNS/TLS configured only after the first approved
  production deploy is ready.

### GitHub Actions runtime baseline (August 2026)

Before activating any workflow, verify the current official action release and
confirm its `action.yml` uses `runs.using: node24`. The minimum approved baseline
at the date of this guide is:

- `actions/checkout@v7`;
- `actions/setup-node@v7` for Node workflows;
- `astral-sh/setup-uv@v10` for Python/uv workflows, when applicable;
- `gitleaks/gitleaks-action@v3` for Gitleaks, when applicable.

The `node-version` input selects the application runtime and is independent from
the action's internal Node 24 runtime. Do not copy older Node 20 action majors or
use `ACTIONS_ALLOW_USE_UNSECURE_NODE_VERSION`. Configure Dependabot for
`github-actions` updates after the workflow is activated.

---

## 3. Intended workflow files, jobs, and triggers

Job display names are stable branch-protection interfaces. Required workflows
must run on every pull request and push to `main`.

### `.github/workflows/ci.yml`

**Triggers:** `pull_request`, pushes to `main`, and `workflow_dispatch`.

Use Node 22, npm caching keyed by `package-lock.json`, and
`npm ci --ignore-scripts` in each independent job.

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
  npm run build
  ```

- `CI / e2e`

  ```bash
  npm run build
  npm run test:e2e
  ```

- `CI / accessibility`

  ```bash
  npm run build
  npm run test:a11y
  ```

The E2E suite must run Chromium on every pull request. Run Firefox and WebKit
on protected `main` and release tags, or on every pull request once runtime is
acceptable.

Compression-specific release blockers:

- network interception proves selected source bytes never leave the browser;
- metadata is stripped by default without losing correct visual orientation;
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
  fail if source image bytes, payload-derived fingerprints, filenames, or
  unexpected third-party requests leave the browser.

Configure Dependabot weekly for `npm` and `github-actions`. Pin actions to
reviewed commit SHAs; never auto-merge codec, image-processing, archive, or
Next.js updates.

### Netlify deploy previews

Netlify Git integration creates a deploy preview for every non-draft pull
request after GitHub CI starts. Use the existing Node 22 build:

```bash
npm ci --ignore-scripts && npm run build
```

Record the actual Netlify check context and require that exact context. The
planned documentation name is `Netlify / Deploy Preview`; do not configure
branch protection against that label until Netlify has emitted and confirmed
it. Preview environment variables must contain no production-only secret.

### `.github/workflows/release.yml`

**Triggers:** tags matching `v*` and `workflow_dispatch` for a dry run.

Jobs:

1. `Release / verify` repeats lint, typecheck, unit, build, all-browser E2E,
   accessibility, dependency audit, and privacy-boundary checks. It verifies
   that the tag commit is on protected `main` and that version/changelog
   metadata match.
2. `Release / deploy-production` enters the protected `production`
   environment. With Netlify CLI pinned in `devDependencies`, deploy:

   ```bash
   npx netlify deploy --build --prod --message "${GITHUB_REF_NAME}"
   ```

3. `Release / smoke-production` checks the canonical HTTPS URL, redirects,
   security headers, footer attribution, primary compression path with a safe
   local fixture, browser console/network errors, and no source-byte upload.

Do not enable Netlify production auto-publish from `main`; production is the
approved release job only.

## 4. Exact staged implementation checklist

### Stage A — create the quality baseline

- [ ] Scaffold Next.js App Router + TypeScript under Node 22.
- [ ] Add and commit `package.json` and `package-lock.json`.
- [ ] Add the six stable scripts listed above.
- [ ] Configure Vitest and Playwright with deterministic local fixtures.
- [ ] Add unit tests for validators, settings, result calculations, file names,
      and ZIP assembly.
- [ ] Add codec/metadata/orientation regression fixtures.
- [ ] Add browser network interception that fails on any source-byte upload.
- [ ] Add E2E and accessibility coverage for the complete anonymous workflow.
- [ ] Run all scripts and the Netlify build locally in WSL.

### Stage B — add non-deploying automation

- [ ] Add `ci.yml` and `security.yml` with minimal permissions.
- [ ] Pin every action to a commit SHA and enable concurrency cancellation.
- [ ] Run a redacted full-history secret scan before requiring the check.
- [ ] Open a test pull request and record exact check names.
- [ ] Deliberately inject one lint, type, unit, E2E, a11y, audit-fixture, and
      network-boundary failure; confirm each intended job blocks.
- [ ] Make checks required only after they have completed once.

### Stage C — enable previews

- [ ] Link the separate Netlify site.
- [ ] Confirm Node 22 and the build/publish behavior with the current Next.js
      adapter.
- [ ] Enable deploy previews, but keep production auto-publish disabled.
- [ ] Verify a preview on Chromium, Firefox, WebKit, mobile, and keyboard flow.
- [ ] Confirm preview headers, indexing policy, footer, and no app secrets.

### Stage D — enable production releases

- [ ] Create the protected `production` environment and reviewers.
- [ ] Add Netlify credentials only to that environment.
- [ ] Add the pinned Netlify CLI and `release.yml`.
- [ ] Dry-run `Release / verify` without deployment.
- [ ] Test a first approved deploy and production smoke.
- [ ] Rehearse republishing the prior immutable Netlify deploy.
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
- `CI / e2e`
- `CI / accessibility`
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
- Verify CSP/security headers and that no analytics or remote logging receives
  filenames, image bytes, dimensions tied to a file, or payload fingerprints.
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
| `NETLIFY_SITE_ID` | GitHub `production` variable/secret | Crushd site identifier |

Do not create unused Supabase, R2, codec-service, or upload credentials. Public
site URL and feature limits are configuration, not secrets.

## 9. Release and rollback procedure

### Release

1. Merge a fully reviewed pull request with all required checks and deploy
   preview green.
2. Update version/changelog and verify the release candidate locally.
3. Create an annotated, unique `vX.Y.Z` tag on protected `main`.
4. Let `Release / verify` complete.
5. Approve `Release / deploy-production`.
6. Require `Release / smoke-production` before publishing release notes.
7. Record tag, commit, Netlify deploy ID, Node/npm/lockfile versions, test
   summary, and known limitations.

Never move or reuse a failed release tag.

### Rollback

In Netlify Deploys, select the last known-good immutable production deploy and
publish it. Re-run the production smoke checks, then revert the faulty change
through a pull request and issue a new patch release. Do not rebuild old source
and call it the same release.

## 10. First-run validation checklist

- [ ] Node 22 and `npm ci --ignore-scripts` are visible in every job.
- [ ] Exact required check names appear on a test pull request.
- [ ] A fork pull request receives no `production` secret.
- [ ] Lint, type, unit, build, E2E, and accessibility failures block merge.
- [ ] A source-byte network request fails `Security / privacy-boundary`.
- [ ] Metadata/orientation and ZIP fixtures pass in all supported browsers.
- [ ] Netlify preview is generated and contains no production credential.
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

**Do not activate yet.** First create the Next.js/TypeScript source scaffold,
`package.json`, `package-lock.json`, test configurations, and real lint,
typecheck, unit, E2E, accessibility, build, and privacy-boundary tests. Until
those exist and pass locally, no workflow file or production deployment should
be added.
