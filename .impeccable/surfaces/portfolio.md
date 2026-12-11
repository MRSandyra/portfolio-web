# Portfolio redesign

Mode: Experience on the homepage and gallery; Read in case studies.
Status: after the reference-directed redesign, the user requested a modest
upgrade with a personal identity and less similarity to the reference. The
current refinement uses midnight blue, copper, an RS monogram, and project-specific
implementation routes. Retain balanced Data & AI positioning and truthful evidence.

## Direction contract

THESIS: Strong, readable professional presentation, with moving data in the first
viewport and inspectable work one action away.

OWN-WORLD: Midnight blue, copper, strong Inter, an authored RS monogram,
compact navigation, subtle panel borders, modest radii, and clear actions.
Implementation routes and explicit design decisions carry Rizky's personal
identity. This is a refinement of the established professional structure.

STORY: See Rizky's Data & AI scope; switch the hero visualization among actual
project disciplines; inspect selected projects; see capabilities and experience;
reach a CV, repository, or professional contact.

FIRST VIEWPORT: Compact 80px sticky navigation. Bold three-line Inter statement
on the left; an implementation-flow map on the right with three working
project modes and a pause control. Copy and visual remain readable without JS.
Midnight dark is the default; an accessible warm light theme remains selectable.

SIGNATURE INTERACTION: Animated markers follow curved routes through four
project-specific stages. Stage buttons expose explanations; Run a trace follows
one illustrative record with replay and pause. Three modes change geometry,
stage names, explanatory copy, project identity, and case-study link, canceling
any active trace. Reduced motion completes a trace without spatial choreography;
visibility and intersection suspend offscreen work. A bounded masked heading
entrance and once-only gallery entrance complement this primary motion.

FORM: Personal identity refinement of the earlier reference-directed build,
implemented in code. Historical seed:9eece212d3bc60ae belongs to the original
reference pass. No external portrait, factual claims, images, or source code
are shipped. The Canvas drawing is visibly labeled a concept visualization.

## Implementation and evidence

Astro routes, semantic navigation, filtering, SEO, contact form, resume download,
shared project-title transitions, and case-study evidence remain functional.
Project screenshots retain provenance in design/asset-sources.md. Experience
and capabilities are shared between homepage and resume through data/profile.ts.

Build and browser checks passed: 19 routes at 320, 390, 768, 1024, and 1440px,
both themes, no contrast/layout/link/client-error findings. New interaction
checks cover canvas pixels, pause, mode-linked destinations, keyboard experience
tabs, project-specific stage labels, and dynamic reduced motion. Throttled local
FCP samples 1412/1352/1328ms; median 1352ms. The new checks include eleven unique
SVG compositions, text bounds and overlap, trace replay and cancellation, keyboard
stage inspection, a 30fps cap, and zero offscreen rendering. These are laboratory measurements;
contact responses are mocked.
