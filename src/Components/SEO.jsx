import { useContext, useEffect } from "react";
import { PrerenderContext } from "../seo/context";
import { buildHead, safeJson } from "../seo/head";

function upsert(selector, tag, attrs) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement(tag);
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
  return el;
}

/**
 * Render exactly ONE <SEO/> per page.
 *
 * <SEO title description path="/visa/malaysia" image="/images/x.webp"
 *      type="website|article" breadcrumbs={[{ name, url }]} faqs={[{ q, a }]}
 *      datePublished dateModified schema={extraJsonLdNodes} noindex />
 *
 * At build time the same props become static tags in the HTML (scripts/prerender.js).
 * In the browser this keeps <head> right during client-side navigation.
 */
export default function SEO(props) {
  const { head: collector } = useContext(PrerenderContext);
  if (collector) collector.props = props;

  const serialized = JSON.stringify(props);
  useEffect(() => {
    const head = buildHead(JSON.parse(serialized));
    document.title = head.title;
    head.metas.forEach(([attr, key, value]) => {
      const selector = `meta[${attr}="${key}"]`;
      if (value) upsert(selector, "meta", { [attr]: key, content: value });
      else document.head.querySelector(selector)?.remove();
    });
    if (head.canonical) upsert('link[rel="canonical"]', "link", { rel: "canonical", href: head.canonical });
    else document.head.querySelector('link[rel="canonical"]')?.remove();
    if (head.jsonLd) {
      upsert('script[data-seo="graph"]', "script", { type: "application/ld+json", "data-seo": "graph" }).textContent = safeJson(head.jsonLd);
    } else document.head.querySelector('script[data-seo="graph"]')?.remove();
  }, [serialized]);

  return null;
}
