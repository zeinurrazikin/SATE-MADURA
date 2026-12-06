# AGENTS.md — Sate Madura Tegaldlimo

Single-page static landing page for a sate restaurant in Tegaldlimo, Banyuwangi.
No build step, no package.json, no framework, no tests. Deploy = upload repo root to
Cloudflare Pages (build command empty, output directory `/`).

## Current state

`index.html` plus `assets/css`, `assets/js`, and `assets/img` build the full landing page.
Do not invent a bundler, dev server, or `package.json`. Verify by opening `index.html` in a
browser or serving the folder statically.

Food photos live in `assets/img/` as webp with lowercase hyphenated names. Favicons come from
`assets/img/logo.webp` (2048×2048): `favicon-32.png` and `apple-touch-icon.png` are cropped to the
yellow mark. Regenerate both if the logo changes; `index.html` links only the PNGs.

## Source of truth

- `PRD.md` — authoritative for all content: section order, menu text, Indonesian copy,
  WhatsApp flows, acceptance criteria. Read it before writing any user-facing text.
- `DESIGN.md` — visual system only (color, type, spacing, radius, flat elevation).
  It is a style reference scraped from the Limón site, so its brand strings are wrong here:
  ignore "LIMÓN", the English nav (`HOME MENU ...`), "ORDER NOW", and its food descriptions.
- `assets/css/variables.css` — canonical tokens as `:root` variables. Link this file directly.
- `docs/tokens.json` — raw extraction provenance. Informational only; do not hand-edit.
- `assets/css/style.css` — layout and components; uses only `variables.css` tokens.

## Hard rules

- WhatsApp number is `6282232722066` (`https://wa.me/6282232722066?text=...`). Per-button
  message templates are in PRD §4.2; use them verbatim and encode them. All WA links need
  `target="_blank" rel="noopener noreferrer"`. Keep the number and Maps URL in one `CONFIG`
  object at the top of `assets/js/script.js`.
- Maps link is the warung's pin, `https://maps.app.goo.gl/mvhoPVJVBwhurYvQ9` (next to HALO
  KOMPUTER, Tegaldlimo). Use it instead of a generic search query.
- Lemon Zest `#f7ea48` fills only on the dark `#1d0b0d` canvas. On Warm Cream `#fcf9f0`
  surfaces, ordering actions are ghost links in Forest Ink `#103b15`.
- Radii: cards `0px`, buttons/inputs `1px`, only the floating WhatsApp button `40px`.
  No `box-shadow`, gradients, or glows anywhere.
- Prices are plain text on the menu cards (`Rp15.000`). No cart, checkout, backend, or admin.
- Primary WhatsApp action is the header `CHAT WA` button. The hero CTA points to the menu, not
  WhatsApp. Do not add per-card WhatsApp links back.
- Indonesian copy. Keep it Indonesian.
- Placeholder food images are acceptable while real photos are pending; keep the URLs easy
  to swap.

## Gotchas

- `--element-gap` was `15-20px`, which is invalid CSS. It is now `16px`. Never reintroduce
  range values in a CSS custom property.
- `VenusCom` is a commercial font and is not on any CDN. `assets/css/variables.css` already
  starts `--font-venuscom` with `'Plus Jakarta Sans'`; `index.html` loads weights 300–700
  from Google Fonts. Keep the token name — other tokens depend on it.
- The site used to be a Tailwind v4 `@theme` export; `theme.css` was deleted because it needs
  a build step. Do not reintroduce `@theme` or a build pipeline.
- `README.md` is UTF-16LE with a BOM and only contains `SATE-MADURA`. Some tools report it
  as binary. Do not rewrite it just to "fix" the encoding.
- Layout must have no horizontal scroll at 360px and 1280px, the two widths named in PRD §7.

## Verify

No lint or test command exists. Before finishing: check every WA link and its encoded text,
check contrast/radius rules above, check mobile at 360px, and confirm the browser console is
clean.
