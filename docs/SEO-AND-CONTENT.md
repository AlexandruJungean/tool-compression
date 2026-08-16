# SEO and content

## Domain

`https://compress.alexjungean.com`

A subdomain does not inherently damage `alexjungean.com`. Treat it as its own
search property: unique content, sitemap, canonical URLs, and Search Console setup.
Avoid duplicating portfolio case-study copy on the tool.

## Indexing plan

Production is indexable. `robots.txt` allows `/` and lists
`https://compress.alexjungean.com/sitemap.xml`. The sitemap contains `/`,
`/privacy`, and `/terms` only.

- `/` targets image compression intent without claiming unsupported file types.
- Any future format-specific page may describe only the implemented
  `JPEG → JPEG`, `PNG → PNG`, or `WebP → WebP` registry row after its browser,
  privacy, offline, and resource gates pass.
- Avoid thin pages that differ only by swapped format names.
- AVIF, SVG, animation, and format conversion must not receive indexable support pages.

## Required metadata

- Unique title and description matching implemented behavior.
- Canonical URL on indexable pages.
- Open Graph image and metadata that contain no user data.
- `robots.ts`, `sitemap.ts`, and JSON-LD only where schema claims are accurate.
- `llms.txt` may summarize public functionality; it must never include private routes/data.

## Content standards

- No invented usage statistics, reviews, performance numbers, or competitor claims.
- No “secure”, “private”, “encrypted”, “unlimited”, or “zero knowledge” claim without
  a precise definition and test evidence.
- Tool pages solve the query first; supporting copy follows the functional UI.
- Tool/content routes load only bundled same-origin assets and no analytics,
  telemetry, third-party script, remote codec, or upload client.
- Cross-link to `alexjungean.com` through the required footer and, when useful, a
  clearly labeled suite/about link.

## Tool-first content hierarchy

The compressor—not an introductory hero—is the first substantial content on
`/`. The H1, one-sentence privacy statement, and drop/picker belong in the
first viewport. Instructions and FAQ follow the tool and may use accessible
disclosures. No indexable page may advertise a numeric quality, size limit,
or format capability before its release evidence exists.
