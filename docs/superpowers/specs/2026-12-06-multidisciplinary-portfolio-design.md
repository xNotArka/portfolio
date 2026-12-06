# Design Spec — Multi-Disciplinary Portfolio Transformation (Code, Photography, Videography & Editing)

Date: 2026-12-06  
Project: `xnotarka-portfolio` (`https://xnotarka.web.id`)  
Selected Approach: **Approach A — Integrated Multi-Disciplinary Portfolio + Interactive Studio Desk**

---

## 1. Intent & Why

The previous iteration framed the website around `Leaves-Guardian` (Hero CTA, Work list, and a `Leaves-Guardian`-exclusive `Signal Lab` simulator on `/`), making the site read like a product page for a single library rather than **Rafa Dito Saksono's personal portfolio**.

Rafa works across both **software engineering** (full-stack web, desktop tools, real-time automation) and **visual media production** (**photography**, **videography**, and **video editing**), with room to add future creative disciplines over time. This transformation reframes the portfolio around Rafa as a multi-disciplinary engineer and visual creator, moves `Signal Lab` into the `/work/leaves-guardian/` case study where it belongs, and showcases his verified photography and Premiere Pro video works alongside his code.

---

## 2. Goals, Non-Goals & Anti-Goals

### Goals
- **Personal multi-disciplinary framing (`/` & `/about/`):**
  - Reframe Hero headline/intro/CTAs (`"Explore works"` / `"Lihat karya"` + `"About & gear"` or `"GitHub"`) and Manifesto copy around Rafa's dual craft: systems engineering and visual storytelling.
  - Expand `stackDomains` in `src/data/site.ts` into a balanced 4-domain matrix (reflowing 2x2 or 4-col on desktop, 1-col on mobile):
    1. `01` — Web & Full-Stack (`Next.js`, `React`, `TypeScript`, `Laravel`, `PHP`, `Vite`)
    2. `02` — Systems & Automation (`Node.js`, `Express`, `Prisma`, `Baileys ESM`, `Rust`, `Tauri`, `SQLite`)
    3. `03` — Photography & Color (`Canon EOS R50`, `RF-S 18-45mm`, `Adobe Lightroom`, `Composition`, `Color Grading`)
    4. `04` — Videography & Editing (`Adobe Premiere Pro`, `Event Coverage`, `Short-Form Reels`, `Pacing & Cut`, `Kinetic Captions`)
- **Modular, extensible portfolio data schema (`src/data/media.ts` + `src/data/site.ts`):**
  - Keep code case studies (`Leaves-Guardian` and `Leaves-Guardian Docs`) in `projects`, and introduce typed collections for `photos` and `videos` (with category tags so new disciplines like audio, 3D, or graphic design can be added as data entries without rewriting components).
  - Add a clean discipline filter (`All`, `Code`, `Photography`, `Video & Editing`) on the Work & Media showcase so visitors can inspect everything or filter by craft.
- **Real Photography Gallery & EXIF Lightbox (`VisualDesk.astro`):**
  - Import the 5 verified `Canon EOS R50` (`RF-S 18-45mm F4.5-6.3 IS STM`) photos into `src/assets/media/` after applying **EXIF orientation transposition** (`ImageOps.exif_transpose`) so landscape/portrait photos (`IMG_1779`, `IMG_2076`, `IMG_2206`) always render upright:
    1. `IMG_3781.jpg` -> `cfd-portrait.jpg` (`2026-10-25`, `25mm`, `f/5.6`, `1/100s`, `ISO 100`, Lightroom CFD grade)
    2. `IMG_1574.JPG` -> `ferry-crossing.jpg` (`2026-09-09`, `45mm`, `f/6.3`, `1/160s`, `ISO 400`, *KMP Samudera Perkasa 1* sea crossing)
    3. `IMG_1779.JPG` -> `turf-candid.jpg` (`2026-09-09`, `38mm`, `f/6.3`, `1/125s`, `ISO 250`, overhead candid on green turf)
    4. `IMG_2076.JPG` -> `ungasan-cliff.jpg` (`2026-09-10`, `35mm`, `f/9.0`, `1/320s`, `ISO 100`, coastal statue & limestone cliff, Ungasan)
    5. `IMG_2206.JPG` -> `natya-signage.jpg` (`2026-09-11`, `39mm`, `f/6.3`, `1/160s`, `ISO 125`, *Natya Hotel & Resort* timber signage)
  - Render them in an asymmetric editorial gallery (respecting portrait vs landscape aspect ratios, never cropping subjects awkwardly) with an accessible keyboard-navigable lightbox modal (`Escape` + Close button + Next/Prev) showing verified EXIF telemetry (`Camera`, `Lens`, `Focal`, `Aperture`, `Shutter`, `ISO`, `Date`).
