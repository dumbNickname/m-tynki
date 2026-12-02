# M-TYNK Wrocław — Website

Website for [M-TYNK](https://wroclawtynki.pl), a plastering company in Wrocław, Poland.

Built with **Solid 2** on plain **Vite** (no SolidStart) and deployed as a **static site** (SSG): every page is prerendered to its own HTML file. See `../AGENTS.md` for the rules and `../docs/` for the full architecture notes.

## Quick Start

```bash
cd solid-site
pnpm install
pnpm dev
```

Opens a local dev server with hot reload.

## Build & Preview

```bash
pnpm build      # generates static site → dist/client/ (also sitemap, robots.txt, llms.txt, redirect stubs)
pnpm preview    # serves the built site locally
```

## Checks

```bash
pnpm typecheck  # TypeScript strict-mode check (tsc --noEmit)
```

No linter or test runner is configured yet.

## Project Structure

```
solid-site/
├── public/images/       # Static images (logos, gallery, uploads)
├── src/
│   ├── components/      # Reusable UI components (Header, Footer, Gallery, etc.)
│   ├── data/            # JSON data files (posts, navigation, site config)
│   ├── routes/          # File-based pages (/, /kontakt, /realizacje, …)
│   └── styles/          # global.css (variables, reset, shared utilities)
├── scripts/             # build helpers (SEO files, CSS inlining, redirects, link guard)
└── vite.config.ts       # Vite + Solid config; the prerendered page list is derived here
```

Styles use **CSS Modules** (`.module.css` files co-located with components). The global CSS file contains only design tokens, resets, and shared utility classes.

## Adding Content

**New blog post:** add an entry to `src/data/posts.json`, put images in `public/images/uploads/` and run `python3 scripts/generate-thumbs.py`. The page is prerendered automatically.

**New page:** create a route in `src/routes/` (static routes are prerendered automatically) and optionally add it to `src/data/navigation.json`. Link to internal pages with `NavLink` (`href="/kontakt"`), never a plain `<a>` — it adds the base path and the trailing slash, and the build fails otherwise.
