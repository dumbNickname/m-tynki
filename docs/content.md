# Content — data files, adding posts and pages, images

Read this before editing anything in `src/data/`, adding a realizacja or page, or adding/replacing images.

## Data model (`src/data/`)

- **site.json**: Company info (name, phone, email, address, social URLs, logo paths) + registry data (`legalName`, `nip`, `regon`, `foundingDate` — verified against the MF VAT white list / CEIDG; business registered 2019-09-16, so site copy says "doświadczenie od 1999", never "firma od 1999") + `owner` (name, jobTitle, careerStart, knowsAbout) — feeds the sitewide `Person` JSON-LD (`#owner`, linked as `Organization.employee`), `/o-nas`, and llms.txt. The owner's bio text on `/o-nas` is his own story, lightly edited — get his approval before changing facts.
- **site.json → googleRating / googleRatingValue / googleReviewCount / googleRatingCheckedAt**: Overall Google rating shown on the site (homepage stats, reviews badge, flagship page, contact page, llms.txt). Update manually when the Google profile changes; bump `googleRatingCheckedAt`. `site.description` quotes the rating, review count and phone as plain text — `generate-seo.mjs` fails the build if those quotes drift, so update the description in the same edit. `googleReviewsListUrl` opens the real Google listing — every review block must link there.
- **navigation.json**: Main nav links (6 items), footer links (anchor links to flagship page sections), category definitions (slug + label). Category `"wszystkie"` means "all" — shows all posts without filtering.
- **posts.json**: Array of post objects with: slug, title, date, categories[], thumbnail, excerpt, metaDescription (optional, ≤155 chars, used for the meta description instead of excerpt), description (HTML), executor, duration, area, location, gallery[]
- **gallery.json**: Array of image paths for the gallery page
- **reviews.json**: Array of review objects with: name (first name + surname initial, or the reviewer's nickname), year, text (verbatim), stars. Hand-picked from the Google Business Profile — copy text verbatim, never edit wording.
- **videos.json**: Self-hosted videos (used with `VideoObject` JSON-LD)
- **image-sizes.json**: Generated — don't edit (see [seo.md](seo.md#page-images--primaryimageofpage))

Image paths in JSON start with `/images/` and are served from `public/images/`.

## Adding content

**New realizacja (post):**
1. Add entry to `src/data/posts.json`
2. Add images to `public/images/uploads/`
3. Run `python3 scripts/generate-thumbs.py` to create thumbnails
(The page is prerendered automatically — `vite.config.ts` reads `posts.json`.)

**New page:**
1. Create route file in `src/routes/`
2. Use `Layout`, `SeoHead`, `PageHeader` components
3. Static routes are prerendered automatically; a new dynamic (`[param]`) route needs its pages added in `vite.config.ts`
4. Add navigation entry to `src/data/navigation.json` if needed

## Images

- **Thumbnails**: Gallery grid and PostCard listings use 400px-wide JPEG thumbnails from `public/images/thumbs/`. Full-res images load only in the lightbox. Run `python3 scripts/generate-thumbs.py` after adding new images. The `toThumb()` utility in `src/utils/images.ts` converts image paths to their thumbnail equivalents.
- **Medium variants**: Post card images (`posts.json → thumbnail`) also get an 800px variant in `public/images/medium/` (`toMedium()`), used by `PostCard`'s srcset — never put the full-size original in a card srcset.
- **Variant names**: `.jpg` sources keep their name; any other extension is folded into the name (`wyr.png` → `wyr-png.jpg`) so `wyr.png` and `wyr.jpg` can't overwrite each other's thumbnail. `toVariant()` (TS) and `to_variant_path()` (Python) must stay identical.
- **Lazy loading**: All below-the-fold `<img>` tags use native `loading="lazy"`. Header logos and hero image are intentionally eager (above the fold, hero uses `fetchpriority="high"`).
- Do not add a sitewide `<link rel="preload">` for page-specific images in `Document.tsx` — the shell is shared by every page.
- Photos still needed from the owner: `cook/PHOTOS-NEEDED.md`.
