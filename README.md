# File Compression

Compress JPEG, PNG, and WebP images in the browser. Files are processed on your device and are never uploaded.

**Live:** <https://compress.alexjungean.com>

![File Compression](public/og.png)

## What it does

- Compresses `JPEG → JPEG`, `PNG → PNG`, and `WebP → WebP`. The format never changes.
- Processes several files in one batch.
- Downloads each result on its own or all of them as a ZIP built in the browser.
- Works without an account, with no analytics and no telemetry.

## How it works

```text
user files
-> MIME/extension + byte-signature + still-image validation
-> full local decode + orientation normalization
-> measured resource/capability gate
-> same-origin Web Worker
-> same-format encode + output signature verification
-> local download or client-created ZIP
```

- The byte signature and a successful full decode decide what a file is. A file whose declared type or
  extension disagrees with its bytes is rejected.
- Encoding runs in a bundled Web Worker that uses the browser's own encoders, so the page stays responsive.
- The output's MIME type, signature, and extension are verified before preview or download. If the browser
  falls back to another format, that is treated as an error.
- There is no database, auth, object storage, or upload endpoint behind the tool.

## Stack

Next.js App Router, TypeScript, and Tailwind CSS, exported as a static `out/` artifact and hosted on Netlify.
Tests use Vitest for units and components and Playwright with axe for end-to-end and accessibility checks.

## Run locally

Requires Node 22 or newer.

```bash
npm ci --ignore-scripts
npm run dev
```

Checks:

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm start
npm run test:e2e
npm run test:a11y
```

`npm start` serves the built `out/` artifact, not the Next.js dev server.

## Documentation

| Doc | What it covers |
|---|---|
| [Product spec](docs/PRODUCT-SPEC.md) | Format registry, rejection rules, routes |
| [Architecture](docs/ARCHITECTURE.md) | Runtime, privacy boundary, headers |
| [UX and interaction](docs/UX-AND-INTERACTION.md) | Tool-first flow, defaults, states |
| [Testing](docs/TESTING-AND-QUALITY.md) | Fixtures and required proofs |

## Limits

Still images only. Format conversion, animation, AVIF, SVG, PDF, and video are out of scope.

## Related tools

Part of a set of free browser tools listed at [alexjungean.com/tools](https://alexjungean.com/tools):

- [File Conversion](https://convert.alexjungean.com) ([source](https://github.com/AlexandruJungean/tool-conversion))
- [QR Generator](https://qr.alexjungean.com) ([source](https://github.com/AlexandruJungean/tool-qr-generator))
- [Password Generator](https://password.alexjungean.com) ([source](https://github.com/AlexandruJungean/tool-password-generator))
- [Internet Speed Test](https://speed.alexjungean.com) ([source](https://github.com/AlexandruJungean/tool-internet-speed))

## License

Proprietary. The source is public so it can be read and reviewed; copying, modifying, or reusing it needs
written permission. See [LICENSE](LICENSE).

Built by [Alexandru Jungean](https://alexjungean.com).
