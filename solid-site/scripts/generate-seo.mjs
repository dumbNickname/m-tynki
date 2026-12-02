#!/usr/bin/env node
/**
 * Generates sitemap.xml, robots.txt, and llms.txt into public/
 * Run after adding new routes/posts: node scripts/generate-seo.mjs
 * Also runs automatically as part of `npm run build`.
 */

import { readFileSync, writeFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");
const read = (rel) => JSON.parse(readFileSync(resolve(root, rel), "utf-8"));

const site = read("src/data/site.json");
const posts = read("src/data/posts.json");
const navigation = read("src/data/navigation.json");

// site.description is hand-written copy that quotes the Google rating and the
// phone number. Fail the build if those quotes drift from the source fields.
{
  const ratingQuote = site.description.match(/(\d[,.]\d)★ w (\d+) opini/);
  if (ratingQuote && (ratingQuote[1] !== site.googleRating || Number(ratingQuote[2]) !== site.googleReviewCount)) {
    throw new Error(
      `site.json description quotes "${ratingQuote[1]}★ w ${ratingQuote[2]}" but googleRating/googleReviewCount are ` +
        `${site.googleRating}/${site.googleReviewCount} — update the description text.`,
    );
  }
  const phoneQuote = site.description.match(/\d{3} \d{3} \d{3}/);
  if (phoneQuote && phoneQuote[0] !== site.phone.replace(/^\+48\s*/, "")) {
    throw new Error(`site.json description quotes phone "${phoneQuote[0]}" but site.phone is "${site.phone}".`);
  }
}

const SITE_URL = site.url;
const TODAY = new Date().toISOString().slice(0, 10);

// Mirror of solid-site/src/utils/url.ts withTrailingSlash() — kept as a
// duplicate because this is a Node ESM build script and importing the .ts
// utility through tsx is overkill. If the rule changes, update both.
const withTrailingSlash = (path) => {
  if (!path) return path;
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  if (path.startsWith("mailto:") || path.startsWith("tel:")) return path;
  const cut = path.search(/[?#]/);
  const pathname = cut === -1 ? path : path.slice(0, cut);
  const rest = cut === -1 ? "" : path.slice(cut);
  if (!pathname || pathname === "/" || pathname.endsWith("/")) return path;
  return pathname + "/" + rest;
};

const pages = [
  { loc: "/", priority: "1.0", lastmod: "2026-11-06" },
  { loc: "/kontakt", priority: "0.8", lastmod: "2023-09-04" },
  { loc: "/realizacje", priority: "0.8", lastmod: "2023-08-25" },
  { loc: "/galeria", priority: "0.7", lastmod: "2026-11-06" },
  { loc: "/tynki-ze-szlichta-pod-malowanie", priority: "0.9", lastmod: "2026-11-06" },
  { loc: "/malowanie-tynku-gipsowego", priority: "0.8", lastmod: "2026-11-06" },
  { loc: "/o-nas", priority: "0.7", lastmod: "2026-11-04" },
  { loc: "/polityka-prywatnosci", priority: "0.3", lastmod: "2026-12-02" },
];

const postEntries = posts.map((p) => ({
  loc: `/realizacje/${p.slug}`,
  lastmod: p.date,
  priority: "0.6",
}));

const categoryEntries = navigation.categories
  .filter((c) => c.slug !== "wszystkie")
  .map((c) => ({
    loc: c.href,
    priority: "0.5",
    lastmod: "2023-09-04",
  }));

const allEntries = [...pages, ...postEntries, ...categoryEntries];

// --- sitemap.xml ---
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allEntries
  .map(
    (e) => `  <url>
    <loc>${SITE_URL}${withTrailingSlash(e.loc)}</loc>
    <lastmod>${e.lastmod || TODAY}</lastmod>
    <priority>${e.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;

writeFileSync(resolve(root, "public/sitemap.xml"), sitemapXml);
console.log(`sitemap.xml: ${allEntries.length} URLs`);

// --- robots.txt ---
// AI crawler policy: implicit allow-all is fine for an SMB seeking AI-search
// visibility, but documenting the policy with explicit Allow rules prevents
// future maintainers from reflexively blocking these crawlers. If at some
// point you want to block training-only use while keeping search visibility,
// flip the rule for that specific crawler from `Allow: /` to `Disallow: /`.
const robotsTxt = `User-agent: *
Disallow:

# AI / LLM crawlers — explicit allow (currently the desired policy)
User-agent: GPTBot
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Applebot-Extended
Allow: /

User-agent: CCBot
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;

writeFileSync(resolve(root, "public/robots.txt"), robotsTxt);
console.log("robots.txt: generated");

// --- llms.txt ---
// Format per https://llmstxt.org/ : an H1 (project name), a blockquote summary,
// optional free-form Markdown, then H2 sections whose contents are *lists of
// links* in the form `- [name](url): optional notes`. Bare URLs are NOT valid
// file-list items — every link must be a Markdown hyperlink.
const url = (loc) => `${SITE_URL}${withTrailingSlash(loc)}`;

const mainPageMeta = {
  "/": "Strona główna",
  "/kontakt": "Kontakt",
  "/realizacje": "Realizacje",
  "/galeria": "Galeria",
  "/tynki-ze-szlichta-pod-malowanie": "Tynki ze szlichtą pod malowanie",
  "/o-nas": "O nas — tynkarz Jarosław Makarewicz",
  "/malowanie-tynku-gipsowego": "Malowanie tynku gipsowego — poradnik (kiedy malować, grunt, farba, odbiór tynku)",
  "/polityka-prywatnosci": "Polityka prywatności",
};

const mainLinks = pages
  .map((p) => `- [${mainPageMeta[p.loc] || p.loc}](${url(p.loc)})`)
  .join("\n");

const realizacjeLinks = posts
  .map((p) => `- [${p.title}](${url(`/realizacje/${p.slug}`)}): ${p.location}, ${p.date}`)
  .join("\n");

const categoryLinks = categoryEntries
  .map((e) => {
    const cat = navigation.categories.find((c) => c.href === e.loc);
    return `- [${cat ? cat.label : e.loc}](${url(e.loc)})`;
  })
  .join("\n");

const socialLinks = [
  `- [Facebook](${site.facebookUrl})`,
  `- [Instagram](${site.instagramUrl})`,
  `- [Opinie Google (${site.googleRating}/5, ${site.googleReviewCount} opinie)](${site.googleReviewsListUrl})`,
].join("\n");

const llmsTxt = `# ${site.name}

> ${site.description}

Firma tynkarska M-TYNK działa we Wrocławiu i okolicach; doświadczenie w tynkowaniu od 1999 roku. Specjalizuje się w tynkach maszynowych gipsowych ze szlichtą wygładzającą pod malowanie, gładzi natryskowej, zabudowach z płyt gipsowo-kartonowych oraz natryskowym malowaniu ścian.

Właściciel: ${site.owner.name} — tynkarz od ${site.owner.careerStart} roku, z doświadczeniem z Polski, Litwy, Niemiec i Szwajcarii (to w Niemczech poznał metodę tynkowania ze szlichtą). Od około 12 lat mieszka i pracuje we Wrocławiu.

- Firma: ${site.legalName}, działalność zarejestrowana w CEIDG od ${site.foundingDate}
- NIP: ${site.nip}, REGON: ${site.regon}
- Lokalizacja: ${site.address}
- Telefon: ${site.phone}
- E-mail: ${site.email}

## Strony główne

${mainLinks}

## Realizacje

${realizacjeLinks}

## Kategorie realizacji

${categoryLinks}

## Media społecznościowe

${socialLinks}
`;

writeFileSync(resolve(root, "public/llms.txt"), llmsTxt);
console.log("llms.txt: generated");
