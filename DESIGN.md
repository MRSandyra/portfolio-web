---
name: "Rizky Sandyra — Data & AI portfolio"
description: "A professional graphite and lime portfolio built around inspectable work."
colors:
  bg: "#f5f7f9"
  surface: "#e9eef2"
  surface-raised: "#ffffff"
  ink: "#111820"
  body: "#384453"
  muted: "#536274"
  line: "#d4dce3"
  line-strong: "#8a99a8"
  accent: "#456100"
  accent-soft: "#e2edc6"
  on-accent: "#ffffff"
  focus: "#456100"
  dark-bg: "#0a0c0f"
  dark-surface: "#11151b"
  dark-surface-raised: "#161c23"
  dark-ink: "#f1f4f7"
  dark-body: "#bbc5d0"
  dark-muted: "#9ca8b7"
  dark-line: "#28313c"
  dark-line-strong: "#637182"
  dark-accent: "#cce839"
  dark-accent-soft: "#242b13"
  dark-on-accent: "#101503"
  dark-focus: "#cce839"
typography:
  display:
    fontFamily: "Inter, sans-serif"
    fontSize: "clamp(2.5rem, 4vw, 3.75rem)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Inter, sans-serif"
    fontSize: "clamp(2.5rem, 5.5vw, 4.75rem)"
    fontWeight: 650
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  section-title:
    fontFamily: "Inter, sans-serif"
    fontSize: "clamp(2rem, 3vw, 2.75rem)"
    fontWeight: 650
    lineHeight: 1.15
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Inter, sans-serif"
    fontSize: "23px"
    fontWeight: 600
    lineHeight: 1.3
  body:
    fontFamily: "Inter, sans-serif"
    fontSize: "clamp(1rem, 1.15vw, 1.125rem)"
    fontWeight: 450
    lineHeight: 1.65
  label:
    fontFamily: "Inter, sans-serif"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.65
rounded:
  control: "6px"
  filter: "5px"
  panel: "10px"
  contact: "12px"
  scene: "14px"
spacing:
  4: "4px"
  8: "8px"
  12: "12px"
  16: "16px"
  20: "20px"
  24: "24px"
  28: "28px"
  32: "32px"
  40: "40px"
  48: "48px"
  56: "56px"
  64: "64px"
  80: "80px"
  96: "96px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-accent}"
    rounded: "{rounded.control}"
    padding: "12px 20px"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "12px 20px"
  field:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "12px 16px"
  navigation-link:
    textColor: "{colors.body}"
    typography: "{typography.label}"
  filter:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.muted}"
    rounded: "{rounded.filter}"
    padding: "8px 14px"
  project-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.body}"
    rounded: "{rounded.panel}"
  experience-tab:
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "20px 18px"
  hero-scene:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.body}"
    rounded: "{rounded.scene}"
---

# Design System: Rizky Sandyra — Data & AI portfolio

## Overview

**Creative North Star: "Inspectable systems"**

A professional Data & AI portfolio with graphite grounds, electric lime actions, strong Inter type, and inspectable project evidence. The user explicitly chose All About Ghaza as the visual reference on 11 December 2026. This replaces the earlier serif monograph appearance.

The reference establishes the visual craft; Rizky’s own identity, experience, screenshots, and project data supply all factual content. The dark theme is the default. A cool light theme remains selectable and persists across navigation.

The current implementation is in 'src/styles/global.css' and
'src/styles/reference.css'; the latter supplies the current visual overrides.
The original approved concepts in 'design/references/' are historical references.
Current product truth and the chosen visual reference are in [PRODUCT.md](PRODUCT.md).

**Key Characteristics:**

- Strong sans-serif headings and readable supporting text.
- Graphite panels, lime emphasis, subtle borders, and modest corner radii.
- An interactive perspective point cloud, with equivalent static content.
- Real project screenshots with scoped evidence and nearby limitations.

## Colors

### Primary

Electric lime identifies primary actions, selected modes, active experience,
project disciplines, and selected evidence marks. Deep lime serves the same
roles in the light theme. Accent-soft is a contained selected-state ground.
On-accent provides readable filled-action text; focus follows the accent.

### Neutral

Graphite is the continuous dark page ground; panel and raised-panel roles
separate cards and fields without shadows. Near white carries headings,
cool reading text carries prose, and slate supports metadata. Subtle and strong
rules separate surfaces and supply field outlines. The light theme maps the
same roles to cool paper, white, deep ink, and slate. All normative values are
in the frontmatter. Genuine application screenshots retain their original colors.

**The Evidence Rule.** Keep sources, evaluation scope, and limitations with every result.

## Typography

**Display and Body Font:** Inter with sans-serif fallback, self-hosted as one
Latin variable WOFF2 file with 'font-display: swap' and a preload. Its SIL license
is in 'public/fonts/OFL-Inter.txt'. The earlier serif fonts are no longer bundled.

