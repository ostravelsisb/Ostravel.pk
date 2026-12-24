import { StaticRouter } from "react-router-dom";
import { prerenderToNodeStream } from "react-dom/static";
import App from "./App.jsx";
import { PrerenderContext } from "./seo/context";
import { buildHead, headToHtml, safeJson } from "./seo/head";

export { SITE_URL, PUBLIC_PAGES } from "./seo/site";
export { isThin, displayName, countrySeo } from "./seo/countries";
export { blogPosts } from "./Data/blogPosts";
export { safeJson };

export async function render(url, data = null) {
  const head = { props: null };
  const errors = [];
  const { prelude } = await prerenderToNodeStream(
    <PrerenderContext.Provider value={{ head, data }}>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </PrerenderContext.Provider>,
    // Inline everything: no streamed placeholders that need JS to be revealed.
    { progressiveChunkSize: Number.MAX_SAFE_INTEGER, onError: (e) => { errors.push(e); } },
  );
  let html = "";
  for await (const chunk of prelude) html += chunk;
  if (errors.length) throw errors[0];
  if (!head.props) throw new Error(`${url} rendered without an <SEO/> component`);
  return { html, headHtml: headToHtml(buildHead(head.props)), seo: head.props };
}
