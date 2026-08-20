# Branding and design system

The tools share a **Jungean Tools** shell. [alexjungean.com](https://alexjungean.com)
is the source for tokens, type, and footer.

## Tokens

| Token | Value | Purpose |
|---|---:|---|
| `--color-brand` | `#678b9e` | suite CTA, focus, links |
| `--color-brand-light` | `#8aacbb` | hover/highlight |
| `--background` | `#222222` | default page |
| `--background-deep` | `#181818` | hero/footer |
| `--text` | `#f1f4f4` | primary text |
| `--text-secondary` | `#bfbfbf` | supporting copy |
| `--text-muted` | `#9a9a9a` | metadata/hints (AA on the lifted tool surface) |
| `--error` | `#d66f6f` | validation/destructive state |
| `--product-accent` | `#2563EB` | restrained product-specific state |

The product accent is secondary. Navigation, type, surfaces, footer, and focus
must stay aligned with the portfolio.

## Typography

- Headings: **Clash Display** 500 and 600, self-hosted under `src/app/fonts/`.
- Body/UI: **Inter** 400 and 600, same directory.
- System fallbacks and `font-display: swap`.

## Visual rules

- Dark-first (`color-scheme: dark`).
- Rounded controls around `0.5rem`; avoid pill-heavy chrome.
- Subtle panels: `rgba(255,255,255,0.03)`. Brand wash: `rgba(103,139,158,0.06)`.
- Visible focus, strong contrast, visible errors.
- Motion is functional and honors `prefers-reduced-motion`.
- No generic purple AI gradients or marketing card grids on the tool surface.

The drop/picker owns the first viewport. **Advanced settings** is a closed
disclosure below it. Results replace unused drop-zone space; supporting copy
stays below.

## Voice

Direct, calm, technical, sentence case. Explain limits next to the control.
No fear-based privacy copy.

## Footer

Every public page, including the homepage tool surface and mobile, must show
exactly:

> Developed by [Alexandru Jungean](https://alexjungean.com)

Rules:

- Render it from the shared root-layout footer.
- The visible text is exactly `Developed by Alexandru Jungean`.
- The name links to `https://alexjungean.com`, `target="_blank"`,
  `rel="noopener noreferrer"`.
- Do not add `nofollow` or replace the link with plain text.
- If the UI is localized, the English phrase `Developed by` and the linked
  name/URL stay unchanged.

`SiteFooter` plus its component and e2e tests are the implementation of this
contract.
