# SEO: how it works in this repo

`npm run build` builds the app, then `scripts/prerender.js` writes a finished HTML
file for every public page, plus `sitemap.xml`, `404.html`, `app.html` (empty shell
for login, checkout and admin screens) and `llms.txt`.

- **Domain and business details:** `src/seo/site.js`. Canonicals, the sitemap and
  structured data all read from it. (`public/robots.txt` also names the domain.)
- **Visa pages:** content comes from Firestore at build time, titles and descriptions
  from `src/seo/countries.js`. Visitors always see the latest Firestore data, but Google
  gets new or edited countries properly only after the next deploy. Redeploy after
  changing countries in the admin panel (a Vercel Deploy Hook works well).
- A country with no documents list is `noindex` and left out of the sitemap.
- If Firestore cannot be reached, `src/seo/countries.snapshot.json` is used.
  Refresh it with `npm run build:snapshot`.
- **New static page:** add the route in `App.jsx`, one `<SEO/>` in the page, and the path
  in `PUBLIC_PAGES` (`src/seo/site.js`). The build fails if a title or description repeats.
- **New blog post:** add it to `src/Data/blogPosts.js`; everything else is automatic.
- Vercel needs the `VITE_FIREBASE_*` variables at build time, as before.
