# Portfolio visual proposal

Created 11 December 2026 with the built-in `image_gen.imagegen` tool.
These are proposed desktop layouts for review, not screenshots of the existing
website and not production image assets.

- [Homepage](homepage-concept.png): navigation, asymmetric hero and project
  index, alternating project figures, approach, and minimal footer.
- [Case study](case-study-concept.png): PanganWatch, its architecture and
  coverage, Context → Decision → Execution → Outcome, and the next project.
- [Design system](../../DESIGN.md): the proposed implementation tokens and rules.
- [Generation prompts](PROMPTS.md): generation and correction instructions.

## Reading the references

The theme is **Editorial & Expressive**, with Bodoni Moda display type and
Hanken Grotesk body type, limestone neutrals, one oxide accent, square figure
edges, hairline borders, and open page surfaces. Raster typography and the
positions/counts of drawn chart marks are approximate. Implementation will use
the actual font files, explicit CSS tokens, and diagrams drawn from project
data. Never derive a measurement by counting marks in these generated images.

The metrics and limitations in the text come from `src/data/projects.js`.
“Email” will link to the existing professional address. No mockup contact
placeholder is a source of identity or contact data. No project year, employer,
client, team role, model score, or commercial impact should be inferred from
these references.

## Approval and implementation

The user approved this direction on 11 December 2026 and explicitly authorized
section-by-section implementation. These files retain the original proposal;
the Astro source now implements that direction. Production diagrams are drawn
from source data, and actual application screenshots come from the separately
authorized `portfolio` checkout.

The proposed homepage is meant to lead equally with traceable data systems and
inspectable AI. The actual project index retains all existing work, including
machine learning, visualization, and applied systems.

Implementation proceeded through the hero and navigation, selected work,
case-study template, footer and supporting pages, and transitions. The generated
images themselves remain concept references; they are not browser captures.
See the main README for the repeatable checks of the implemented website.

## Provenance

- Homepage: newly generated UI concept, followed by an image edit replacing an
  automatically invented footer email with the neutral action label “Email”.
- Case study: newly generated UI concept using the same proposed visual system.
- Images are approval references only. Production charts remain semantic,
  accessible SVG or HTML generated from the real source data.
