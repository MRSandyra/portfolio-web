# Portfolio — Muhammad Rizky Sandyra

Data engineering, machine learning and analytics portfolio.
Live at **[mrsandyra.netlify.app](https://mrsandyra.netlify.app/)**.

A static Astro site: 12 project case studies, each carrying its own evidence —
a chart drawn from the project's real numbers, or an honest statement that no
numbers were recorded. Nothing on the site is invented.

---

## Stack

| | |
|---|---|
| Framework | [Astro](https://astro.build) 4 (`output: 'static'`) |
| Styling | Tailwind CSS 3 + CSS custom properties |
| Charts | Hand-written inline SVG, generated at build time |
| Client JS | 3,696 bytes raw across 3 bundles (theme, reveal, filter, form) |
| Hosting | Netlify (Vercel config also present) |

No chart library, no animation library, no UI kit.

---

## Quick start

```bash
npm install
npm run dev
```

| Script | What it does |
|---|---|
| `npm run dev` | Dev server on `localhost:4321` |
| `npm run build` | Static build to `dist/` — 17 pages, sitemap, robots |
| `npm run preview` | Serve the built output |
| `npm run og` | Regenerate the 16 Open Graph images into `public/og/` |

---

## Structure

```
src/
  data/projects.js        Single source of truth for all 12 projects
  layouts/Layout.astro    Head, SEO, JSON-LD, theme script, reveal observer
  pages/
    index.astro           Hero, lifecycle, stats, featured work, toolbox, about
    projects.astro        Grid + category filter
    projects/[slug].astro Case study: Problem → Data → Approach → Result →
                          Impact → Stack → What broke
    resume.astro          Experience, skills pillars, education
    contact.astro         Netlify Forms with validation + 4 states
    404.astro
  components/
    charts/               One component per evidence type
    ProjectCard.astro     grid | feature | minor variants
    SpecimenPlate.astro   Hero visual + the page's signature animation
  styles/global.css       All design tokens and component classes
scripts/og.mjs            Open Graph image generator (uses Astro's bundled sharp)
```

---

## The evidence contract

**This is the most important rule in the codebase.** Every project in
`src/data/projects.js` declares `evidence.status`:

| Status | Meaning | Count |
|---|---|---|
| `measured` | The visual is drawn from numbers the project actually reports | 7 |
| `method` | The visual explains a technique and asserts no result | 1 |
| `structural` | No numbers were recorded, so the visual shows verifiable structure only | 4 |

A `structural` project gets a pipeline diagram and a caption saying no
performance figures exist. **It never gets a chart that implies it has some.**
Promoting a visual to a fake chart would misrepresent the work to a recruiter,
so don't — add the real numbers to the data file first, then change the status.

The same applies to KPI tiles: every figure on the site traces back to a
project's own README or description.

---

## Design system

All tokens live in `src/styles/global.css` as CSS custom properties, with a
`:root` block and a `.dark` block. Components reference **roles**, never raw
hex values.

### Palette

Built from five brand colours:

| | Hex | Role |
|---|---|---|
| Deep Twilight | `#03045e` | Light-mode ink; dark-mode surfaces and on-fill text |
| Bright Teal Blue | `#0077b6` | Accent fill; chart series 1 (light) |
| Turquoise Surf | `#00b4d8` | Dark-mode accent; chart series 1 (dark) |
| Frosted Blue | `#90e0ef` | Surfaces, dark-mode series 2 |
| Light Cyan | `#caf0f8` | Tint surfaces; dark-mode body text |

Three of those five fail WCAG AA as text on a light background
(`#00b4d8` = 2.46:1, `#90e0ef` = 1.49:1, `#caf0f8` = 1.21:1), so they are
**surfaces and fills only** in light mode. The accent is darkened one step to
`#0066A0` when it carries text.

A neutral ramp (`tide`, in `tailwind.config.mjs`) is tinted toward the blues so
greys never read as a separate, colder family.

### Two tokens that look redundant but are not

```css
--on-accent   /* text sitting on an accent FILL  */
--on-series   /* text sitting on a chart series FILL */
```

Neither can be `var(--ink)`. The primary button **inverts** between modes —
light is a dark blue fill with white text (4.87:1), dark is a bright cyan fill
with Deep Twilight text (7.20:1). A single ink value fails one mode or the
other. Same for labels printed inside chart bars.

### Motion

One orchestrated moment, not effects scattered across every section:

- **`.plate-cell`** — the hero plate resolves outward from the diagonal, so the
  structure the classifier gets right appears before the confusion around it.
  Pure CSS; runs without JS.
- **`.bar-grow`** — chart bars grow from their own baseline when scrolled into
  view, so length reads as a quantity being measured.
- **`.status-dot`** — the "open to work" dot pulses three times, then stops.
- **`.rv`** — scroll reveal, varied by content type.

Everything is neutralised by a single `@media (prefers-reduced-motion: reduce)`
block at the bottom of `global.css`.

---

## Accessibility

The site is built to WCAG 2.1 AA and was verified by measuring **rendered**
colours in the browser — both modes, HTML text and SVG `fill` text, with
tinted and semi-transparent backgrounds composited — rather than by reading
the stylesheet.

Last full pass: **0 contrast failures** across 11 pages × 2 modes, **0px
horizontal overflow** at 320 / 375 / 414 / 768 / 1024 / 1440, no tap target
under 44px, skip link present, `aria-current` on active nav, focus ring on
every interactive element.

> **Known gap:** these checks were run through browser automation during
> development and are **not committed as an automated test**. Re-run them
> manually after any colour or layout change — a passing `npm run build` says
> nothing about contrast.

---

## Gotchas

Things that already cost time once. Please read before changing them.

- **`@astrojs/sitemap` is pinned to `3.2.1`.** Version 3.7.x crashes the build
  on Astro 4 (`Cannot read properties of undefined (reading 'reduce')`).

- **`.chart .tick` sets `fill` in CSS, which beats the SVG `fill=` presentation
  attribute.** To colour a `.tick` label, use `style="fill:…"`, not `fill="…"`.
  Attributes written as `fill=` on these elements are silently ignored.

- **Scroll reveal is gated behind a `.js` class** added by the inline head
  script. Without it, `.rv` elements render normally. Never write a rule that
  hides content unless `.js` is present — a failed script would blank the page.

- **Open Graph images are committed, not generated during the Netlify build.**
  SVG text rasterisation depends on the fonts installed on the build host, so
  they are generated locally with `npm run og` and checked in. Run it after
  changing any project title, summary or KPI.

- **No SPA catch-all in `netlify.toml`.** A `/* → /index.html` rule would
  shadow the custom 404 page. Astro emits a real HTML file per route.

- **`public/REPLACE_WITH_RESUME.txt`** is a leftover setup placeholder.
  `public/resume.pdf` already exists, so this file can be deleted.

---

## Deployment

Netlify builds `npm run build` and publishes `dist/`. `netlify.toml` also sets
cache headers for hashed assets and OG images, plus `X-Content-Type-Options`
and `Referrer-Policy`.

The contact form uses **Netlify Forms** — detected at deploy time from the
`data-netlify="true"` attribute in the built HTML, with a honeypot field. It
will not work on `localhost`; submissions only succeed on the deployed site.

`vercel.json` is present if you ever move hosts.
