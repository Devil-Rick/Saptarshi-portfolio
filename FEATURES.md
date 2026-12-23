# V3 feature inventory

Git comparison of main (9a742d1), V2 (a0a4a9f) and the V3 starting point (26bd18b). V3 initially matches main except for review images.

| Area | Original to preserve | V3 enhancement |
|---|---|---|
| App and Header | Five distinct views, hash history, View Transitions, mobile menu, moving indicator, theme storage | Five views, real paths and legacy hash aliases |
| effects.js and styles | Ring, dot, trail, glow, magnetic buttons, hover lighting, scroll progress, reveals, counters, listener and frame disposal | Layered responsive scene and card depth, retain selector contracts |
| Home and Marquee | Overview, code sample, scrolling skills, achievements, availability, profile and career links | Cinematic network environment and asymmetric overview |
| Work, Projects, ProjectArtwork and ProjectModal | 11 projects, six filters, artwork, keyboard stepping, focus trap and restoration | Feature four projects, add concept images and repository links. Update AI LinkedIn Generator to PostWave AI using the local generation graph and refinement source |
| About | Profile, intro, capabilities, toolkit, education and certifications | Select a technology on the map to explore how it was used and open a related project |
| Experience | Dates, roles, achievements, contributions and stacks | Select a role to switch summaries and expand the full contributions and tools |
| Contact | Topic, validation, mailto draft, phone, LinkedIn and PDF | GitHub and direct contact links alongside the email draft form |
| SEO | Homepage social tags and preview | Adapt V2 React prerendering, canonical origin, structured data, crawler files and Cloudflare 404 handling for all five views |

V2's continuous section layout and removal of effects are excluded. Its images are reference only. Baseline build and both metadata tests passed. Four browser tests passed and the 66-click filter sweep hit the original 30 second timeout.
