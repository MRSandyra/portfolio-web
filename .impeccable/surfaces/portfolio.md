# Portfolio redesign

Mode: Experience on the homepage and gallery; Read in case studies.
Status: the user explicitly chose https://www.allaboutghaza.online/ as the new
reference on 11 December 2026 after feedback that the original typography was
thin and motion was hard to see. This replaces the engineering-monograph visual
world. Retain balanced Data & AI positioning and all truthful project evidence.

## Direction contract

THESIS: Strong, readable professional presentation, with moving data in the first
viewport and inspectable work one action away.

OWN-WORLD: The user's pinned reference: graphite black, lime accent, Inter sans,
compact navigation, subtle panel borders, modest corner radii, clear actions.
The user's reference outranks the earlier serif direction and concept seed.
The seed service ran without challengers; the user's already chosen reference
settled the visual identity, so no alternative concepts were presented.

STORY: See Rizky's Data & AI scope; switch the hero visualization among actual
project disciplines; inspect selected projects; see capabilities and experience;
reach a CV, repository, or professional contact.

FIRST VIEWPORT: Compact 80px sticky navigation. Bold three-line Inter statement
on the left; a perspective point-cloud surface on the right with three working
project modes and a pause control. Copy and visual remain readable without JS.
Graphite dark is the default; an accessible light theme remains selectable.

SIGNATURE INTERACTION: A moving perspective point cloud, responsive to pointer
position. Three modes change the surface, explanatory copy, project identity,
and case-study link. Pause stops animation. Reduced motion starts it paused;
visibility and intersection suspend offscreen work. A bounded masked heading
entrance and once-only gallery entrance complement this primary motion.

FORM: User-pinned All About Ghaza reference; code-led implementation. The seed
reference is seed:9eece212d3bc60ae; the user-pinned visual direction overrides it.
No source
code, personal portrait, credentials, factual claims, or image from the reference
is shipped. The Canvas drawing is visibly labeled a concept visualization.

## Implementation and evidence

Astro routes, semantic navigation, filtering, SEO, contact form, resume download,
shared project-title transitions, and case-study evidence remain functional.
Project screenshots retain provenance in design/asset-sources.md. Experience
and capabilities are shared between homepage and resume through data/profile.ts.

Build and browser checks passed: 19 routes at 320, 390, 768, 1024, and 1440px,
both themes, no contrast/layout/link/client-error findings. New interaction
checks cover canvas pixels, pause, mode-linked destinations, keyboard experience
tabs, and dynamic reduced motion. Throttled local FCP samples 1224/1372/1344ms;
median 1344ms. These are laboratory measurements; contact responses are mocked.
