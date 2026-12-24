import { SITE_URL, SITE_NAME, DEFAULT_IMAGE, ORG_REF, WEBSITE_REF, organizationSchema, websiteSchema } from "./site";

const BRAND_SUFFIX = " | OS Travels";

/**
 * Pure function: page SEO props -> everything that belongs in <head>.
 * Used by the browser (<SEO/>) and by the build-time prerenderer, so the HTML
 * Google downloads and the DOM after JavaScript always agree.
 */
export function buildHead({
  title, description, image = DEFAULT_IMAGE, imageAlt, path = "/", type = "website",
  breadcrumbs = null, datePublished = null, dateModified = null, faqs = null,
  schema = null, pageType = "WebPage", noindex = false,
}) {
  const fullTitle = /OS Travels/.test(title) ? title : `${title}${BRAND_SUFFIX}`;
  const url = `${SITE_URL}${path}`;
  const ogImage = image.startsWith("http") ? image : `${SITE_URL}${image}`;
  const isArticle = type === "article";

  const metas = [
    ["name", "description", description],
    ["name", "robots", noindex ? "noindex, follow" : "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1"],
    ["property", "og:type", isArticle ? "article" : "website"],
    ["property", "og:site_name", SITE_NAME],
    ["property", "og:locale", "en_PK"],
    ["property", "og:title", fullTitle],
    ["property", "og:description", description],
    ["property", "og:url", url],
    ["property", "og:image", ogImage],
    ["property", "og:image:alt", imageAlt || title],
    ["property", "article:published_time", isArticle ? datePublished : null],
    ["property", "article:modified_time", isArticle ? dateModified || datePublished : null],
    ["name", "twitter:card", "summary_large_image"],
    ["name", "twitter:title", fullTitle],
    ["name", "twitter:description", description],
    ["name", "twitter:image", ogImage],
  ];

  if (noindex) return { title: fullTitle, metas, canonical: null, jsonLd: null };

  const page = {
    "@type": pageType,
    "@id": `${url}#webpage`,
    url,
    name: fullTitle,
    description,
    inLanguage: "en-PK",
    isPartOf: WEBSITE_REF,
    about: ORG_REF,
    primaryImageOfPage: { "@type": "ImageObject", url: ogImage },
    ...(dateModified ? { dateModified } : {}),
  };
  const graph = [organizationSchema, websiteSchema, page];

  if (breadcrumbs?.length) {
    page.breadcrumb = { "@id": `${url}#breadcrumb` };
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: breadcrumbs.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c.name,
        item: c.url ? `${SITE_URL}${c.url}` : url,
      })),
    });
  }
  if (isArticle) {
    graph.push({
      "@type": "BlogPosting",
      "@id": `${url}#article`,
      headline: title,
      description,
      image: ogImage,
      datePublished,
      dateModified: dateModified || datePublished,
      author: ORG_REF,
      publisher: ORG_REF,
      mainEntityOfPage: { "@id": `${url}#webpage` },
      inLanguage: "en-PK",
    });
  }
  if (faqs?.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }
  if (schema) graph.push(...[].concat(schema));

  return { title: fullTitle, metas, canonical: url, jsonLd: { "@context": "https://schema.org", "@graph": graph } };
}

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
export const safeJson = (data) => JSON.stringify(data).replace(/</g, "\\u003c");

export function headToHtml(head) {
  return [
    `<title>${esc(head.title)}</title>`,
    ...head.metas.filter((m) => m[2]).map(([a, k, v]) => `<meta ${a}="${k}" content="${esc(v)}" />`),
    head.canonical && `<link rel="canonical" href="${esc(head.canonical)}" />`,
    head.jsonLd && `<script type="application/ld+json" data-seo="graph">${safeJson(head.jsonLd)}</script>`,
  ].filter(Boolean).join("\n    ");
}