- **Real Video & Editing Reel Player (`VisualDesk.astro`):**
  - Transcode web-optimized MP4 copies (`H.264`, `yuv420p`, `+faststart`, under `15 MB` per file) and extract crisp WebP poster frames into `public/media/` / `src/assets/media/` without altering the user's originals in `D:\Premiere\Ekspor\`:
    1. `tinzzstore-reel.mp4` (from `tinzzstore ref 3.mp4`, `1080×1920` 9:16 vertical, 60fps, ~24s) — Vertical promotional edit for *Tinzstore* combining gameplay footage, web UI showcase, and kinetic captions.
    2. `carnival-doc.mp4` (from `Sequence 04_1.mp4`, `1920×1080` 16:9 landscape, 50fps, ~39s) — Independence Carnival event documentation (*IPM & Jurnalistik SMK MUH 04 SKJ*) with marching band & street parade coverage.
  - Provide clean HTML5 `<video controls playsinline preload="metadata" poster="...">` cards preserving each clip's real aspect ratio (`9:16` vertical frame beside `16:9` horizontal frame or cleanly proportioned split) with bilingual `EN / ID` title, format specs, and craft notes.
- **Relocate `Signal Lab` to `/work/leaves-guardian/`:**
  - Move `SignalLab.astro` out of `src/pages/index.astro` and embed it directly inside `src/pages/work/[slug].astro` when `project.slug === 'leaves-guardian'`, keeping its interactive 3-scenario simulation, mascot operator status pill, and `EN / ID` reactivity intact.
- **Keep Existing Foundation Intact:**
  - Retain the remade high-res mascot (`xnotarka-avatar.png`, `hero-banner.webp`), `Rafa Dito Saksono (@xNotArka / Xoira Labs)` identity, `rafadito438@gmail.com` direct email, `https://xnotarka.web.id` domain, Google Search indexing (`robots.txt`, `sitemap-index.xml`, canonicals, `noindex` on `/404`, Schema.org `@graph` enriched with `knowsAbout` covering Photography, Videography, Video Editing, and Software Engineering plus `ImageObject`/`VideoObject` metadata), and complete `EN / ID` parity.

### Non-Goals
- Do not fabricate extra photos, videos, client testimonials, or unreleased software projects.
- Do not embed external YouTube/Drive players or third-party tracking scripts; serve self-hosted optimized assets directly.
- Do not discard `DESIGN.md` typography (`Zodiak`, `Switzer`, `JetBrains Mono`), palette (`#090C0B`, `#101614`, `#17201C`, `#EFF3F0`, `#9CA8A1`, `#3FB950`, `#14533D`), or OGL signal background.

### Anti-Goals
- Never keep sideways EXIF orientations on camera JPEGs.
- Never deploy raw `44 MB` / `71 MB` unoptimized video files into `public/` where they stall browser loading or fail host file-size caps (`25 MB`).
- Never leave `Signal Lab` on `/` pretending the whole website is a Leaves-Guardian product page.
- Never break `antislop` rules (zero em-dashes `—` in UI copy, zero horizontal overflow at `390px`, `>= 44px` tap targets, `Escape` closes lightbox & mobile menu, >= 4.5:1 text contrast).

