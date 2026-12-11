---
name: "Rizky Sandyra — Data & AI portfolio"
description: "An engineering monograph for traceable evidence and inspectable decisions."
colors:
  bg: "#f1eee7"
  surface: "#e7e2d8"
  surface-raised: "#f7f4ed"
  ink: "#25241f"
  body: "#47463f"
  muted: "#68645b"
  line: "#cec8bc"
  line-strong: "#8c8578"
  accent: "#a13d2d"
  accent-soft: "#ead9cf"
  on-accent: "#f7f4ed"
  focus: "#a13d2d"
  dark-bg: "#1b1a17"
  dark-surface: "#27251f"
  dark-surface-raised: "#302d26"
  dark-ink: "#eee9df"
  dark-body: "#d3ccc0"
  dark-muted: "#b4ab9c"
  dark-line: "#484239"
  dark-line-strong: "#827766"
  dark-accent: "#e4a18a"
  dark-accent-soft: "#463029"
  dark-on-accent: "#25241f"
  dark-focus: "#e4a18a"
typography:
  display:
    fontFamily: "Bodoni Moda, Georgia, serif"
    fontSize: "clamp(3rem, 5.8vw, 5.25rem)"
    fontWeight: 650
    lineHeight: 1.08
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Bodoni Moda, Georgia, serif"
    fontSize: "clamp(3rem, 7vw, 6.5rem)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  section-title:
    fontFamily: "Bodoni Moda, Georgia, serif"
    fontSize: "clamp(2.5rem, 4.6vw, 4.5rem)"
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Bodoni Moda, Georgia, serif"
    fontSize: "clamp(1.75rem, 3.15vw, 2.75rem)"
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Hanken Grotesk, sans-serif"
    fontSize: "clamp(1rem, 1.15vw, 1.125rem)"
    fontWeight: 450
    lineHeight: 1.65
  label:
    fontFamily: "Hanken Grotesk, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.65
  caption:
    fontFamily: "Hanken Grotesk, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.65
rounded:
  square: "0px"
  control: "2px"
spacing:
  "4": "4px"
  "8": "8px"
  "12": "12px"
  "16": "16px"
  "20": "20px"
  "24": "24px"
  "32": "32px"
  "40": "40px"
  "48": "48px"
  "64": "64px"
  "72": "72px"
  "80": "80px"
  "96": "96px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.control}"
    padding: "12px 24px"
  text-link:
    textColor: "{colors.ink}"
  field:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "12px 16px"
  navigation-link:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
  filter:
    textColor: "{colors.muted}"
    padding: "8px 0"
  filter-selected:
    textColor: "{colors.accent}"
    padding: "8px 0"
  project-figure:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.square}"
  architecture:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.square}"
    padding: "32px 40px"
---

# Design System: Rizky Sandyra — Data & AI portfolio

## Overview

**Creative North Star: "Engineering monograph"**

Generous margins, expressive serif statements, precise captions, and open
evidence figures make the work and the owner's judgment memorable. The warm
limestone light theme supports a recruiter reading on a laptop in ordinary
daylight; warm charcoal preserves the same hierarchy in dark mode. The balance
of Data & AI is a durable identity commitment in [PRODUCT.md](PRODUCT.md).

“Data you can trace. AI you can question.” gives the system its point of view:
sources, assumptions, decisions, and limitations remain inspectable. The approved
editorial direction is implemented in the local Astro source. This document
merges that direction with observed code; the frontmatter records current values
rather than the earlier proposal. The approved homepage and case-study concepts
remain in [design/references](design/references/README.md) as references, never
as shipping application captures.

**Key Characteristics:**

- Warm neutral grounds and one iron-oxide accent family.
- Bodoni Moda statements paired with Hanken Grotesk reading text.
- Asymmetric project selection and a calm, ordered case-study reading flow.
- Square evidence surfaces, thin rules, and minimal containment.
- Bounded motion that leaves static content readable when scripts fail.

