import { createContext, useContext } from "react";

// `head`: set only while prerendering; <SEO/> hands its props to it.
// `data`: page data embedded in the prerendered HTML ({ countries: { slug: doc } }).
export const PrerenderContext = createContext({ head: null, data: null });
export const usePrerenderData = () => useContext(PrerenderContext).data;
