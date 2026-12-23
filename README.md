# Saptarshi Dhibar · Portfolio V3

React, Vite and Cloudflare Workers static assets. [Feature inventory](FEATURES.md) compares the original site with this branch. The original five views remain separate and the sixth is an interactive Lab. The Lab uses local examples and no credentials. Contact opens a draft in the visitor's default mail client.

## Run in Docker

From this directory in PowerShell run

```powershell
docker run --rm -it -p 127.0.0.1:4173:4173 -v "${PWD}:/app" -v /app/node_modules -w /app node:22-bookworm bash
```

Inside that container run

```sh
npm ci
npm run build
node --test tests/*.check.mjs
npx playwright install --with-deps chromium --only-shell
npm test
npm run preview -- --host 0.0.0.0
```

Open http://127.0.0.1:4173/. The preview serves the compiled site. For live editing use `npm run dev -- --host 0.0.0.0 --port 4173` instead. The npm commands also work with an existing compatible Node installation. Both Windows launchers remain available for environments with a runtime.

## Pages and indexing

| Page | Public path | Legacy link |
|---|---|---|
| Home | / | /#home |
| Projects | /projects/ | /#work |
| AI Lab | /ai-lab/ | /#lab |
| About | /about/ | /#about |
| Experience | /experience/ | /#experience |
| Contact | /contact/ | /#contact |

src/routes.js defines paths and metadata. The build renders a separate index.html per path, then hydrates the selected view. Normal internal clicks use browser history and View Transitions when available. Direct visits and new tabs can load independently. Hash aliases resolve on the client. The sitemap contains the six canonical paths.

scripts/prerender.mjs uses SITE_URL or the current workers.dev origin for canonical, social and schema URLs, robots.txt and sitemap.xml. Set SITE_URL to the HTTPS origin before building and testing for a new domain. Keep wrangler.jsonc configured with the dist assets directory and 404-page handling. Run `npx wrangler dev --local` to check the routes locally. Production releases require separate approval.

## Artwork and review

Home and the four featured project images are generated concept illustrations. Replace files in public/art, update their descriptions and regenerate the social preview. Keep actual product screenshots distinct from concept art.

| Files | Purpose | Placement |
|---|---|---|
| orbit.webp, orbit-phone.webp | Wide neural environment and phone crop | src/components/Orbit.jsx and src/home.css. Adjust the SVG paths when changing the composition |
| postwave.webp, gateway.webp, retrieval.webp, agents.webp | Approximately 3:2 project covers | concepts in src/components/Projects.jsx |
| social.png | 1200 × 630 share preview | Run node scripts/generate-social-preview.mjs with the compiled preview on 4173 and then rebuild |

The SD monogram in src/pages/About.jsx can be replaced with an authorized portrait. The introduction video remains the original coming-soon placeholder. The PDF is public/Saptarshi_Dhibar_Resume.pdf.

Run `node scripts/review.mjs` alongside the preview in the same container to capture the six pages at six widths. The script uses reduced motion for consistent captures and checks content bounds and diagram intersections. Animated interactions are tested separately. Output is in review-v3/ and excluded from Git. The pre-existing review/ directory contains V2 reference captures.