The independent finish verdict on the redesign was **ship**, with no material
fixes. After the readability and motion feedback, the follow-up browser check
passed for 19 routes at 320, 390, 768, 1024, and 1440px in both themes; it found
no contrast, layout, internal-link, or client-error issues. The check also
confirmed a 96px sampled hero movement, a played gallery reveal, and reduced
motion and no-JavaScript fallbacks. The reviewer sampled primary sources;
supporting routes and chart internals were not exhaustively source-audited. Three
local 4G/4× CPU FCP samples were 964, 904, and 916ms (median 916ms). These are
local laboratory results; contact request states were mocked. Review artifacts
live in the ignored `.impeccable/review/` directory.

## Colors

Iron oxide supplies the single accent; all authored grounds, text, rules, and
additional chart series use warm neutrals. The normative values are in the
frontmatter and originate in `src/styles/global.css`.

### Primary

- **Iron oxide** (`accent` / `dark-accent`): actionable emphasis, the current
  route, the chosen hero word, important evidence marks, and the submit action.
- **Oxide tint** (`accent-soft` / `dark-accent-soft`): text selection and the
  retained chart tint alias; it is not a page-wide decorative wash.
- **On oxide** (`on-accent` / `dark-on-accent`): readable text within a filled
  accent mark or action. Focus follows the corresponding oxide value.

### Neutral

- **Limestone / charcoal** (`bg` / `dark-bg`): the continuous reading ground.
- **Warm inset** (`surface` / `dark-surface`): thumbnail, architecture, and
  Outcome figure grounds that distinguish evidence from prose.
- **Raised paper** (`surface-raised` / `dark-surface-raised`): form fields and
  the retained chart-card alias; “raised” is a tonal role, with no shadow.
- **Ink** (`ink` / `dark-ink`): display text, strong labels, and links.
- **Reading ink** (`body` / `dark-body`): sustained reading.
- **Caption ink** (`muted` / `dark-muted`): metadata, qualifications, and labels.
- **Hairline / strong rule** (`line`, `line-strong`, and dark equivalents):
  separators, axes, outlines, and major topic boundaries.

The `.dark` class replaces the same CSS roles. Tailwind maps semantic color
names to these variables; retained evidence aliases resolve to this palette.
Chart series use accent, ink, and muted; sequential marks use surface, line,
muted, accent, and ink. Missing coverage is an empty outlined mark. Genuine
application screenshots retain their original colors.

**The One Accent Rule.** Authored interface and evidence graphics use oxide
and warm neutrals. Distinguish other series with lightness, line style, and
direct labels; name important states in text.

## Typography

**Display Font:** Bodoni Moda, with Georgia and serif fallbacks.  
**Body Font:** Hanken Grotesk, with a sans-serif fallback.

The high-contrast serif gives statements and project names their editorial
presence; the sans keeps dense methods, qualifications, and controls practical.
The current readability pass uses 650-weight display type, 600-weight headings,
and 450-weight reading text. Bodoni's variable optical axis is held at 10 so its
hairlines stay visible at display sizes.
The build bundles three Latin WOFF2 files: Bodoni Moda normal and italic, plus
Hanken Grotesk normal variable. All use `font-display: swap`; only the normal
display face is preloaded. SIL licenses are kept in `public/fonts/`.

### Hierarchy

- **Display:** the `display` token is the actual desktop hero, capped at 5.25rem,
  with three explicit line blocks and oxide italic emphasis on “question.” Its
  weight is 650; responsive overrides are recorded below.
- **Headline:** `headline` is the case-study title, constrained to 22ch with
  overflow wrapping. General page titles use `clamp(3rem, 6.5vw, 6rem)` and 20ch.
- **Section title:** `section-title` is the selected-work heading. Case section
  headings use `clamp(1.75rem, 3vw, 2.75rem)` and italic; decision titles use the
  same size with upright text and 1.22 leading.
- **Title:** `title` is the persistent project name below each thumbnail.
- **Body:** the base fluid size and leading come from `body`. Case prose is
  capped at 70ch; the homepage approach uses 60ch. The hero support sentence is
  18px at a 47ch measure; case summaries use 18px and 76ch.
- **Label / caption:** navigation uses `label`; most metadata and evidence
  notes use `caption`. Filters, field labels, and architecture labels use 14–15px.
  Strong sans labels are weight 500. Project captions use 16px with 1.6 leading.

