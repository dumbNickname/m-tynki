import { Title, Meta, Link } from "@solidjs/meta";
import site from "~/data/site.json";
import imageSizes from "~/data/image-sizes.json";
import { basePath } from "~/utils/base";
import { useCurrentPath } from "~/utils/current-path";
import { withTrailingSlash } from "~/utils/url";

const DEFAULT_OG_IMAGE = "images/og-default.jpg";

interface BreadcrumbItem {
  name: string;
  href?: string;
}

interface FaqItem {
  question: string;
  answer: string;
}

interface ServiceInfo {
  name: string;
  serviceType?: string;
}

export interface VideoInfo {
  name: string;
  description: string;
  thumbnailUrl: string;
  contentUrl: string;
  uploadDate: string;
  duration: string;
}

interface SeoHeadProps {
  title?: string;
  /** Use `title` as the full <title> without appending the site name. */
  rawTitle?: boolean;
  description?: string;
  canonical?: string;
  /**
   * The page's own main (hero) image. Becomes og:image and the
   * primaryImageOfPage. Pages without one share the default image on social
   * media but claim no primaryImageOfPage.
   */
  ogImage?: string;
  ogType?: string;
  pageType?: "ContactPage" | "AboutPage" | "ImageGallery";
  datePublished?: string;
  dateModified?: string;
  breadcrumbs?: BreadcrumbItem[];
  faq?: FaqItem[];
  service?: ServiceInfo;
  aboutOwner?: boolean;
  video?: VideoInfo;
  /** For pages that must not be indexed (404). Also drops JSON-LD. */
  noindex?: boolean;
}

