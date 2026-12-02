# Verifying a big refactor against production

How the Solid 2 migration was signed off (Nov 2026). Use it for framework upgrades, build-pipeline changes or anything that touches every page.

1. **Generated files**: `sitemap.xml`, `robots.txt`, `llms.txt` must be byte-identical to prod.
2. **HTML diff per page** (sitemap pages + 404 + all redirect stubs): parse both HTMLs with cheerio and compare title, meta, canonical/hreflang, parsed JSON-LD, headings, visible text, links, images, ids and element counts — after stripping the `/m-tynki-beta` prefix and asset hashes. Compare a **local `BASE_PATH=/` build** against prod too, since beta is always `noindex`.
3. **Rendering**: render each page in Playwright (desktop 1366, mobile 390, dark) with `reducedMotion: "reduce"`, scroll through, then check for page errors, failed requests, broken images, `.reveal` elements still hidden, and pixel-diff full-page screenshots against prod (stub the Google Maps iframe).
4. **Links**: collect every `a[href]`, dedupe, click one real instance of each (open the mobile flyout, or use focus+Enter for off-screen links like the skip link) and check URL, full reload, `h1` and the anchor target in view.

Notes:
- Facebook answers 400 to non-browser fetches but loads fine in a browser.
- To catch 301s locally, serve `dist/client` with a tiny server that 301s directories without a slash, like GitHub Pages does.
- This VM is small: run builds and Playwright through the `memory-watchdog` guard, one at a time.
