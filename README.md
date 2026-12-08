# Roozbeh Portfolio

A lightweight, responsive portfolio starter built with Astro and plain CSS.

## Requirements
- Node.js 20.3.0+ (recommended: current LTS)
- npm

## Run locally
```bash
npm install
npm run dev
```

Open the local URL printed by Astro.

## Production build
```bash
npm run build
npm run preview
```

The static site is generated in `dist/` and can be deployed to Cloudflare Pages, GitHub Pages, Netlify, or any static host.

## Languages
- English: `/` (`src/pages/index.astro`)
- Persian (RTL): `/fa/` (`src/pages/fa/index.astro`)
- Both pages render `src/layouts/Portfolio.astro` with copy from `src/data/content.ts`.

## Customize
- Edit copy, projects, modules and skills in `src/data/content.ts` (one block per language).
- Change colors, shadows, spacing, and responsive styles in `src/styles/global.css`.
- Replace the `RM` avatar tile with your own portrait when ready.
- Update the GitHub, LinkedIn, email, and product links before publishing.

## Notes
The module store section is currently a product showcase only. Checkout, licensing, protected downloads, and customer accounts should be added later with a backend or a trusted commerce provider.
