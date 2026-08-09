# Product specification

## Product

**Working name:** Crushd
**Category:** Compression Tool
**Domain:** `https://compress.alexjungean.com`

A privacy-first image compressor whose free workflow runs entirely in the browser.

## User promise

> Compress files locally. Keep them private.

Copy must describe only behavior that is implemented and tested. Never invent
traffic, user counts, testimonials, security certifications, file limits, or guarantees.

## Primary users

- A visitor who needs the core task immediately without creating an account.
- A small business owner or developer who values a clean, understandable workflow.
- A mobile visitor who must complete the task without a desktop-only control.

## Required MVP behavior

1. Drop or select up to 20 JPEG, PNG, WebP, or AVIF images.
2. Compress in-browser without uploading source files.
3. Adjust quality and optional width/height while preserving aspect ratio.
4. Choose a supported output format and reprocess when settings change.
5. Preview before/after, bytes saved, and reduction percentage.
6. Download one result or all successful results as a ZIP.
7. Strip metadata by default while preserving correct visual orientation.

## Out of scope

- PDF and video compression in the first release.
- Accounts, billing, API keys, saved presets, or server-side queues.
- Claims of unlimited support for formats/codecs not verified in target browsers.

## UX principles

- The homepage is the tool; do not bury it below a generic marketing hero.
- One dominant action per state.
- Explain privacy at the point where users select sensitive data/files.
- Preserve user input through recoverable errors, but clear sensitive data when required.
- Show exact, actionable errors instead of generic “Something went wrong.”
- Do not require login for the MVP primary workflow.

## Required routes

- `/` — compressor, instructions, privacy statement, FAQ, and footer
- `/privacy` — exact client-side processing and analytics disclosure
- `/terms` — acceptable use and warranty limitations

## Completion criteria

- A network-level test confirms source file bytes never leave the browser.
- A mixed batch produces correct per-file success/error states.
- Changing quality or dimensions invalidates and regenerates prior results.
- ZIP contents match successful output names and formats.
- Keyboard-only and mobile users can complete the full workflow.
