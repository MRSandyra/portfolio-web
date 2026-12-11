# Rizky Sandyra — Data & AI portfolio

An Astro portfolio organized around project evidence and engineering decisions.
The current identity uses midnight blue grounds, copper accents, an authored RS
monogram, bold self-hosted Inter, and an animated data-lineage map. Project cards
foreground technical decisions alongside screenshots and evidence. This refines
the earlier reference-directed version into Rizky's own visual identity.
The implemented system is recorded in [DESIGN.md](DESIGN.md).

The existing production address is [mrsandyra.netlify.app](https://mrsandyra.netlify.app/).
Netlify builds changes pushed to the connected GitHub branch.

## Develop

```sh
npm install
npm run dev
```

| Command | Purpose |
| --- | --- |
| `npm run dev` | Local development server, normally port 4321 |
| `npm run build` | Build all 19 static routes into `dist/` |
| `npm run preview` | Preview the production build |
| `npm run og` | Regenerate the 18 social preview images |
| `npm run check:ui` | Verify the built site in headless Chromium |

For browser checks, build first and install a Playwright browser once:

```sh
npx playwright install chromium
npm run build
npm run check:ui
```

`PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` can select an already installed compatible
Chromium. The checker serves `dist/` on loopback port 4322 for its duration and
closes the browser and server afterward. It does not use the live website.

## Structure

```text
src/
  data/projects.js               Project facts, results, and original case studies
  data/editorial.js              Subtitles, decisions, tradeoffs, source updates
  data/profile.ts                Shared experience, education, and capabilities
  data/scene.ts                  Project stages and inspectable trace explanations
  styles/global.css             Tokens, responsive layouts, and component rules
  styles/reference.css          Current reference-directed visual system
  scripts/site.ts               Navigation, filters, theme, form, bounded motion
  scripts/hero-scene.ts          Project-specific lineage animation and controls
  components/ProjectArtwork.astro Eleven static project-specific SVG compositions
  layouts/Layout.astro          SEO, fonts, shared routing, structured identity
  pages/index.astro             Hero, selected work, and approach
  pages/projects.astro          All projects with URL-restored discipline filters
  pages/projects/[slug].astro   Context → Decision → Execution → Outcome
  pages/resume.astro            Preserved professional and education history
  pages/contact.astro           Direct contact and Netlify form
  components/                   Open project figures, navigation, footer, diagrams
public/
  images/                       Optimized genuine project screenshots
  fonts/                        SIL font licenses; WOFF2 assets are bundled by Vite
  resume.pdf                    Existing downloadable resume
  og/                           Generated social previews
design/
  references/                   Approved visual concepts and generation prompts
  asset-sources.md              Screenshot and font provenance
```

## Evidence contract

Every project declares `evidence.status`:

- `measured`: report only quantities actually recorded by the project.
- `method`: explain a technique without implying an empirical result.
- `structural`: show verifiable implementation structure, with no invented
  performance measurement.

The redesign preserves all fourteen projects and their original case-study
content. It makes decisions and costs explicit and keeps limitations near the
results. Source review used the user-authorized local `portfolio` checkout;
genuine NusaLens, FulfillIQ, and fraud-dashboard captures are documented in
[asset-sources.md](design/asset-sources.md).

NusaLens's simulated evaluation is identified as such. Its latest local
validation and pending human validation are described separately from earlier
metrics. The lung-classification project shows its recorded internal AUC
without synthesizing ROC coordinates from that single number. Neither project
claims an unverified public-service or clinical outcome.

## Motion and accessibility

- The home headline and one rule share a single GSAP entrance. The engine is
  imported only when a home hero exists and reduced motion is not requested.
- The hero data-lineage map has three project modes and a pause control. It suspends
  offscreen rendering, starts paused with reduced motion, and has a server-rendered
  static equivalent. Interactive controls appear only after initialization.
- Nodes can be inspected with mouse, touch, or keyboard. Run a trace follows one
  illustrative record, with replay, pause, mode-change cancellation, and an
  immediate reduced-motion alternative. The optional home-only runtime caps at
  30fps and caches geometry and colors; thumbnails require no client JavaScript.
- Project hover scales the thumbnail to 1.02, reveals a bounded title strip,
  and shifts metadata 4px; the card itself does not lift.
- Astro View Transitions shares each project title with its case-study heading
  over 350ms. Browsers without the API retain normal page navigation.
- Each case study has one observed Outcome figure entrance. Body sections
  remain static and readable.
- Reduced motion skips choreography. With JavaScript disabled, content,
  project links, mobile navigation, resume download, and native form validation
  remain available.
- The design supports light/dark themes, visible keyboard focus, semantic
  headings, and narrow-screen reflow.

## Verification

The committed browser checker covers 19 routes at 320, 390, 768, 1024, and
1440px in both themes. It checks document overflow, rendered text contrast,
internal routes/anchors, images, and client errors. It exercises filter state
and URL restoration, shared-title navigation and history, theme persistence,
mobile menu focus/Escape, reduced motion, and no-JavaScript reading.

Contact-form success and failure requests are intercepted locally during
checks. Actual delivery requires Netlify Forms on the deployed site; the
checks do not send a message or certify provider delivery.

Normal-motion checks verify the hero entrance, visualization modes and pause,
keyboard experience navigation, gallery entrance, hover behavior, and actual
invocation of the native View Transition API, including its 350ms title animation. Paint is
measured in three cache-disabled runs at 390px with 1.6Mbps download, 750Kbps
upload, 150ms latency, and 4× CPU throttling; the target is median FCP <1.5s.
This is a local laboratory profile, not a field-performance guarantee.

Reports and decoded, full-page screenshots are saved under
`.impeccable/review/`, which is ignored. The test rejects a blank lazy image
in review captures by awaiting image decoding first.

## Hosting

Netlify builds `npm run build` and publishes `dist/`; the existing configuration
and Netlify Forms integration remain in place. `vercel.json` is also retained.
Open Graph images are generated locally and committed; they are not rebuilt
during hosting deployment. Their static raster text uses available local sans
fonts, while the website self-hosts the Inter variable WOFF2 font.

Keep `PRODUCT.md`, `DESIGN.md`, `.impeccable/surfaces/`, and
`.impeccable/design.json` with the source. Do not blanket-ignore `.impeccable/`;
its review runtime directory already ignores its generated files.