Metadata remains sentence case with ordinary tracking. Gallery captions use 16px
and metadata uses 14px at weight 500. Comparable thumbnail numbers explicitly
use tabular numerals. Italic is reserved for serif emphasis; there is no third
decorative monospace family. The retained Tailwind `mono` alias resolves to
Hanken Grotesk.

**The Statement and Evidence Rule.** Use serif for statements and project
identity; use sans for explanations, controls, labels, and qualifications.

## Layout

The shared shell has a maximum width of 1280px and 64px side gutters. The narrow
shell has a 960px maximum. At 1100px and below both become viewport width minus
80px; at 760px and below they use 24px side gutters, reducing to 16px at 360px
and below. The spacing entries record steps actually reused by the source;
there is no fixed ratio imposed on every component.

The implemented homepage hero is content-height, with 8/4 columns, a 64px gap,
and end alignment. Its padding is 72px above and 80px below, becoming 96px on
both sides above 1440px. At 1100px the gap becomes 40px. At 900px it stacks with
64px vertical padding and a 48px gap; the project-question index becomes three
columns. At 760px the index becomes one column and hero padding becomes
48px above / 64px below. The hero type overrides are
`clamp(3rem, 9vw, 5.5rem)` at 900px, `clamp(3rem, 9.8vw, 4.75rem)` at 760px,
and 44px at 360px. Support text becomes 16px at 760px.

The gallery uses twelve columns with 32px column gaps and 64px row gaps. Its
repeating project spans are 7/5 then 5/7, with a 48px offset on the second figure
and a 32px offset on the fourth. Filtered results use equal six-column spans
without offsets. At 760px the gallery becomes a single vertical list with 40px
gaps; every offset clears. Thumbnail aspect ratios are 1.85 by default, 1.55 on
the second figure in each four-item group, and 1.65 on mobile. Project titles
become 32px at 760px. The approach changes from 5/7 columns to one column.

Standard sections have 96px vertical padding, reduced to 64px at 760px. The work
section uses 64px above / 96px below, changing to 48px / 64px. The case body uses
96px vertical padding and 96px between sections, both reduced to 64px on mobile.
Case sections and resume sections use 3/9 columns with a 48px gap, then 32px at
1100px, then one column with a 24px gap at 760px. Case titles become
`clamp(2.75rem, 10vw, 4.5rem)` on mobile. The contact layout changes from 7/5
columns with a 96px gap to a single column with a 64px gap at 760px.

Architecture stages wrap at 900px and become a vertical ordered flow at 760px.
Their connector marks disappear when wrapping begins. Outcome figures have a
720px maximum width. Footer links wrap naturally, and the footer becomes a
vertical stack on mobile. These changes preserve source reading order.

## Elevation & Depth

The system has no box-shadow vocabulary. Tonal evidence grounds and warm 1px
rules provide separation. Open project figures place the title, caption, and
discipline directly on the page; they do not sit inside a second card shell.
The thumbnail's clipped title strip is a state layer, not a floating surface.

**The Open Figure Rule.** Use containment for the evidence itself; keep its
reading context on the page. Add depth with ground and rule, not shadow.

## Shapes

Images, evidence figures, architecture grounds, and clipped overlays have square
edges. Fields and the filled submit control use the small control radius.
Navigation and filters remain unboxed text. There are no pill badges or nested
rounded panels. Borders are warm 1px rules; keyboard focus is a separate 2px
oxide outline with a 5px offset.

## Components

### Buttons and text links

The filled action is reserved for submitting the contact form. Its colors,
padding, and radius are defined by `button-primary`; minimum height is 48px and
the border matches its fill. There is no separate authored hover recoloring.
Disabled submission uses opacity .65 and a wait cursor, with “Sending…” text.
Most navigation actions are open text links with a 44px minimum height, a 12px
gap, and a 22px oxide SVG arrow. Hover underlines their visible text; keyboard
focus uses the global outline.

### Inputs / Fields

Fields use the raised-paper ground, ink text, a strong 1px rule, the control
radius, a 48px minimum height, and `field` padding. Labels remain visible above
the field; placeholders use caption ink. Invalid fields receive an oxide border
and a written error linked with `aria-describedby`. Validation focuses the
first invalid field. Success and failure messages receive focus and semantic
status/alert roles. The local checks exercise these states with intercepted
requests; provider delivery is an external deployment concern.

