# Product specification

**Name:** File Compression
**Domain:** `https://compress.alexjungean.com`

> Compress files locally. Keep them private.

Copy may describe only implemented, tested behavior. Do not invent traffic,
reviews, certifications, file limits, or guarantees.

## Registry

Compression never changes format. There is no output-format selector.

- **JPEG:** MIME `image/jpeg`; extensions `.jpg` / `.jpeg`; bytes begin `FF D8 FF`.
  Output MIME `image/jpeg`, extension `.jpg`.
- **PNG:** MIME `image/png`; extension `.png`; bytes begin `89 50 4E 47 0D 0A 1A 0A`.
  Output MIME `image/png`, extension `.png`.
- **WebP:** MIME `image/webp`; extension `.webp`; `RIFF` at 0–3 and `WEBP` at 8–11
  with a valid container length. Output MIME `image/webp`, extension `.webp`.

The byte signature and a successful full decode are authoritative. A declared
`File.type`, when present, must equal the canonical MIME. A filename extension,
when present, must be an accepted match. A conflict is rejected. A missing MIME
or extension may pass only when signature, full decode, still-image status, and
resource gates all pass. Output Blob MIME, signature, and extension must be
verified before preview or download. A browser encoder fallback to another
format is an error.

## Input, pixels, and metadata

- Malformed or truncated containers fail per file. Partial decode, repair,
  first-frame fallback, and remote fallback are forbidden; other batch items
  may continue.
- Reject APNG (`acTL`), animated WebP (`ANIM`/`ANMF`), AVIF (`image/avif`,
  `.avif`, or ISO-BMFF AVIF/AVIS brands), SVG (`image/svg+xml`, `.svg`, or
  SVG/XML content), and every unregistered format. Do not decode or inject SVG
  into the DOM.
- Apply EXIF orientation, including mirrored values, to pixels before
  resize/encode. Output dimensions describe the visually oriented image.
- Copy no EXIF, XMP, IPTC, GPS, comments, thumbnails, or other source metadata.
- Preserve PNG/WebP alpha. JPEG has no alpha.
- Enforce the measured resource ceilings in `docs/CURRENT-STATE.md`.

## Out of scope

Format conversion, animation, AVIF, SVG, PDF/video, accounts, billing, API keys,
saved presets, server-side queues, analytics, telemetry, remote codecs,
third-party scripts, uploads, and any request that carries source/derived bytes,
filenames, file-linked dimensions, previews, or fingerprints.

## Routes

- `/` — compressor, instructions, privacy statement, FAQ, footer
- `/privacy` — Privacy Policy (GDPR / Law 190/2018): local files, hosting logs, rights
- `/terms` — Terms of Use: acceptable use, disclaimers, consumer-law carve-outs
- `/cookies` — Cookie Policy (Law 506/2004): no first-party cookies
- `/legal` — Legal Notice (Law 365/2002 / e-Commerce Directive): operator identification
- `/accessibility` — Accessibility Statement (WCAG 2.2 AA target, known limits)

## Public content and indexing

`compress.alexjungean.com` is its own search property: unique copy, sitemap,
canonical URLs, Search Console. Do not reuse portfolio case-study text.

Production is indexable. `robots.txt` allows `/` and lists `/sitemap.xml`.
The sitemap contains `/`, `/privacy`, `/terms`, `/cookies`, `/legal`, and
`/accessibility` only. Those legal routes are the public documents; they are
not thin format pages.

- `/` targets still-image compression. Do not claim unsupported types.
- Do not publish thin format pages that only swap JPEG/PNG/WebP names.
- Do not create indexable support pages for AVIF, SVG, animation, or conversion.
- Titles, descriptions, and Open Graph data must match implemented behavior and
  contain no user files.
- `llms.txt` may summarize public routes; it must not list private paths or data.
- No “secure”, “encrypted”, “unlimited”, or “zero knowledge” claim without a
  precise definition and test evidence.
- The compressor is the first substantial content on `/`. Instructions and FAQ
  follow the tool. Do not advertise a numeric quality, size limit, or format
  until `docs/CURRENT-STATE.md` records the evidence.

Interaction, layout, and Smart defaults: `docs/UX-AND-INTERACTION.md`.
Runtime and privacy proofs: `docs/ARCHITECTURE.md` and `docs/TESTING-AND-QUALITY.md`.
