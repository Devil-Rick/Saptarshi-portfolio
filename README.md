# Saptarshi Dhibar Portfolio V2

React 19, Vite and static HTML for Cloudflare Workers. The default theme is graphite. The existing pal preference persists across visits. The lab runs entirely in the browser. The contact form opens a draft in the visitor’s email app and sends nothing on its own.

## Local preview with Docker Desktop

From the repository root in PowerShell, run

```powershell
docker run --rm -it -p 127.0.0.1:4173:4173 -v "${PWD}:/app" -w /app node:22-bookworm bash
```

Inside the container, run

```bash
npm ci
npm run build
node --test tests/social-metadata.check.mjs
npx playwright install --with-deps chromium --only-shell
npm test
npm run preview -- --host 0.0.0.0
```

Open http://localhost:4173. Stop with Ctrl+C. For live editing, use `npm run dev -- --host 0.0.0.0 --port 4173` instead. If a compatible Node runtime already exists, the same npm commands work locally. Avoid sharing node_modules between operating systems. Run npm ci in the target environment. The development server renders in the browser. Test indexing against the production build.

## Editing

- src/styles.css defines color, spacing, motion and type. Fonts ship locally. The hero uses pointer movement only with a fine pointer and motion enabled.
- src/data.js contains project copy and evidence. src/components/Projects.jsx maps the existing project indices to display order, artwork and public links. Keep those mappings in sync if reordering the data. PostWave details come from the [project](https://github.com/Devil-Rick/AI-Linkedin-Generator), especially Backend/workflows/generation/graph.py and Backend/workflows/refinement.py. The enterprise summaries stay at the level of the public résumé.
- src/pages/Lab.jsx holds the three illustrative workflows. No provider tokens or backend are needed.
- Replace public/art/core-640.webp and core-1280.webp with square exports of the same hero. Replace public/art/postwave.webp, gateway.webp and rag.webp with 3:2 images. These four concepts were generated with Image Gen. The project images illustrate architecture and workflows. They are not application screenshots. Dark backgrounds blend into the theme. Remove the blend, mask and daylight filters in styles.css when substituting actual screenshots and update alt text in Projects.jsx.
- public/art/portrait.svg is a square SD monogram. For a real photo, change the file reference and alt text in src/pages/About.jsx. The existing PDF is public/Saptarshi_Dhibar_Resume.pdf.
- To refresh public/art/social.png, start the production preview on 4173, run `node scripts/generate-social-preview.mjs` in the same environment, then rebuild. The script captures a 1200 × 630 version of the hero.
- npm test writes full-page captures to review/ in both themes at seven widths. These local files are ignored by Git.

## Indexing and routing

The site presents one continuous profile. Separate project, experience and about paths would repeat its sections. The build renders the full React tree into dist/index.html and hydrates it on load. Section links including #home, #work, #experience, #about and #contact still resolve. Only the homepage belongs in the sitemap. Vite uses MPA handling to avoid a fallback to the homepage. Cloudflare uses [404-page routing](https://developers.cloudflare.com/workers/static-assets/routing/advanced/not-found-handling/) and public/404.html.

scripts/prerender.mjs uses SITE_URL or the existing workers.dev origin for the canonical, social URLs, JSON-LD, robots policy and sitemap. Use an HTTPS origin without a path. The homepage title and description live in index.html.

## Release after approval

1. Check the existing Worker name and account against wrangler.jsonc. Review the existing custom settings and bindings before publishing. Keep production builds off the review branch.
2. From an authenticated deployment environment run `npm ci`, `npm run build`, the checks above and `npx wrangler deploy --dry-run`. To emulate the assets locally use `npx wrangler dev --local`. Verify / and /sitemap.xml return 200 and a deliberately missing URL returns 404.
3. After approval run `npx wrangler deploy` from the repository root. The assets directory is dist. Check the PDF, canonical, sharing image, robots.txt and 404 response on the public origin.

## Search Console

1. Add the exact HTTPS workers.dev address as a URL-prefix property in [Google Search Console](https://search.google.com/search-console/). Choose [HTML file verification](https://support.google.com/webmasters/answer/9008080), save the supplied file unchanged in public/, rebuild and publish with approval. Confirm the verification URL returns the file directly and click Verify. Keep the file in subsequent releases.
2. In Sitemaps submit sitemap.xml. Use URL Inspection on the homepage, test the live URL, inspect the rendered content and canonical, then [request indexing](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl).
3. Check Cloudflare security events and the live inspection result for challenges, access restrictions or denied resources. Check that verified Googlebot can fetch the HTML, styles, images, robots.txt and sitemap without signing in. Resolve any specific blocking rule using verified bot signals. A user agent string alone does not establish identity. Indexing and rank are not guaranteed.

## Moving to a custom domain

1. Attach the purchased hostname to the Worker in Settings → Domains & Routes. Verify DNS and HTTPS. Add the domain property in Search Console using the supplied DNS TXT record.
2. Set SITE_URL to the new HTTPS origin in the build environment. Rebuild, test and publish with approval. Verify all generated links on the new hostname.
3. Keep workers.dev enabled during migration. [Static asset redirects](https://developers.cloudflare.com/workers/static-assets/redirects/) do not support domain-level rules. At migration time, add a Worker entry point via `main` in wrangler.jsonc and set `assets.binding` to `ASSETS` and `assets.run_worker_first` to true. Supply the same SITE_URL as a Worker variable and build variable. Use this handler in the entry point

   ```js
   export default {
     fetch(request, env) {
       const url = new URL(request.url)
       const destination = new URL(env.SITE_URL)
       if (url.hostname === "saptarshi-portfolio.saptarshinaruto.workers.dev" &&
           url.host !== destination.host) {
         url.host = destination.host
         url.protocol = destination.protocol
         return Response.redirect(url.href, 301)
       }
       return env.ASSETS.fetch(request)
     }
   }
   ```

   Test the root, PDF, query strings and old section bookmarks. Check for a single hop and no redirect loop.
4. Submit the new sitemap, inspect the new homepage, update external profile links and monitor both properties for crawl errors.
