# V3 feature inventory

Git comparison of main (9a742d1), V2 (a0a4a9f) and the V3 starting point (26bd18b). V3 initially matches main except for review images.

| Area | Original to preserve | V3 enhancement |
|---|---|---|
| App and Header | Five distinct views, hash history, View Transitions, mobile menu, moving indicator, theme storage | Six views, real paths and legacy hash aliases |
| effects.js and styles | Ring, dot, trail, glow, magnetic buttons, hover lighting, scroll progress, reveals, counters, listener and frame disposal | Layered responsive scene and card depth, retain selector contracts |
| Home and Marquee | Overview, code sample, scrolling skills, achievements, availability, profile and career links | Cinematic network environment and asymmetric overview |
| Work, Projects, ProjectArtwork and ProjectModal | 11 projects, six filters, artwork, keyboard stepping, focus trap and restoration | Feature four projects, add concept images and repository links. Update AI LinkedIn Generator to PostWave AI using the local generation graph and refinement source |
| Lab | Absent on main | Adapt V2 scenario explanations into selectable and playable networks |
| About | Profile, intro, capabilities, toolkit, education and certifications | Add a connected stack explorer |
| Experience | Dates, roles, achievements, contributions and stacks | Expandable timeline |
| Contact | Topic, validation, mailto draft, phone, LinkedIn and PDF | Add GitHub and restyle contact channels |
| SEO | Homepage social tags and preview | Adapt V2 React prerendering, canonical origin, structured data, crawler files and Cloudflare 404 handling for all six views |

V2's continuous section layout and removal of effects are excluded. Its images are reference only. Baseline build and both metadata tests passed. Four browser tests passed and the 66-click filter sweep hit the original 30 second timeout.

## Final verification

- The production build emitted six independent documents. Eight Node checks passed for social assets, schema, metadata, canonicals and sitemap entries.
- All five original browser tests and five added tests passed in Chromium. The original filter sweep completed in 7.7 seconds with its original 30 second timeout. Copy assertions now use the displayed name, Projects label and PostWave title.
- Local Wrangler served each expected page with HTTP 200 and the correct view, the sitemap, robots file and original PDF with HTTP 200, and a missing route with HTTP 404.
- All 36 reduced-motion screenshots were captured at 360, 390, 768, 1024, 1440 and 1920 pixels. Automated bounds and Lab node checks reported no collisions. A separate axe scan reported no violations on the initial desktop views in either theme.
- The original introductory video placeholder and mail client handoff remain. External delivery, production indexing, Lighthouse scores and other browser engines were not verified.