### Navigation and filters

The desktop navigation has a 104px minimum height, a serif name at 26px, and
44px text-link targets. Current routes retain oxide and an underline. Other
underlines grow from the left over 150ms. At 760px navigation becomes 80px high,
the brand becomes 24px, and a text “Menu” control reveals the same links.
Escape closes it and returns focus to the control. At 360px the brand is 21px.
The theme button is a 44px SVG control with an accessible state and label.

Project filters are a wrapping text row between thin rules, with a 44px minimum
target height. Selected filters use oxide, an underline, and `aria-pressed`.
Selection updates the URL and count; filters are hidden without JavaScript and
all project links remain available. There is no pill-chip style.

### Project figures

Each complete figure is one link with a persistent title and caption. Its
thumbnail is decorative to assistive technology; the link is named by the
visible text. Semantic authored previews show coverage, an evidence gate,
a pipeline, or reconciliation; they do not mimic an unbuilt application.
Thumbnail padding is 32px, 24px at 1100px, and 20px at 360px.

Hover and keyboard focus scale only the preview content to 1.02, slide the
clipped title strip into view, and move the discipline metadata 4px right, all
over 200ms. The link itself does not lift. Project titles share their slug-based
native View Transition name with case-study headings: title groups run for
350ms and root fades for 180ms. Unsupported browsers follow ordinary links.

### Architecture, evidence, and case-study reading

The implemented case sequence is header → architecture → Context → Decision →
Execution → Outcome → recorded incidents where available → next project.
The header keeps source/demo access and honest demo availability. Architecture
precedes prose as a labeled implementation flow. Decision exposes a chosen
approach and its cost. Genuine application captures belong in Execution;
Outcome contains recorded metrics, the evidence visual, its status note, and
“Where the result stops” immediately below. Provenance for the three shipping
captures is in [design/asset-sources.md](design/asset-sources.md).

Evidence retains its measured, method, or structural status. NusaLens's 99.2%
routing caption identifies a 120-item simulated evaluation; its latest
AI-created/AI-reviewed evaluation and pending human validation are separate.
PaySim is simulated traffic; historical Olist exports are not a live service.
Medical classification remains internal validation with explicit clinical
limitations. These qualifications travel with the evidence rather than becoming
generic promotional footnotes.

### Motion and static fallback

The homepage entrance uses one dynamically imported GSAP timeline. Three
headline lines move through static masks for 700ms with 50ms stagger (800ms total);
the rule scales for 500ms from a 120ms offset. Home gallery figures receive a
single 460ms opacity-and-scale entrance after the visitor scrolls and the gallery
enters view; each starts 50ms after the previous figure. Body copy and the
question index remain static. One Outcome figure per case receives a once-only
native observer animation: 24px vertical movement plus opacity over 400ms at a
.12 intersection threshold.

The standard UI easing is `cubic-bezier(.16, 1, .3, 1)`; the home entrance uses
GSAP `power2.out`. Reduced motion removes choreography, shared transitions,
hover transforms, and smooth scrolling. Content is visible before any runtime
loads; a failed dynamic import leaves it visible. Native form validation and
mobile links remain available without JavaScript.

## Do's and Don'ts

### Do:

- **Do** retain the warm ground, oxide accent, and serif/sans relationship.
- **Do** give genuine evidence clear labels, units, scope, and nearby limits.
- **Do** preserve the source reading order when asymmetric layouts stack.
- **Do** keep project identity visible before hover or focus.
- **Do** retain visible keyboard focus and a complete static reading state.

### Don't:

- **Don't** turn generated reference concepts into project screenshots.
- **Don't** invent performance, commercial impact, dates, clients, or ownership.
- **Don't** add decorative gradients, shadows, uppercase eyebrows, status dots,
  technology badge walls, or ornamental counters to this editorial world.
- **Don't** replace the project gallery with a uniform three-column grid.
- **Don't** lighten qualifications below readable contrast or hide content
  until animation runs.
- **Don't** imply simulated, structural, historical, or internal evidence is a
  validated production, causal, public-service, or clinical result.
