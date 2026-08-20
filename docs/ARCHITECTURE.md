# Architecture

## Runtime flow

```text
User files
-> MIME/extension + byte-signature + still-image validation
-> full local decode + orientation normalization
-> measured resource/capability gate
-> bundled same-origin Web Worker
-> same-format encode + output signature verification
-> Blob result + object URL
-> local download or client-created ZIP
```

Registry, signatures, and rejection rules are in `docs/PRODUCT-SPEC.md`.
No source or derived file data enters a network service.

## Repository

```text
src/app/           routes, metadata, self-hosted fonts
src/components/    shared shell
src/features/      compressor UI and orchestration
src/lib/           registry, validation, codecs, env
src/workers/       same-origin compression worker
tests/             unit, component, and Playwright
public/            static headers, icons, logos, og, llms.txt
```

Do not add empty layers. Fonts live under `src/app/fonts/`. There is no
separate `public/codecs/` tree; encoders are browser APIs used from the worker.

## Platform boundary

| Layer | Responsibility |
|---|---|
| Browser | Validation, decode, orientation, resize, encode, preview, ZIP, cleanup |
| Next.js / Netlify | Static `out/` artifact and same-origin assets only |
| Supabase / object storage / remote codecs | Prohibited on tool routes |

Environment variables are public site identity only (`NEXT_PUBLIC_SITE_URL`,
`NEXT_PUBLIC_PRODUCT_NAME`). No analytics, upload, or processing secret belongs
to this app.

The typed registry is the only source for accepted input/output pairs, MIME
values, signatures, extensions, and encoder tests.

## Threat model

Protect against accidental disclosure (requests, logs, metadata, object URLs,
third-party resources), malformed input and resource exhaustion, decoder
ambiguity or format fallback, leaked object URLs/workers/buffers, and
unsupported privacy claims.

This does not protect a compromised device, a malicious extension, or
recipient screenshots.

## Browser-local rule

On `/`, source and derived bytes, filenames, file-linked dimensions, previews,
and payload fingerprints stay in browser memory. The route loads no analytics,
telemetry, remote logging, third-party script, remote codec, upload client, or
hidden pixel. Code, fonts, workers, and codecs are bundled same-origin.

Initial navigation may issue same-origin static GETs only. After those assets
load, select / inspect / process / preview / retry / download must issue zero
requests and must work offline.

Error text names only the local item and failure category. It must not include
source bytes, metadata, or derived payload.

A later feature may not weaken this route without a new threat model and
explicit approval.

## Capability, memory, and workers

For each registry row, a runtime probe must fully decode and same-format encode
a synthetic fixture, then verify non-empty output, canonical MIME, and
signature. If any check fails, that format stays disabled. There is no server
or alternate-format fallback.

- Create object URLs only for local preview/download Blobs.
- Revoke replaced URLs after their consumer releases them; revoke the rest on
  item removal, download cleanup, batch reset, and unmount. Never revoke a URL
  still needed by an active preview or download.
- On cancel / reset / unmount: terminate workers, drop queued work,
  release ArrayBuffer / ImageBitmap / Blob references, and clear timers.
- Bound concurrency and decoded memory using the ceilings in
  `docs/CURRENT-STATE.md`.

The first page does no blocking data fetch. The drop/picker and shell render
before heavy work. Decode/encode runs in bounded workers when the capability
gate passes.

## Headers

The static artifact ships CSP and related headers via `public/_headers` and
`netlify.toml`. CSP allows `'self'` plus `blob:` / `data:` for workers and
previews, and `connect-src 'self'`. `netlify.toml` has no build command.

Required network, cleanup, and adversarial proofs are in
`docs/TESTING-AND-QUALITY.md`.
