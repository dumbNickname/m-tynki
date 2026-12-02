# UI — styling, components, motion

Read this before changing CSS, the homepage layout, or interactive components (gallery, menu, reviews, theme toggle, cookie banner, animations).

## CSS architecture

- CSS Modules (`.module.css` files co-located with components and routes); each module contains its own media queries
- `src/styles/global.css` contains only CSS custom properties, reset/normalize, typography, and shared utility classes (`container`, `section`, `grid-2`, `grid-3`, `btn-*`, `text-center`, `divider`)
- CSS custom properties on `:root` for colors, fonts, spacing, shadows; `--font-body` and `--font-heading` both resolve to the same system font stack
- Dark theme via `[data-theme="dark"]` in `global.css` overriding the `:root` color variables
- Responsive breakpoints: 1024px (tablet), 768px (mobile)
- TypeScript declarations for CSS modules come from `vite/client` (referenced in `src/vite-env.d.ts`)

## Dark theme

- Controlled via `data-theme="light|dark"` on `<html>` plus `<meta name="color-scheme">` (`light dark` = follow the OS, `light`/`dark` = user override). An inline script in `Document.tsx` reads `localStorage("mtynk_theme")` before paint to prevent flash; CSS `color-scheme` follows `data-theme` so native UI matches.
- `localStorage` only holds an explicit override: ThemeToggle stores the opposite of the OS scheme and **removes** the key when the user toggles back to what the OS uses (never store a value just because it's the current state). Both toggle instances share one signal and follow OS changes / other tabs (`storage` event).
- **Color tokens invert** (`--color-dark`, `--color-white`, `--color-text`, etc.) — they swap meaning between light and dark mode. Using `var(--color-dark)` as a background for an always-dark element makes it go *white* in dark mode. If you need an always-dark surface, hardcode the hex (e.g. `#14171c`) and provide an explicit `[data-theme="dark"]` override. We tried an always-dark homepage featured card once and reverted — it read as a forgotten dark accident on the light page. The featured service card is now solid brand green (`#2e6b3b`, `#1f3d28` in dark mode) with white text — a deliberate brand surface, not a theme token.

## Homepage order

Photo hero (left-aligned H1, Ken Burns + text rise), intro with stats, "Co daje szlichta na tynku gipsowym?" before/after slider (`PlasterCompare`), latest 3 realizacje, reviews rail, "Śledź nas" (`SocialFollow`: big brand-coloured Facebook / Instagram / Galeria cards — the owner wants social links big and easy to reach; FB/IG buttons are also in the mobile flyout), services ("Tynki maszynowe i wykończenie — co robimy na budowie": full-width featured card + 3×2 icon cards + call strip), numbered timeline, `#o-nas` section (owner photo slot (`PhotoPending` placeholder until the owner sends a real portrait) on a plaster panel + "Jak podchodzimy do pracy" with `MascotBadge`), CTA band.

All service cards link to the ONE flagship page (`/tynki-ze-szlichta-pod-malowanie`) with section anchors — there are NO separate /uslugi/* pages anymore.

**Timeline**: the "Co się dzieje na budowie" section is an `<ol>` with numbered dots on a vertical rail (`.timeline::before` track + `::after` fill). The rail relies on consistent spacing — don't add `margin` between timeline items (use `padding`).

## Dialogs (gallery lightbox, mobile menu)

- The Gallery component manages its own lightbox state. Opening/closing morphs thumbnail ↔ full photo via the View Transitions API (`view-transition-name: gallery-photo`); it falls back to the plain lightbox when unsupported, under `prefers-reduced-motion`, or if the full image doesn't decode within 250 ms.
- Both the lightbox and the mobile flyout menu (`Header.tsx`) are native modal `<dialog>`s opened with `showModal()` — the browser provides focus trapping, background inertness, Esc/back-gesture dismissal and focus return. Don't add `role="dialog"`, `aria-modal`, JS focus traps or `body { overflow: hidden }` scroll locks; scroll chaining is stopped with `overscroll-behavior: contain` on the dialog and its `::backdrop`. A closed dialog is `display: none`, so its links never become invisible tab stops.

## Reviews

- Static data from `reviews.json` — no TrustIndex or third-party widget scripts. Always links to the real Google listing (`site.googleReviewsListUrl`) and to the "write a review" link (`site.googleReviewUrl`). No review JSON-LD (see [seo.md](seo.md#no-review-markup)).
- Horizontal scroll-snap rail (prev/next buttons, `aria-disabled` at the ends so focus isn't dropped). Autoplay advances one card every 4 s, never starts under `prefers-reduced-motion`, stops for good when the visitor scrolls/focuses the rail, and has a pause/play button (WCAG 2.2.2) — keep it.
- Reviews longer than 380 chars are cut at the last space before 340 chars ("…" + "Pokaż całą opinię"). The rest stays in the HTML in a `hidden="until-found"` span, so find-in-page and Google's text-fragment links reveal it (`beforematch`; a reveal that happens before hydration is picked up in `onSettled`). That span must be `display: block` while hidden — `until-found` works through `content-visibility`, which inline boxes ignore.
- Carousel semantics: the rail is `aria-roledescription="karuzela"`, each card a `role="group"` slide labelled "N z 15", and a visually hidden `role="status"` says which reviews are in view after a prev/next press (never during autoplay).

## Cookie banner and privacy

- `CookieBanner.tsx` is a self-hosted privacy notice (a labelled `region`, not an alert), dismissal stored in `localStorage("mtynk_cookies_accepted")`. It must stay one short row on phones (≤ 15% of a 360×640 screen). No third-party cookie scripts (CookieYes was removed). The site sets no cookies — only uses localStorage for theme preference and the dismissed notice.
- The only third-party content is the Google Maps iframe on `/kontakt` (measured 2026-12: it sets no cookies in Chrome, but Google gets the visitor's IP and loads Google Fonts). The privacy policy has a "Mapa Google" section for it — keep it in sync if the embed changes.
- **No analytics/tracking**: no Google Analytics, Facebook Pixel, or any third-party tracking scripts. The privacy policy (`polityka-prywatnosci.tsx`) reflects this — update it if analytics are added.

## Navigation and page chrome

- Header links carry `aria-current` (`utils/current-path.ts`): `"page"` on the page itself, `"true"` anywhere inside its section (e.g. a realizacja under Realizacje). Desktop shows it as colour + underline, the flyout as colour + a left bar — both survive forced colours. The last breadcrumb in `PageHeader` is a link to the current page with `aria-current="page"`.
- Cross-page **view transitions** (global.css `@view-transition`, type `page`, reduced-motion gated): a 0.2 s cross-fade while the header stays put. The header is named `site-header` only under `:active-view-transition-type(page)` — named during the gallery's same-page photo morph it would be drawn over the lightbox. `SeoHead` render-blocks on `<link rel="expect" href="<this page's path>#content">`; it must be the page's own absolute path, because `<base href>` turns a bare `#content` into the homepage URL and the browser ignores expect links for other URLs. Testing tip: headless full Chrome 151 never paints after a cross-document transition (even on a two-line test page) — use the Playwright `chromium_headless_shell` build for anything involving navigation.
- **Text size**: `<meta name="text-scale" content="scale">` lets the phone's OS text size scale `1rem`. Never set a root `font-size` on `html`/`:root` (it would cancel that), and keep text sizes in `rem`/`em`.
- The painting guide's comparison table turns into one card per criterion at ≤ 640px (cells labelled from `data-label`); it has explicit ARIA table roles because `display: block` makes some browsers drop table semantics.

## Motion

- Below-the-fold reveals run in `src/utils/motion.ts` (called from `onSettled` in `App.tsx`): an IntersectionObserver adds `.is-in` + `.rv` to `.reveal` (fade-up, staggered per parent) and `.reveal-wipe` (photo wiped left→right over the wrapper background) elements and counts up `[data-count]` numbers. The reveals are CSS **animations** on `opacity`/`translate`/`scale`/`clip-path` (global.css), never transitions on `transform` — a global transition would override every component's own hover transitions. Items already on screen get only `.is-in` and don't animate.
- Scroll-linked effects are CSS scroll timelines with a small JS fallback for browsers without them (Firefox): hero parallax (`index.module.css` `heroDrift`, desktop pointers only; fallback `initParallax`), the "Przewiń do góry" button (`ScrollToTop`), the painting guide's paint roller (`PaintRoller`) and the `/o-nas` rail fill (a named view timeline with a zero-height inset on the 60% line). The `/o-nas` stage stamps use an IntersectionObserver, not per-frame measuring.
- **Minifier gotcha** (also hits transitions: it once moved `transition-behavior` before the `transition` shorthand, which resets it — hence the separate `@supports` block in `Header.module.css`): write scroll-driven animations as longhands (`animation-name`, `animation-timing-function`, `animation-fill-mode`, `animation-timeline`, …), never `animation:` + `animation-timeline:`. The CSS minifier folds the pair into one `animation:` shorthand with the timeline inside, which Chrome rejects — that silently disabled the paint roller and the homepage timeline until 2026-12. Check `getComputedStyle(el).animationName` in a browser after changing one.
- The hidden starting state exists only under `html.motion`, which the script sets after marking on-screen items as revealed — no-JS, crawlers and `prefers-reduced-motion` always get the finished page. `[data-count]` spans must contain the final value in the HTML.
- The homepage timeline rail fill is CSS scroll-driven (Chromium/Safari only, static elsewhere); its `@supports` must include `(animation-range: entry)` to skip partial implementations. The hero H1 animates transform only (no opacity) to stay an LCP candidate.
- `PlasterCompare` uses procedural SVG textures (`plaster-rough.svg`, `plaster-smooth.svg`, shown 1:1 with `object-fit: none`) as `<img>` and is labelled as an illustrative close-up — keep that caption, keep both halves at the same base colour, and keep the relief subtle (the owner: the real difference is subtle).
- Decorative loops (MascotBadge ring, PlasterCompare raking light, PhotoPending wink, 404 hint nudge) must not run endlessly on their own — WCAG 2.2.2 would then require a pause button: they play once (≤ ~5 s) or only while hovered.
- The mascot artwork (`mtynk-mascot-figure.*`) is cut unchanged from the owner's logo; do not redraw or alter it.
