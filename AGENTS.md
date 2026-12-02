# AGENTS.md — M-TYNK Wrocław Website

Website of M-TYNK, a plastering company in Wrocław, Poland. Live domain: `wroclawtynki.pl`. All user-facing content is in **Polish (pl-PL)**.

The only app is `solid-site/`: **Solid 2 on plain Vite 8** (no SolidStart), prerendered to a **static site** (`dist/client/`), data from JSON files in `src/data/` (no CMS, no API). Styling: CSS Modules + `src/styles/global.css`. TypeScript strict. pnpm.

## Commands

```bash
cd solid-site
pnpm install       # Install dependencies (run from repo root or solid-site/)
pnpm dev           # Development server (vite, port 3000)
pnpm build         # SSG → dist/client/ (also regenerates sitemap.xml, robots.txt, llms.txt, inlines CSS, writes redirect stubs)
pnpm preview       # Preview built site
pnpm typecheck     # tsc --noEmit
```

No lint or test commands. After TypeScript changes run `pnpm typecheck`; to verify pages, run `pnpm build` — it **fails** on a link to a page that doesn't exist, on any page answering ≥ 400, and on raw internal `<a>` links. This VM is small: run builds through the `memory-watchdog` guard.

## Docs — read the one that matches your task

| File | Read before… |
|---|---|
| [docs/architecture.md](docs/architecture.md) | touching `vite.config.ts`, router, `Document.tsx`, `client-setup.ts`, `NavLink`, build scripts, adding a route; Solid 2 gotchas; base path, trailing slashes, 404 |
| [docs/content.md](docs/content.md) | editing `src/data/*.json`, adding a realizacja/page, adding images/thumbnails |
| [docs/ui.md](docs/ui.md) | CSS, dark theme, homepage layout, gallery/menu dialogs, reviews rail, cookie banner, motion |
| [docs/seo.md](docs/seo.md) | `SeoHead`, titles/descriptions, JSON-LD, redirects, and any SEO/security proposal (rejected ideas live there) |
| [docs/verification.md](docs/verification.md) | signing off a big refactor against production |
| `cook/NOTES.md` | open questions for the owner (add new ones there) |
| `audit-output/reports/` | past SEO audits and strategy notes |

## Hard rules (break things silently if ignored)

- **Links**: internal links use `NavLink` (never raw `<a href="/…">`, never `<A>` from the router). The site uses **full-reload navigation on purpose** (`client-setup.ts`, router `explicitLinks: true`) — don't remove it or switch on client-side routing.
- **Generated files — don't edit**: `file-routes.d.ts`, `public/sitemap.xml`, `robots.txt`, `llms.txt`, `src/data/image-sizes.json`, `public/images/thumbs/`, `medium/`. Don't add `src/entry-*.tsx`.
- **Solid 2**: ARIA states need strings (`aria-expanded={open() ? "true" : "false"}` — `false` removes the attribute); no module-level JSX (store `() => <p>…</p>`).
- **Dark theme tokens invert** (`--color-dark` turns light in dark mode) — never use them for an "always dark" surface. See docs/ui.md.
- **Owner's content**: reviews in `reviews.json` are verbatim — never edit wording. The owner's bio on `/o-nas` and other facts need his approval. Copy says "doświadczenie od 1999", never "firma od 1999" (company registered 2019). The mascot artwork is never redrawn.
- **Offer**: cementowo-wapienne tynki are **not** offered — never list them as a service (the flagship comparison section stays). **No town/location landing pages.** No `aggregateRating`/review JSON-LD.
- **Privacy**: no analytics, tracking or third-party scripts; the site sets no cookies. Adding any means updating `polityka-prywatnosci.tsx` (and revisiting the CSP decision in docs/seo.md).
- **Accessibility**: decorative animations play once or on hover only; anything that auto-advances needs a pause button. Respect `prefers-reduced-motion`.

## Git remotes & deployment

| Remote   | URL                                                  | Purpose              |
|----------|------------------------------------------------------|----------------------|
| `beta`   | `https://github.com/dumbNickname/m-tynki-beta.git`  | Preview / staging    |
| `origin` | `https://github.com/dumbNickname/m-tynki.git`       | Production           |

**`beta` is the default push target** (`remote.pushDefault = beta`):

- `git push` → **beta** (GitHub Pages at `dumbNickname.github.io/m-tynki-beta`, built with `BASE_PATH=/m-tynki-beta`, always `noindex`)
- `git push origin` → **production** (`wroclawtynki.pl`, built with `BASE_PATH=/`)

`.github/workflows/deploy.yml` picks the base path from the repo name; how `BASE_PATH` flows through the app is in docs/architecture.md.

Typical workflow: change on `master` → `git push` → check beta → `git push origin`.

## Git conventions

- Commit messages in English
- Descriptive commit messages explaining the change purpose
