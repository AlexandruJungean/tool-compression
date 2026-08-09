# Testing and quality

## Required scripts

```json
{
  "scripts": {
    "lint": "eslint .",
    "typecheck": "tsc --noEmit",
    "test": "vitest run",
    "test:e2e": "playwright test",
    "build": "next build"
  }
}
```

Install current stable tools through npm; the snippet defines command names, not versions.

## Test pyramid

- Unit: serializers, validators, token/crypto helpers, calculations, and registries.
- Component: inputs, errors, keyboard flow, result state, and footer contract.
- Integration: browser/server/storage/database boundaries with safe test fixtures.
- E2E: one happy path plus expired/invalid/failure behavior appropriate to the product.

## Product acceptance cases

- A network-level test confirms source file bytes never leave the browser.
- A mixed batch produces correct per-file success/error states.
- Changing quality or dimensions invalidates and regenerates prior results.
- ZIP contents match successful output names and formats.
- Keyboard-only and mobile users can complete the full workflow.

## Cross-project release checks

- Chromium, Firefox, and WebKit coverage for browser-dependent features.
- Mobile viewport and keyboard-only workflow.
- Automated accessibility scan plus manual focus/order review.
- No unexpected console errors, hydration errors, or failed network calls.
- Production build and Netlify preview succeed.
- Security headers and indexing directives match route sensitivity.
- Footer link contract passes.
