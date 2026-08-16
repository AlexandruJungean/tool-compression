# Architecture

## Runtime flow

```text
User files
-> MIME/extension + byte-signature + still-image validation
-> full local decode + orientation normalization
-> measured resource/capability gate
-> bundled same-origin Web Worker / codec
-> same-format encode + output signature verification
-> Blob result + object URL
-> local download or client-created ZIP

Registry: JPEG -> JPEG, PNG -> PNG, WebP -> WebP only.
No source or derived file data enters any network service.
```

## Platform responsibilities

| Platform | Responsibility |
|---|---|
| Browser | Validation, decode, orientation, resize, same-format encode, preview, ZIP, and cleanup |
| Next.js / Netlify | Future UI documents and bundled same-origin static application/codec assets only |
| Supabase / object storage / remote codecs | Prohibited from the anonymous MVP and tool routes |

## Repository target

```text
src/
  app/              # routes, metadata, server boundaries
  components/       # accessible reusable UI
  features/         # product-specific UI + domain orchestration
  lib/              # env, format registry, security, browser utilities
  types/            # stable shared types only
tests/              # integration/e2e where separation is useful
public/
  fonts/            # licensed/self-hosted Clash Display + Inter assets
  codecs/           # bundled same-origin codec assets, if the measured design requires them
```

Adapt the structure to the actual scaffold; do not add empty abstraction layers.

## Engineering rules

- Tool routes contain no external API, analytics, telemetry, upload, remote
  codec, database, or storage adapter.
- Environment validation fails early with safe messages; the MVP environment
  contract contains only public site identity/configuration.
- User-provided content is untrusted at every boundary.
- Expensive browser work uses a bundled same-origin worker when the browser
  capability gate passes; unsupported capability produces a local error.
- The typed registry is the only source for accepted input/output combinations,
  MIME values, signatures, extensions, encoder choices, and tests.
- Resource ceilings are not guessed. Phase 0 measures per-file bytes, decoded
  pixels, longest edge, aggregate batch bytes/pixels, concurrency, timeout, and
  peak memory across the approved browser/device matrix. Exact approved values
  are then configured client-side and tested at both sides of each boundary.
- No shared service across the five tools until two implemented products prove the same stable need.

## Browser capability gate

For each registry row, a runtime probe must use a synthetic fixture to complete
full decode and same-format encode, then verify non-empty output, canonical MIME,
and byte signature. Compression for that format remains disabled if any check
fails; there is no server or alternate-format fallback. The release itself is
blocked until the Phase 0 compatibility matrix passes in all approved target
browsers and records exact browser/OS versions.

## Memory and object lifecycle

- Create object URLs only for local preview/download Blobs.
- Revoke replaced URLs immediately after their consumer releases them; revoke
  remaining URLs on item removal, completed-download cleanup, batch reset, and
  route unmount. Never revoke a URL while an active preview/download still needs it.
- On cancellation/reset/unmount, terminate workers, cancel queued work, drop
  ArrayBuffer/ImageBitmap/Blob references, and clear timers/listeners.
- Bound queue concurrency and decoded memory using the Phase 0 measurements.

## Network boundary

Initial route and codec loading may issue same-origin static GET requests only.
No third-party script/resource is allowed. After those bundled assets load,
selecting, inspecting, processing, previewing, retrying, and downloading files
must issue zero network requests and must succeed while the browser context is offline.

## Interaction performance boundary

The first page performs no blocking data fetch and loads no remote service.
The drop/picker and basic shell render before heavy codecs. Codecs may be
prefetched during browser idle time and must otherwise load on first valid
input from the same origin. Decode/encode work runs in bounded workers where
the measured capability matrix permits it.

Smart processing begins after local validation. The queue exposes per-file
states and keeps unrelated files responsive. Worker concurrency, decoded
pixel ceilings, ZIP memory limits, and timeouts are selected from Phase 0
measurements. Reset/remove/unmount terminates work and releases object URLs,
buffers, and worker references.
