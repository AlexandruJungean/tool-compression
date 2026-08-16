# Branding and design system

The five products form a visually related **Jungean Tools** suite. The portfolio
at [alexjungean.com](https://alexjungean.com) is the source for the shared shell.

## Required tokens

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

The product accent is secondary. Navigation, typography, surfaces, footer, and
focus behavior must still be recognizably aligned with the portfolio.

## Typography

- Headings/display: **Clash Display**, weights 500 and 600.
- Body/UI: **Inter**, weights 400 and 600.
- Self-host the licensed `.woff2` files copied from the portfolio project.
- Use system fallbacks and `font-display: swap`.

## Visual rules

- Dark-first (`color-scheme: dark`).
- Rounded controls around `0.5rem`; avoid excessive pill styling.
- Subtle panels: `rgba(255,255,255,0.03)`.
- Brand wash: `rgba(103,139,158,0.06)`.
- Clear focus rings, strong contrast, and visible errors.
- Motion is functional and honors `prefers-reduced-motion`.
- Avoid generic purple AI gradients, decorative dashboard clutter, and card grids
  where a single focused tool surface is clearer.

## Voice

Direct, calm, technical, and precise. Use sentence case. Explain limitations near
the relevant control. Never use fear-based privacy copy.

## Footer

The exact, non-optional implementation is defined in
[FOOTER-REQUIREMENT.md](FOOTER-REQUIREMENT.md).

## Progressive disclosure and visual hierarchy

The primary drop/picker occupies the visual emphasis of the first viewport.
**Advanced settings** uses an accessible disclosure below the primary
control, closed by default. Opening it must not navigate, replace results, or
hide the main action. Results progressively replace unused drop-zone space;
supporting content stays below. Do not use a full-screen marketing hero.
