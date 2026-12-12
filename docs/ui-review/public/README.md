# public.lovelaundry.lk UI review screenshots

Captured with Playwright (chromium) against the Vite dev server. Language
seeded via `localStorage['ll-lang']` (`en` / `sin`); page scrolled top-to-bottom
before capture so scroll-reveal sections render.

- Route: `/` (single-page landing)
- Widths: 360, 768, 1280 px · Languages: en, sin
- Layout: `<width>/<lang>/landing.png` (full page)

Audit result: no horizontal overflow, no page errors, `html lang` switches
correctly per language.

Regenerate:

```sh
npm run dev -- --port 5176
OUT_DIR=docs/ui-review/public node shoot-public.mjs
```
