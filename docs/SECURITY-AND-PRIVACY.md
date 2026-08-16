# Security and privacy

## Threat model

Protect against:

- accidental disclosure through requests, logs, metadata, object URLs, or third-party resources;
- malformed/untrusted inputs and resource exhaustion;
- parser/decoder ambiguity, format fallback, and animation first-frame surprises;
- object URL, worker, buffer, and listener leaks;
- misleading privacy/security claims.

The future application will not protect a user from a compromised device,
malicious browser extension, or recipient screenshots.

## Product-specific controls

- Process only the exact `JPEG → JPEG`, `PNG → PNG`, and `WebP → WebP`
  registry. AVIF, SVG, animation, conversion, and all other formats are rejected.
- Require matching canonical MIME when declared, matching accepted extension when
  present, valid byte signature/container structure, successful full decode,
  still-image state, and measured resource limits.
- Apply EXIF orientation to pixels before encode; copy no EXIF/XMP/IPTC/GPS,
  comments, thumbnails, or other source metadata. Preserve PNG/WebP alpha.
- Verify output MIME and byte signature. Treat silent encoder fallback as failure.
- Use bounded worker concurrency and release object URLs, workers, buffers,
  ImageBitmaps, timers, and listeners according to `ARCHITECTURE.md`.
- Error text and diagnostics identify only the local item and failure category;
  they must not include source bytes, metadata, or derived payload data.

## Absolute browser-local boundary

On `/`, source and derived bytes, filenames, dimensions tied to files, previews,
and payload fingerprints must remain in browser memory. The route must load no
analytics, telemetry, remote logging, third-party script, remote codec, upload
client, or hidden pixel. Code, fonts, workers, and codecs must be bundled and
served from the same origin.

No analytics environment variable belongs to the MVP contract. CSP and other
headers must restrict scripts, workers, images, fonts, and connections to the
minimum same-origin/blob requirements proven by the implementation. A future
feature may not weaken this route without a separate threat model and explicit approval.

The local static artifact now ships those headers via `public/_headers` and the
artifact server. The CSP allows `'self'` plus `blob:`/`data:` for workers and
previews, and `connect-src 'self'`. `netlify.toml` is still a comment-only
scaffold; a remote preview must not be treated as verified until it is
separately authorized and checked.

## Required adversarial evidence

- Synthetic malformed, length-conflicting, and truncated containers fail before
  output; no partial-decode or remote fallback occurs.
- MIME/extension/signature conflicts, AVIF, SVG, APNG, and animated WebP fail locally.
- Boundary fixtures at and above every measured byte/pixel/edge/batch ceiling
  demonstrate deterministic rejection without freezing or unbounded memory.
- Network interception rejects any third-party request and any processing-stage
  request. Assertions cover URLs, headers, and bodies for fixture filenames,
  dimensions, source/derived byte markers, and fingerprints without logging payloads.
- After route and same-origin codec assets load, all registry paths pass with
  networking disabled.
- Cleanup tests prove no live object URL or worker remains after remove, reset,
  cancellation, completed-download cleanup, or unmount.

## Release gate

Do not publish the tool or privacy/security claims until Phase 0 records the
browser capability matrix and measured resource ceilings and the full suite
provides evidence for every statement above.
