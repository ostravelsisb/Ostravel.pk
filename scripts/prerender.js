// Runs after `vite build`. Writes one finished HTML file per public URL, plus
// sitemap.xml, 404.html and app.html (the empty shell for private screens).
import { readFile, writeFile, mkdir, rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { loadEnv } from "vite";

process.env.NODE_ENV = "production"; // before React is loaded
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const serverDir = path.join(root, "dist-ssr");
const snapshotFile = path.join(root, "src/seo/countries.snapshot.json");
const env = loadEnv("production", root, "VITE_");

const decode = (v) => {
  const [type, value] = Object.entries(v)[0];
  if (type === "mapValue") return decodeFields(value.fields);
  if (type === "arrayValue") return (value.values || []).map(decode);
  if (type === "integerValue" || type === "doubleValue") return Number(value);
  if (type === "nullValue") return null;
  return value;
};
const decodeFields = (fields = {}) => Object.fromEntries(Object.entries(fields).map(([k, v]) => [k, decode(v)]));

// Live countries from Firestore (same public data the site reads). If Firestore
// is unreachable the committed snapshot is used, so a deploy never loses pages.
async function loadCountries() {
  try {
    const project = env.VITE_FIREBASE_PROJECT_ID;
    if (!project) throw new Error("VITE_FIREBASE_PROJECT_ID is not set");
    const countries = {};
    let pageToken = "";
    do {
      const res = await fetch(
        `https://firestore.googleapis.com/v1/projects/${project}/databases/(default)/documents/countries?pageSize=300${pageToken && `&pageToken=${encodeURIComponent(pageToken)}`}`,
        { signal: AbortSignal.timeout(20000) },
      );
      if (!res.ok) throw new Error(`Firestore responded ${res.status}`);
      const body = await res.json();
      for (const d of body.documents || []) {
        const id = d.name.split("/").pop();
        countries[id] = { ...decodeFields(d.fields), id, updatedAt: d.updateTime.slice(0, 10) };
      }
      pageToken = body.nextPageToken || "";
    } while (pageToken);
    if (!Object.keys(countries).length) throw new Error("Firestore returned no countries");
    if (process.argv.includes("--save-snapshot")) await writeFile(snapshotFile, JSON.stringify(countries, null, 1));
    return countries;
  } catch (err) {
    console.warn(`[prerender] using countries snapshot: ${err.message}`);
    return JSON.parse(await readFile(snapshotFile, "utf8"));
  }
}

const { render, SITE_URL, PUBLIC_PAGES, blogPosts, isThin, displayName, countrySeo, safeJson } =
  await import(pathToFileURL(path.join(serverDir, "entry-server.js")).href);

const template = await readFile(path.join(dist, "index.html"), "utf8");
const manifest = JSON.parse(await readFile(path.join(dist, ".vite/manifest.json"), "utf8"));
const HEAD = /<!--seo-head-->[\s\S]*?<!--\/seo-head-->/;
if (!HEAD.test(template) || !template.includes('<div id="root"></div>')) throw new Error("index.html is missing the prerender markers");

const PAGE_MODULES = {
  "/": "Home", "/visas": "Visas", "/fileprocessing": "FilePorocessing", "/haj": "HajandUmmrah",
  "/about": "About", "/contact": "Contact", "/reviews": "Reviews", "/blog": "BlogIndex",
  "/privacy-policy": "PrivacyPolicyPage", "/terms-of-service": "PrivacyPolicyPage",
};
const moduleFor = (url) =>
  PAGE_MODULES[url] || (url.startsWith("/visa/") ? "Countrypage" : url.startsWith("/blog/") ? "BlogPost" : "NotFound");
const preload = (url) => {
  const entry = manifest[`src/Pages/${moduleFor(url)}.jsx`];
  return entry ? `<link rel="modulepreload" crossorigin href="/${entry.file}" />` : "";
};

const seen = { title: new Map(), description: new Map() };
async function writePage(url, file, data) {
  const { html, headHtml, seo } = await render(url, data);
  for (const key of ["title", "description"]) {
    if (seen[key].has(seo[key])) throw new Error(`Duplicate ${key} on ${url} and ${seen[key].get(seo[key])}`);
    seen[key].set(seo[key], url);
  }
  // Replacement functions, because page text can contain "$&"-style patterns.
  const out = template
    .replace(HEAD, () => `${headHtml}\n    ${preload(url)}`)
    .replace('<div id="root"></div>', () =>
      `<div id="root">${html}</div>${data ? `\n  <script type="application/json" id="__PRERENDER_DATA__">${safeJson(data)}</script>` : ""}`);
  const target = path.join(dist, file);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, out);
  return seo;
}

const countries = await loadCountries();
const sitemap = [];
const today = new Date().toISOString().slice(0, 10);

for (const url of PUBLIC_PAGES) {
  if (url === "/") continue; // written last: it replaces the template file
  await writePage(url, `${url.slice(1)}/index.html`);
  sitemap.push({ url });
}
for (const [slug, country] of Object.entries(countries).sort()) {
  await writePage(`/visa/${slug}`, `visa/${slug}/index.html`, { countries: { [slug]: country } });
  if (!isThin(country)) sitemap.push({ url: `/visa/${slug}`, lastmod: country.updatedAt });
  else console.warn(`[prerender] /visa/${slug} has no documents list: noindex, left out of sitemap`);
}
for (const post of blogPosts) {
  await writePage(`/blog/${post.slug}`, `blog/${post.slug}/index.html`);
  sitemap.push({ url: `/blog/${post.slug}`, lastmod: post.updated || post.date });
}
await writePage("/404", "404.html");
await writePage("/", "index.html");
sitemap.unshift({ url: "/" });

await writeFile(path.join(dist, "app.html"), template.replace(HEAD, () =>
  `<title>OS Travels &amp; Tours</title>\n    <meta name="robots" content="noindex, follow" />`));

await writeFile(path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap
    .map((s) => `  <url><loc>${SITE_URL}${s.url}</loc>${s.lastmod ? `<lastmod>${s.lastmod}</lastmod>` : ""}</url>`)
    .join("\n")}\n</urlset>\n`);

const live = Object.entries(countries).filter(([, c]) => !isThin(c));
await writeFile(path.join(dist, "llms.txt"), `# OS Travels & Tours

> Travel agency in Blue Area, Islamabad, Pakistan. Visa file processing, e-visas, Umrah packages, flights, hotels and travel insurance.

Phone: +92 51 2120700, +92 333 5542877. Address: Office # 3, Aaly Plaza, Fazal-e-Haq Road, Blue Area, Islamabad.

## Main pages
- [Visa services](${SITE_URL}/visas)
- [Visa file processing](${SITE_URL}/fileprocessing)
- [Umrah and Hajj packages](${SITE_URL}/haj)
- [About](${SITE_URL}/about)
- [Contact](${SITE_URL}/contact)

## Visa requirements by country
${live.map(([slug, c]) => `- [${displayName(slug, c.name)}](${SITE_URL}/visa/${slug}): ${countrySeo(slug, c).description}`).join("\n")}

## Guides
${blogPosts.map((p) => `- [${p.title}](${SITE_URL}/blog/${p.slug}): ${p.excerpt}`).join("\n")}
`);

await rm(path.join(dist, ".vite"), { recursive: true });
await rm(serverDir, { recursive: true });
console.log(`[prerender] ${sitemap.length} indexable pages, sitemap.xml, 404.html and app.html written (${today})`);
process.exit(0); // Firebase keeps sockets open
