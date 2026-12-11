# Amarjeet Abdar — The Operator's Studio

Static portfolio. Vite + React + TypeScript + React Router, plain CSS with design tokens. No backend, CMS, forms, analytics or third-party runtime services. Fonts are self-hosted via `@fontsource`.

## Commands

```
npm install
npm run dev        # local dev server
npm run build      # type-check + production build -> dist/
npm run preview    # serve dist/ locally
```

Build output: `site/dist/`.

## Routes

`/` · `/work/indo-metaforge` · `/work/indo-metaforge/strategic-market-entry` (flagship) · `/work/indo-metaforge/manufacturing-website` · `/work/indo-metaforge/inventory-management` · `/work/webonacci` · `/work/founders-find` · `/work/founders-find/{the-first-monday | the-fork | the-monday-memo}`

## Structure

- `src/pages` route components · `src/components` shared UI (header, footer, chapter rail, deck viewer, callouts)
- `src/diagrams` original SVG/HTML diagrams: opportunity map, capability gaps, competitive lens, roadmap
- `src/data` site facts (`site.ts`) and the three simulations (`simulations.ts`)
- `src/styles` tokens/base, components, pages
- `public/assets` approved portrait, Webonacci logo and historical screenshots (unmodified)
- `public/evidence` the original 14-slide PPTX (unmodified, SHA-256 `25e02196…db054`) and slide renders exported from it

## Deferred assets (see `PENDING_ASSETS.md`)

- Prototype walkthrough recording: set `walkthrough` in `src/data/site.ts`. Until then nothing is rendered.
- Spoilt Brrat historical screenshot, AI Job Discovery report, Manufacturing Website URL.

## Deployment

**Not deployed.** `vercel.json` (SPA rewrite, security and cache headers) and `public/_redirects` (Netlify) are included. For Vercel: import the repo with root directory `site`, framework Vite; no environment variables are needed. Add a canonical URL, `og:image` and a sitemap once the domain is known.
