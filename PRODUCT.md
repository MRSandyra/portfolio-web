# Muhammad Rizky Sandyra's portfolio

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Recruiters and technical hiring managers making a first assessment in roughly
one minute, followed by a closer reading of selected project case studies.

## Product Purpose

Show what Rizky builds, the decisions behind the work, and the evidence for its
results. Help visitors reach a relevant case study, source repository, CV, or
professional contact quickly.

## Positioning

A balanced Data & AI portfolio. The user explicitly confirmed this emphasis on
11 December 2026. Data engineering, analytics engineering, machine learning, and
applied AI all belong; the redesign must not position the owner exclusively as
a data engineer or exclusively as an ML engineer.

## Operating Context

Visitors browse a static Astro website with an existing project index, individual
case studies, resume, contact page, downloadable PDF, GitHub, and LinkedIn links.
The current deployment is https://mrsandyra.netlify.app/.

## Capabilities and Constraints

- Retain Astro, Tailwind, the existing routes, and static hosting compatibility.
  The supplied brief explicitly allows adapting an existing framework.
- Keep the source of project truth in `src/data/projects.js`.
- Preserve resume, contact, category filtering, theme selection, SEO, and the
  evidence visualizations while replacing the visual presentation.
- Implement incrementally after the user approves the visual direction, as
  requested in the supplied redesign brief.
- The GitHub main branch deploys to the user's existing Netlify site.

## Brand Commitments

The latest request is a modest upgrade with a personal identity, reducing visual
similarity to the earlier All About Ghaza reference. The current identity uses
midnight blue grounds, copper accents, an authored RS monogram, strong Inter
typography, and project-specific data-lineage animations. Project cards foreground
the owner's technical decisions. Compact navigation and the readable professional
structure remain. The user explicitly requires readable type and visible motion.
Retain truthful evidence, accessible static fallbacks, and balanced Data & AI
positioning. All identity, work, metrics, and images belong to Rizky.
The user also requested a richer but lightweight trace interaction and a distinct,
recruiter-readable thumbnail for every project lacking an application image.
Use project-specific diagrams and scoped evidence without fabricated results.

The existing English language content and the owner's name, education, location,
public professional links, and project facts remain authoritative.

## Evidence on Hand

- Fourteen projects are currently present in `src/data/projects.js`; use the
  collection length rather than a hard-coded total in the implementation.
- PanganWatch, Fraud Pipeline, NusaLens, and FulfillIQ are marked featured.
- `evidence.status` distinguishes measured, method, and structural visuals.
  Structural visuals must never imply measured model or business performance.
- Existing case studies include approaches, limitations, and incident records.
  Use these as proof of judgment; do not invent before/after results.
- Existing SVG charts, public resume PDF, and repository links can be reused.
- Project dates and professional role attribution are not recorded consistently.
  Do not fabricate years, client names, team roles, employers, or commercial use.

## Product Principles

1. Make a relevant project reachable from the first screen.
2. Pair every claimed result with its scope and evidence.
3. Show tradeoffs and limitations as first-class project content.
4. Keep data systems and applied AI equally discoverable.
5. Make the site usable without motion or client-side JavaScript.

## Accessibility & Inclusion

Meet WCAG AA text contrast, use semantic headings and links, maintain visible
keyboard focus, support narrow viewports, honor reduced motion, and keep all
essential content readable when scripts fail.
