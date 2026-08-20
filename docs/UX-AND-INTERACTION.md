# UX and interaction

The shortest path is **drop, pick, or paste images → automatic Smart
compression → download**. No marketing hero, format selector, settings wizard,
account wall, or extra start button.

## First viewport

```text
Site header with logo
H1 File Compression + by Alex Jungean
One-line browser-local privacy promise
Large drop zone / Add images
Smart mode badge + Advanced settings (collapsed)
Queue/results as soon as files are added
Supporting instructions and FAQ below the tool
```

The native file input is the keyboard and mobile source of truth. Drag/drop and
clipboard image files are enhancements. Pasted text or URLs are never fetched.

## Quick path

1. Focus **Add images** on load; Enter/Space opens the picker.
2. Validate each file locally (signature, declared metadata, full decode,
   still-image, capability, resource ceilings).
3. Start valid jobs automatically in Smart mode. Keep rejected files visible
   with actionable per-file errors.
4. Reveal each result as it completes. Show before/after bytes and reduction.
5. Offer per-file Download and **Download all** for successful outputs.

## Smart defaults

- Keep source format and original oriented dimensions.
- Apply orientation, strip metadata, preserve PNG/WebP alpha.
- Never upscale. Never fall back to another format or a server.
- Emit the candidate only when it is valid and strictly smaller; otherwise
  keep the original and report **Already optimized**.

Adopted encoder values (from browser measurements; evidence in
`docs/CURRENT-STATE.md`):

- JPEG quality `0.8`
- WebP quality `0.85`
- PNG: re-encode with the browser encoder; keep the original when the
  candidate is not strictly smaller

## Advanced settings

Closed by default. Expands in place with quality (where it applies), max
width/height with aspect ratio locked initially, and **Reset to Smart**.
Hide irrelevant controls. A change cancels stale work and regenerates
affected results only—no page refresh, no second start click. Values apply
when the field is committed, not on every keystroke.

## States

`idle → validating → processing → partial results → complete`

Per-file: `queued`, `processing`, `ready`, `already optimized`, `cancelled`,
or `error`. Remove releases only that file. Reset cancels all jobs, revokes
URLs, releases buffers/workers, and restores Smart mode.

## Mobile, keyboard, and performance

- Keep Add images and current results in the first viewport where practical.
- Minimum 44×44 CSS-pixel touch targets; progress is announced without
  stealing focus.
- Heavy work uses bounded same-origin workers. ZIP availability follows
  measured memory ceilings.
- Advanced disclosure and downloads are keyboard operable and honor
  `prefers-reduced-motion`.

## Acceptance

Zero extra clicks after valid input; Advanced closed initially; no network
during processing; no larger candidate replaces an original; settings
regenerate deterministically; 360×800 and keyboard paths complete; supporting
copy never precedes the tool.