---

## 3. Constraints

- **Media Integrity:** Originals in `D:\Premiere\Ekspor\`, `D:\Lightroom\CFD\`, and `E:\kamera\100CANON\` remain untouched read-only sources. Web exports live inside `src/assets/media/` (for Astro `<Image />` optimization) and `public/media/` (for `<video>` MP4 files, each `< 18 MB`).
- **SPA Lifecycle (`ClientRouter`):** All interactive listeners in the Work filter, Photo EXIF Lightbox, Video playback pause-on-swap, and relocated `SignalLab` must register through `onPage` and clean up on `astro:before-swap`.
- **Google Search Indexing:** Update Schema.org `Person.knowsAbout`, `WebSite.description`, meta descriptions, and media `alt` / `VideoObject` / `ImageObject` structured data so Google indexes Rafa across both software engineering and photography/videography/editing.
- **Accessibility:** Keyboard navigation (`Tab`, `Enter`/`Space` to open lightbox, `Escape` and explicit Close button to dismiss and restore focus to triggering thumbnail), native `<video controls>`, `axe-core` 0 critical/serious violations.

---

## 4. Approaches Considered

1. **Approach A — Integrated Multi-Disciplinary Portfolio + Interactive Studio Desk (Selected):**
   Reframes Hero, Work index (with category filtering), Visual & Media Desk (EXIF photo gallery + lightbox + HTML5 video reels), and 4-domain skills on `/`, while moving `Signal Lab` into `/work/leaves-guardian/`. Balances engineering and visual media equally right on the landing page.
2. **Approach B — Minimal Index Home + Separate `/visuals/` Page:**
   Keeps `/` as text-only links to `/work/` and `/visuals/`. Rejected because visitors landing on `/` cannot immediately see Rafa's photography or editing craft.
3. **Approach C — Visual-First Gallery Top, Code Bottom:**
   Places photos/videos above code work. Rejected because it sidelines Rafa's software engineering identity instead of uniting both crafts.

---

## 5. Decided Architecture & Component Behavior

- **Data Layer (`src/data/site.ts` & `src/data/media.ts`):**
  - `site.role` & `site.description`: updated to cover full-stack/automation engineering alongside photography, videography, and video editing (`EN / ID`).
  - `site.stackDomains`: 4 entries (`Web & Full-Stack`, `Systems & Automation`, `Photography & Color`, `Videography & Editing`).
  - `src/data/media.ts`: typed `PhotoWork[]` (with imported image asset, `id`, `title {en, id}`, `caption {en, id}`, `location {en, id}`, `exif: { camera, lens, focalLength, aperture, shutter, iso, date }`, `orientation: 'portrait' | 'landscape'`) and `VideoWork[]` (`id`, `title {en, id}`, `category: {en, id}`, `summary {en, id}`, `src`, `poster`, `aspect: '16/9' | '9/16'`, `specs` such as `1080×1920 · 60fps · 24s`).
- **Home (`src/pages/index.astro`):**
  1. **Hero:** Personal multi-disciplinary headline/intro, primary CTA (`Explore works` -> `#work`), secondary CTA (`Profile & gear` -> `/about/`), and the existing `.hero-specimen` telemetry card with mascot operator badge (`Rafa Dito Saksono`, `Xoira Labs`, plus balanced multi-discipline metrics: `02` Code Systems, `05` Photographs, `02` Video Reels).
  2. **Unified Discipline Filter + Work & Visual Desk (`#work` + `#studio`):**
     - *[Builder/Spec Call]:* Rather than duplicating photo/video items as text rows in `#work` AND again as media cards in `#studio`, the filter bar (`All`, `Code`, `Photography`, `Video & Editing`) sits at the top of `#work` and controls visibility uniformly across three non-overlapping blocks without `ScrollTrigger` desync (`ScrollTrigger.refresh()` runs after filter changes):
       - **Code Block (`#work-code`):** renders the 2 Code case studies (`01` `Leaves-Guardian`, `02` `Leaves-Guardian Docs`) as editorial `.work-index` rows with velocity floating preview.
       - **Photography Block (`#studio` -> `#studio-photo`):** displays all 5 EXIF-oriented `Canon EOS R50` photographs in an asymmetric editorial grid with camera/focal metadata on hover/focus and a full keyboard-accessible EXIF Lightbox dialog (`Escape` closes, returns focus, Next/Prev navigates photos, bilingual `EN / ID` captions).
       - **Video & Editing Block (`#studio` -> `#studio-video`):** displays both optimized MP4 reels (`tinzzstore-reel.mp4` in `9:16` frame and `carnival-doc.mp4` in `16:9` frame) side-by-side with WebP posters, native `<video controls playsinline preload="metadata">`, and Premiere Pro craft notes.
     - Selecting `All` shows all three blocks (`Code` -> `Photography` -> `Video & Editing`); selecting `Code`, `Photography`, or `Video & Editing` isolates only that discipline cleanly with zero duplicate entries.
  3. **Navigation (`Header.astro` & Mobile Drawer):**
     - *[Builder/Spec Call]:* Since `SignalLab` moves off `/` to `/work/leaves-guardian/`, replace the header/mobile link `Systems` (`#systems`) with `Studio` (`#studio`, Indonesian: `Studio` or `Galeri`) pointing directly to `#studio` on `/` (and `/#studio` from subpages), while keeping `Work` (`#work`), `About` (`/about/`), and `Contact` (`#contact`). Remove stale `#systems` anchor expectations from `setup.ts` and tests.
  4. **Manifesto & 4-Domain Matrix:** Updated manifesto prose honoring both systems engineering and visual storytelling, followed by the 4-domain `stackDomains` grid.