The display token is the home statement; headline is the case-study title;
section-title is a major section heading; title is a persistent project name.
Body uses fluid size and generous leading. Case prose is limited to 70ch.
Hero support uses 17px and 1.8 leading; project captions use 14px and labels
use 12–13px. Tabular numerals remain in comparable evidence figures.

The hero becomes 38px below 900px, then fluid 2–3.5rem below 760px, and 30px
at 360px. Major section titles become 30px on mobile; case titles become 38px.
Identity appears beneath the home heading and dates follow role headings.

**The Readable Type Rule.** Use weight and a clear hierarchy; never return to thin display hairlines.

## Layout

The main shell is at most 1280px wide with 48px side gutters. The narrow shell
is capped at 960px. Gutters reduce to 32px at 1100px, 20px at 760px, and 16px
at 360px. Navigation is sticky, 80px tall on desktop and 68px on mobile.

The home hero uses 1.22/1 columns, a 64px gap, and 64px vertical padding.
It stacks below 760px with a 40px gap. The point-cloud stage is 342px tall,
310px at 1100px, 300px at 900px, and 280px on mobile. The gallery uses two
equal columns with a 28px gap, becoming one column with 24px gaps on mobile.
Preview aspect ratio is 2.15, changing to 1.85 on mobile. Case and resume
reading sections retain a 3/9 grid that stacks on mobile.

Capability pillars use three open columns, then one on mobile. Experience uses
1/2 columns and a vertical tab list; on mobile the list becomes horizontally
scrollable above the panel. Keyboard arrows, Home, and End navigate tabs.
The contact close stacks below 760px. Standard sections use 64–96px spacing;
related content uses the smaller steps in the frontmatter.

## Elevation & Depth

There are no shadows. Tonal grounds, one-pixel rules, and clipped evidence
surfaces provide depth. The perspective point cloud is actual authored Canvas
code with a server-rendered static SVG equivalent; it is not a screenshot of a
working application or a claim about measured data.

**The Static First Rule.** Render useful content before JavaScript and expose interactive controls only after initialization.

## Shapes

Controls use modest 5–6px radii; project and evidence panels use 10px; the
contact close uses 12px and the hero visualization 14px. Thin borders follow
the semantic line roles. Focus is a separate 2px accent outline with 5px offset.
Evidence screenshots remain rectangular within their clipped preview surfaces.

## Components

### Navigation and actions

The name and authored cube mark identify the owner. Links use a compact sans
label and current-route underline. A text Menu button reveals mobile links;
Escape closes it and returns focus. Without JavaScript mobile links stay visible.
The theme control persists explicit choice. Download CV is a real PDF link.
Primary actions use accent/on-accent, secondary actions use panel/ink with a
rule. Both have a 48px minimum height; hover changes fill or border without lift.

### Project cards and filters

One complete card is one accessible link, with persistent title, caption,
discipline, and either a genuine application image or a semantic evidence preview.
Hover scales only the preview to 1.02, reveals a clipped title strip, and shifts
metadata 4px in 200ms. The card does not lift. Shared project titles transition
for 350ms with a 180ms root fade. Filters update the URL, result count, and
aria-pressed; without scripts all projects remain available.

### Hero visualization and motion

The conceptual point cloud has three modes tied to PanganWatch, NusaLens, and
FulfillIQ. Selecting one changes shape, project identity, description, and link.
The point cloud responds to pointer position and can be paused. Rendering is
suspended when offscreen or the document is hidden. Reduced motion starts it
paused. Controls appear only after a successful draw. A static server-rendered
point cloud and explanatory copy survive runtime failure.

The three home headline lines enter for 700ms with 50ms stagger and GSAP
'power2.out'; the rule takes 500ms from a 120ms offset. One home gallery entry
uses 460ms opacity/scale with 50ms stagger. A case Outcome figure uses one
400ms, 24px vertical entrance. No other reading sections reveal on scroll.
Reduced motion removes automatic choreography, hover transforms, shared
transitions, and smooth scrolling. Content is visible before optional animation.

### Experience and inputs

Experience tabs have a selected accent-soft ground and accent border; role,
company, date, and actual bullet points remain ordinary semantic content.
All panels remain visible without JavaScript. Fields use raised surfaces,
strong rules, visible labels, and written validation errors. Submission status
receives focus and semantic roles; disabled buttons use opacity and a wait cursor.
Local form checks intercept responses and do not certify deployed email delivery.

Evidence limits and image provenance remain in [design/asset-sources.md](design/asset-sources.md).
Simulated NusaLens/PaySim evaluations, historical Olist data, and internal medical
validation are qualified where their results appear.

## Do's and Don'ts

### Do:

- Do use graphite, lime, and Inter consistently across every route.
- Do keep original screenshot colors and record their provenance.
- Do retain keyboard focus, a pause control, reduced motion, and a static fallback.
- Do place identity and date metadata below their corresponding headings.

### Don't:

- Don’t present the conceptual point cloud as measured or live data.
- Don’t borrow the reference owner’s portrait, credentials, employers, or results.
- Don’t fabricate project metrics or remove their qualifications.
- Don’t use decorative shadows, gradient text, or metadata eyebrows.
