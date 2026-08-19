# UX and interaction contract

**Status:** normative; Phase 2 local keyboard/mobile and failure-path evidence is recorded

## Objective

The shortest path is: **drop, pick, or paste images → automatic Smart
compression → download**. The user must not cross a marketing hero, format
selector, settings wizard, account wall, or redundant start button.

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

The native file input is the keyboard/mobile source of truth. Drag/drop and
clipboard image files are enhancements. Pasted text or URLs are never fetched.

## Quick path

1. Focus **Add images** on load; Enter/Space opens the picker.
2. Drop/pick/paste files. Validate each locally by signature, declared metadata,
   full decode, still-image state, capability, and measured resource limits.
3. Start valid jobs automatically in Smart mode. Keep rejected files visible
   with actionable per-file errors.
4. Reveal each result as it completes. Show before/after bytes and reduction.
5. Offer per-file Download and **Download all** for successful outputs.

## Smart defaults

Smart mode is selected initially:

- preserve source format and original oriented dimensions;
- apply orientation to pixels, strip metadata, and preserve PNG/WebP alpha;
- choose format-specific encoder parameters from the Phase 0 fixture/browser
  benchmark, not from intuition;
- accept only a correctly signed/typed output that is smaller than the input;
- otherwise preserve the original and report **Already optimized**;
- never upscale and never fall back to another format or server.

Phase 0 compared candidate encoder settings on representative synthetic fixtures
and recorded size, mean channel error, browser support, duration, and heap
readings. Evidence is in `docs/CURRENT-STATE.md`.

Phase 1 adopted these Smart defaults:

- JPEG quality `0.8`
- WebP quality `0.85`
- PNG: re-encode with the browser encoder and keep the original when the
  candidate is not strictly smaller

Production is live on `https://compress.alexjungean.com`. Remaining open
gates are listed in `docs/CURRENT-STATE.md`.

## Progressive controls

**Advanced settings** is closed by default and expands in place:

- quality for formats/modes where it has defined behavior;
- maximum width/height with aspect ratio locked initially;
- **Reset to Smart**.

Hide irrelevant controls rather than showing unexplained disabled inputs. Changes
cancel stale work and regenerate affected results; they do not require a page
refresh or another start click.

## States

`idle → validating → processing → partial results → complete`

Per-file states are `queued`, `processing`, `ready`, `already optimized`,
`cancelled`, or `error`. Remove releases only that file. Reset cancels all jobs,
revokes URLs, releases buffers/workers, and restores Smart mode.

## Mobile, keyboard, and performance

- Keep Add images and current results inside the first viewport where practical.
- Minimum 44×44 CSS-pixel touch targets; progress is announced without stealing focus.
- Heavy codecs load same-origin after input or browser idle; work uses bounded workers.
- Batch concurrency and ZIP availability follow measured memory ceilings.
- Advanced disclosure and all downloads are keyboard operable and respect reduced motion.

## Release acceptance

Zero extra clicks after valid input; Advanced closed initially; no network during
processing; no larger candidate replaces an original; settings regenerate
deterministically; 360×800 and keyboard paths complete; supporting copy never
precedes the tool.