export default function SeoHead(props: SeoHeadProps) {
  const pageTitle = () => {
    if (!props.title) return site.title;
    return props.rawTitle ? props.title : `${props.title} - ${site.name}`;
  };
  // The beta site (served under a base path) must never be indexed.
  const robots = () =>
    basePath ? "noindex, nofollow"
    : props.noindex ? "noindex, follow"
    : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";
  const canonicalPath = () => props.canonical ? withTrailingSlash(props.canonical) : undefined;
  const currentPath = useCurrentPath();
  const ogImage = () => props.ogImage || DEFAULT_OG_IMAGE;
  const ogImageUrl = () => `${site.url}/${ogImage()}`;
  const ogImageSize = () => (imageSizes as Record<string, { width: number; height: number } | undefined>)[ogImage()];

  const jsonLd = () => {
    const graph: object[] = [];

    graph.push({
      "@type": ["Organization", "HomeAndConstructionBusiness"],
      "@id": `${site.url}/#organization`,
      name: site.name,
      alternateName: "M-TYNK",
      url: site.url,
      logo: {
        "@type": "ImageObject",
        url: `${site.url}/${site.logo}`,
      },
      image: `${site.url}/${site.logo}`,
      telephone: site.phone,
      email: site.email,
      priceRange: "$$",
      contactPoint: {
        "@type": "ContactPoint",
        telephone: site.phone,
        contactType: "customer service",
        areaServed: "PL",
        availableLanguage: "Polish",
      },
      address: {
        "@type": "PostalAddress",
        streetAddress: "Obornicka 77C/4A",
        addressLocality: "Wrocław",
        postalCode: "51-114",
        addressCountry: "PL",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 51.1403259,
        longitude: 17.0283809,
      },
      hasMap: "https://www.google.com/maps/place/?q=place_id:ChIJreagzIzpD0cRAlXgmSCeWFg",
      legalName: site.legalName,
      taxID: site.nip,
      vatID: `PL${site.nip}`,
      foundingDate: site.foundingDate,
      founder: { "@id": `${site.url}/#owner` },
      employee: { "@id": `${site.url}/#owner` },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "17:00",
      },
      areaServed: [
        { "@type": "City", name: "Wrocław" },
        { "@type": "AdministrativeArea", name: "Powiat wrocławski" },
        // Wrocław administrative districts (dzielnice)
        { "@type": "AdministrativeArea", name: "Krzyki" },
        { "@type": "AdministrativeArea", name: "Fabryczna" },
        { "@type": "AdministrativeArea", name: "Psie Pole" },
        { "@type": "AdministrativeArea", name: "Stare Miasto" },
        { "@type": "AdministrativeArea", name: "Śródmieście" },
        // Popular Wrocław neighborhoods (osiedla)
        { "@type": "Place", name: "Sępolno" },
        { "@type": "Place", name: "Biskupin" },
        { "@type": "Place", name: "Karłowice" },
        { "@type": "Place", name: "Różanka" },
        { "@type": "Place", name: "Maślice" },
        { "@type": "Place", name: "Kozanów" },
        { "@type": "Place", name: "Gądów Mały" },
        { "@type": "Place", name: "Muchobór Wielki" },
        { "@type": "Place", name: "Oporów" },
        { "@type": "Place", name: "Klecina" },
        { "@type": "Place", name: "Jagodno" },
        { "@type": "Place", name: "Brochów" },
        // Surrounding towns
        { "@type": "City", name: "Sobótka" },
        { "@type": "City", name: "Trzebnica" },
        { "@type": "City", name: "Oława" },
        { "@type": "City", name: "Długołęka" },
        { "@type": "City", name: "Miękinia" },
        { "@type": "City", name: "Domasław" },
        { "@type": "City", name: "Dobrzykowice" },
        { "@type": "City", name: "Lutynia" },
      ],
      sameAs: [
        site.facebookUrl,
        site.instagramUrl,
        "https://www.google.com/maps/place/?q=place_id:ChIJreagzIzpD0cRAlXgmSCeWFg",
        "https://maps.google.com/?cid=6366011936145954050",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Usługi tynkarskie",
        itemListElement: [
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Tynki gipsowe ze szlichtą wygładzającą pod malowanie" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Gładź natryskowa" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Tynki gipsowe" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Zabudowy z płyt karton-gipsowych" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Natryskowe malowanie ścian" } },
        ],
      },
    });

    graph.push({
      "@type": "Person",
      "@id": `${site.url}/#owner`,
      name: site.owner.name,
      jobTitle: site.owner.jobTitle,
      worksFor: { "@id": `${site.url}/#organization` },
      url: `${site.url}/o-nas/`,
      knowsAbout: site.owner.knowsAbout,
      knowsLanguage: "pl",
      homeLocation: { "@type": "City", name: "Wrocław" },
    });

    graph.push({
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      description: site.description,
      publisher: { "@id": `${site.url}/#organization` },
      inLanguage: "pl-PL",
    });

    const baseWebPageType = props.ogType === "article" ? "Article" : "WebPage";
    const webPage: Record<string, unknown> = {
      "@type": props.pageType ? [baseWebPageType, props.pageType] : baseWebPageType,
      "@id": canonicalPath() ? `${site.url}${canonicalPath()}` : site.url,
      url: canonicalPath() ? `${site.url}${canonicalPath()}` : site.url,
      name: pageTitle(),
      isPartOf: { "@id": `${site.url}/#website` },
      ...(props.ogType === "article"
        ? {
            headline: (props.title || site.title).slice(0, 110),
            author: { "@id": `${site.url}/#organization` },
            publisher: { "@id": `${site.url}/#organization` },
          }
        : props.aboutOwner
          ? { about: { "@id": `${site.url}/#owner` }, mainEntity: { "@id": `${site.url}/#owner` } }
          : { about: { "@id": `${site.url}/#organization` } }),
      inLanguage: "pl-PL",
    };

    if (props.description) {
      webPage.description = props.description;
    }
    if (props.datePublished) {
      webPage.datePublished = props.datePublished;
    }
    if (props.dateModified) {
      webPage.dateModified = props.dateModified;
    }
    const size = ogImageSize();
    if (props.ogImage && size) {
      const imageId = `${webPage["@id"]}#primaryimage`;
      webPage.image = [{ "@type": "ImageObject", "@id": imageId, url: ogImageUrl(), width: size.width, height: size.height }];
      webPage.primaryImageOfPage = { "@id": imageId };
    }

    graph.push(webPage);

    if (props.breadcrumbs && props.breadcrumbs.length > 0) {
      graph.push({
        "@type": "BreadcrumbList",
        "@id": `${canonicalPath() ? `${site.url}${canonicalPath()}` : site.url}#breadcrumb`,
        itemListElement: props.breadcrumbs.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.name,
          ...(item.href ? { item: `${site.url}${withTrailingSlash(item.href)}` } : {}),
        })),
      });
    }

    if (props.faq && props.faq.length > 0) {
      graph.push({
        "@type": "FAQPage",
        "@id": `${canonicalPath() ? `${site.url}${canonicalPath()}` : site.url}#faq`,
        mainEntity: props.faq.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      });
    }

    if (props.service) {
      graph.push({
        "@type": "Service",
        "@id": `${canonicalPath() ? `${site.url}${canonicalPath()}` : site.url}#service`,
        name: props.service.name,
        serviceType: props.service.serviceType || props.service.name,
        ...(props.description ? { description: props.description } : {}),
        provider: { "@id": `${site.url}/#organization` },
        areaServed: [
          { "@type": "City", name: "Wrocław" },
          { "@type": "AdministrativeArea", name: "Powiat wrocławski" },
        ],
        ...(canonicalPath() ? { url: `${site.url}${canonicalPath()}` } : {}),
      });
    }

    if (props.video) {
      graph.push({
        "@type": "VideoObject",
        "@id": `${canonicalPath() ? `${site.url}${canonicalPath()}` : site.url}#video`,
        name: props.video.name,
        description: props.video.description,
        thumbnailUrl: `${site.url}/${props.video.thumbnailUrl}`,
        contentUrl: `${site.url}/${props.video.contentUrl}`,
        uploadDate: props.video.uploadDate,
        duration: props.video.duration,
        inLanguage: "pl-PL",
        publisher: { "@id": `${site.url}/#organization` },
      });
    }

    return JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
  };

  return (
    <>
      <Title>{pageTitle()}</Title>
      <Meta name="robots" content={robots()} />
      {props.description && <Meta name="description" content={props.description} />}
      <Meta property="og:locale" content="pl_PL" />
      <Meta property="og:type" content={props.ogType || "website"} />
      <Meta property="og:title" content={pageTitle()} />
      {props.description && <Meta property="og:description" content={props.description} />}
      <Meta property="og:site_name" content={site.name} />
      <Meta property="og:image" content={ogImageUrl()} />
      <Meta property="og:image:alt" content={pageTitle()} />
      {ogImageSize() && <Meta property="og:image:width" content={String(ogImageSize()!.width)} />}
      {ogImageSize() && <Meta property="og:image:height" content={String(ogImageSize()!.height)} />}
      {canonicalPath() && (
        <>
          <Link rel="canonical" href={`${site.url}${canonicalPath()}`} />
          <Meta property="og:url" content={`${site.url}${canonicalPath()}`} />
        </>
      )}
      {/* View transitions wait until the page content is parsed (no fade into a half-built page).
          Absolute path: <base href> would point a bare "#content" at the homepage, and the
          browser ignores an expect link for another URL. */}
      <Link rel="expect" href={`${basePath}${withTrailingSlash(currentPath())}#content`} blocking="render" />
      <Meta name="twitter:card" content="summary_large_image" />
      <Meta name="twitter:title" content={pageTitle()} />
      {props.description && <Meta name="twitter:description" content={props.description} />}
      <Meta name="twitter:image" content={ogImageUrl()} />
      {props.dateModified && <Meta property="article:modified_time" content={props.dateModified} />}
      {canonicalPath() && <Link key="hreflang-pl" rel="alternate" hreflang="pl" href={`${site.url}${canonicalPath()}`} />}
      {canonicalPath() && <Link key="hreflang-x-default" rel="alternate" hreflang="x-default" href={`${site.url}${canonicalPath()}`} />}
      {!props.noindex && <script type="application/ld+json" innerHTML={jsonLd()} />}
    </>
  );
}