- **Case Study (`src/pages/work/[slug].astro`):**
  - Embeds `<SignalLab />` directly inside `/work/leaves-guardian/` between `<CaseDiagram />` and the narrative sections (or after narrative), keeping `SignalLab`'s full interactive simulation and mascot operator pill right where `Leaves-Guardian` belongs.
- **About (`src/pages/about.astro`):**
  - Keeps mascot portrait + remade banner (`hero-banner.webp`), updates bio & `facts-ledger` to reflect both software engineering and photography/videography/editing (naming gear: `Canon EOS R50`, `Premiere Pro`, `Lightroom`), and maintains the 2021–2026 timeline + support channels.
- **OG Image (`public/og.png`):**
  - Re-captured at `1200×630` from the updated multi-disciplinary Hero.

---

## 6. What's Left to the Builder

1. Exact `ffmpeg` encoding parameters (`CRF`, max bitrate, audio bitrate) to keep both MP4 files crisp and well under `15 MB` each while preserving smooth `50fps`/`60fps` playback and generating clean WebP posters.
2. Exact asymmetric grid proportions in `VisualDesk.astro` so the mix of portrait (`2:3`) and landscape (`3:2`) photos plus `9:16` and `16:9` videos stays balanced across `1440px` desktop, `768px–1024px` tablet, and `390px` mobile without awkward whitespace or horizontal overflow.
3. Exact Hero telemetry 3-metric labels (replacing `Leaves-Guardian v0.4.0`-only focus with balanced cross-disciplinary counts, e.g., `Code` / `Photos` / `Reels` or verified multi-discipline figures).
4. Updating `tests/data-seo.test.mjs` and Playwright verification (`verify-site.mjs` + `axe-core`) to cover the new filter tabs, photo EXIF lightbox keyboard flow (`Enter` -> `Next` -> `Escape` focus return), video element readiness, and relocated `SignalLab` inside `/work/leaves-guardian/`.
