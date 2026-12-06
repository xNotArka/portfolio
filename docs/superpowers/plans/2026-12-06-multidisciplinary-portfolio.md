# Multi-Disciplinary Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transform `xnotarka-portfolio` from a Leaves-Guardian-centric site into Rafa Dito Saksono's multi-disciplinary personal portfolio featuring Software Engineering, `Canon EOS R50` Photography (with EXIF lightbox), and `Premiere Pro` Videography/Editing reels, while relocating `SignalLab` into `/work/leaves-guardian/`.

**Architecture:** `src/data/site.ts` holds core identity, 4-domain capabilities, navigation/UI copy (`EN / ID`), and Code case studies, while a dedicated `src/data/media.ts` manages Photography and Video & Editing collections so future non-code disciplines can be added cleanly. Home (`/`) pairs a unified discipline filter (`All`, `Code`, `Photography`, `Video & Editing`) across `#work` and `VisualDesk.astro` (`#studio`), moves `SignalLab.astro` into `/work/leaves-guardian/`, updates Header navigation (`Studio` `#studio`), and enriches Schema.org JSON-LD for Google Search.

**Tech Stack:** Astro 7 (`astro:assets`, `@astrojs/sitemap`, `ClientRouter`), TypeScript 6, GSAP 3 + ScrollTrigger, Lenis, OGL, Python PIL (`exif_transpose`), `ffmpeg`, Node.js `node --test`, Playwright + `axe-core`.

**Spec:** `docs/superpowers/specs/2026-12-06-multidisciplinary-portfolio-design.md`

---

## Global Constraints

- Identity: `Rafa Dito Saksono` (`@xNotArka`, `Xoira Labs`), `Kendal, Central Java / Jawa Tengah, Indonesia`, `https://xnotarka.web.id`, `rafadito438@gmail.com`.
- Originals in `D:\Premiere\Ekspor\`, `D:\Lightroom\CFD\`, `E:\kamera\100CANON\` must never be modified.
- All 5 photos copied to `src/assets/media/` must apply `ImageOps.exif_transpose()` so portrait/landscape orientation is baked into pixel orientation.
- Compressed web MP4 copies in `public/media/` (`tinzzstore-reel.mp4`, `carnival-doc.mp4`) must be `H.264` (`yuv420p`, `+faststart`) and strictly `< 15 MB` each, paired with WebP poster frames.
- `SignalLab.astro` must not render on `/`; it renders exclusively inside `/work/leaves-guardian/`.
- Header nav replaces `Systems` (`#systems`) with `Studio` (`#studio` / `/#studio`).
- `DESIGN.md` & `antislop`: zero em-dashes (`—`) in UI copy, WCAG AA/AAA contrast (`>= 4.5:1`), `>= 44px` tap targets, `Escape` closes lightbox & mobile menu with focus return, zero horizontal overflow at `1440×900` and `390×844`.

## Review Focus

1. EXIF-transposed photos in `src/assets/media/` must match natural upright orientation (vertical shots stay portrait, horizontal shots stay landscape) and render cleanly inside both the asymmetric grid and lightbox modal without awkward cropping.
2. Both HTML5 `<video>` players (`9:16` vertical and `16:9` landscape) must load metadata/posters cleanly, pause sibling videos when one plays, pause on `astro:before-swap`, and stay `< 15 MB` per MP4 file.
3. The unified discipline filter (`All`, `Code`, `Photography`, `Video & Editing`) must show/hide `#work-code`, `#studio-photo`, and `#studio-video` with zero duplicate entries and call `ScrollTrigger.refresh()` without breaking `[data-manifesto]`.
4. Keyboard navigation of the EXIF lightbox (`Enter`/`Space` open -> `ArrowLeft`/`ArrowRight` -> `Escape` close) must trap/restore focus cleanly to the triggering photo button and stay bilingual across `EN <-> ID` switches.
5. `SignalLab.astro` relocated to `/work/leaves-guardian/` must preserve all 3 scenarios, mascot operator status pill, and `EN <-> ID` reactivity, while `Base.astro` emits updated multi-disciplinary `Person.knowsAbout` JSON-LD and `robots`/`sitemap` remain valid.

---

### Task 1: Export EXIF-Oriented Photos & Web-Optimized Video Reels + Posters

**Files:**
- Create: `src/assets/media/cfd-portrait.jpg`, `src/assets/media/ferry-crossing.jpg`, `src/assets/media/turf-candid.jpg`, `src/assets/media/ungasan-cliff.jpg`, `src/assets/media/natya-signage.jpg`
- Create: `public/media/tinzzstore-reel.mp4`, `public/media/tinzzstore-poster.webp`, `public/media/carnival-doc.mp4`, `public/media/carnival-poster.webp`

**Interfaces:**
- Produces: 5 upright JPEGs in `src/assets/media/` for Astro `<Image />`, plus 2 `< 15 MB` H.264 MP4s and 2 WebP posters in `public/media/`.

- [ ] **Step 1: Export and EXIF-transpose the 5 Canon EOS R50 photos into `src/assets/media/`**

Run Python PIL script using `ImageOps.exif_transpose()` (saving JPEG quality 92, max long edge 2000px, recording exact upright `(width, height)` for each photo).

- [ ] **Step 2: Transcode web-optimized MP4 copies (`< 15 MB`) and extract WebP posters into `public/media/`**

Run `ffmpeg` (`-c:v libx264 -pix_fmt yuv420p -preset medium -crf 25 -movflags +faststart -c:a aac -b:a 128k`, keeping `720×1280` 60fps for `tinzzstore-reel.mp4` and `1280×720` 50fps for `carnival-doc.mp4`) and extract clean WebP posters (`tinzzstore-poster.webp` at `ss 11`, `carnival-poster.webp` at `ss 4`).

- [ ] **Step 3: Verify file sizes, upright dimensions, and visual quality**

Run Python/ffprobe verification asserting all 5 photos exist, both MP4s are `> 100 KB` and `< 15 MB`, and inspect transposed images with `read_file` to confirm zero sideways rotation.

---

### Task 2: Create Modular `src/data/media.ts`, Update `src/data/site.ts` & Enrich SEO Schema

**Files:**
- Create: `src/data/media.ts`
- Modify: `src/data/site.ts`
- Modify: `src/layouts/Base.astro`
- Modify: `tests/data-seo.test.mjs`

**Interfaces:**
- Produces in `src/data/media.ts`: `PhotoWork`, `VideoWork`, `photos: PhotoWork[]`, `videos: VideoWork[]`.
- Produces in `src/data/site.ts`: 4 `stackDomains`, updated `role`/`description`, updated `copy.en`/`copy.id` (`navStudio`, `filterAll`, `filterCode`, `filterPhoto`, `filterVideo`, `studioEyebrow`, `studioHeading`, EXIF labels, video labels, updated Hero metrics/CTAs).

- [ ] **Step 1: Update `tests/data-seo.test.mjs` with failing tests for multi-disciplinary data, 4 domains, media schema, and `Person.knowsAbout`**
- [ ] **Step 2: Run `node --test tests/data-seo.test.mjs` to verify RED failure**
- [ ] **Step 3: Create `src/data/media.ts`, update `src/data/site.ts` (4 domains + EN/ID parity + zero em-dashes), and enrich `src/layouts/Base.astro` JSON-LD `Person.knowsAbout`**
- [ ] **Step 4: Run `node --test tests/data-seo.test.mjs` to verify GREEN pass**

---

### Task 3: Build `VisualDesk.astro` (Photo EXIF Gallery + Lightbox + Video Reels) & Responsive Styles

**Files:**
- Create: `src/components/VisualDesk.astro`
- Modify: `src/styles/base.css`

**Interfaces:**
- Consumes: `photos`, `videos` from `../data/media`, `copy` from `../data/site`, `getLang` from `../motion/i18n`, `onPage` from `../engine`, `triggerSignalPulse` from `../motion/signal`.
- Exposes DOM hooks: `#studio`, `[data-discipline-block="photo"]`, `[data-discipline-block="video"]`, `[data-photo-open]`, `[data-lightbox]`, `[data-reel-video]`.

- [ ] **Step 1: Create `src/components/VisualDesk.astro` with asymmetric photo grid, accessible EXIF lightbox (`Escape`, Prev/Next, focus return, `EN / ID` reactivity), and native HTML5 video cards (`9:16` + `16:9`) with pause-on-swap cleanup**
- [ ] **Step 2: Add responsive styles in `src/styles/base.css` (4px scale, 2x2 desktop domain grid, asymmetric photo masonry/grid, side-by-side `9:16` + `16:9` reel stage, accessible lightbox dialog, and mobile `<= 768px` stacking)**

---

### Task 4: Rewire Home (`index.astro`), Navigation (`Header.astro`), Case Study (`[slug].astro`), and About (`about.astro`)

**Files:**
- Modify: `src/components/Header.astro`
- Modify: `src/pages/index.astro`
- Modify: `src/pages/work/[slug].astro`
- Modify: `src/pages/about.astro`
- Modify: `src/pages/404.astro`
- Modify: `tests/data-seo.test.mjs`

- [ ] **Step 1: Add assertions in `tests/data-seo.test.mjs` checking `/` renders `#studio`, filter buttons, zero `#systems` / `SignalLab` on `/`, `SignalLab` rendered inside `/work/leaves-guardian/`, and `Header` links to `#studio`**
- [ ] **Step 2: Run `npm run build; node --test tests/data-seo.test.mjs` to watch RED failure**
- [ ] **Step 3: Update `Header.astro` (`Studio` `#studio`), `index.astro` (multi-disciplinary Hero, unified filter across `#work-code` + `#studio-photo` + `#studio-video` with `ScrollTrigger.refresh()`, `<VisualDesk />`, 4-domain manifesto), `[slug].astro` (mount `<SignalLab />` for `leaves-guardian`, word-boundary meta description trim), `about.astro` (multi-disciplinary bio & gear in facts ledger), and `404.astro` (`Studio` route label)**
- [ ] **Step 4: Run `astro.cmd check; npm run build; node --test tests/data-seo.test.mjs` to verify GREEN pass**

---

### Task 5: End-to-End Browser Verification (`playwright` + `axe-core`), Refresh `public/og.png` & Final Review

**Files:**
- Modify: `public/og.png`
- Update scratch verification script: `verify-site.mjs`

- [ ] **Step 1: Extend `verify-site.mjs` to test discipline filter (`Code`/`Photography`/`Video & Editing`/`All`), EXIF lightbox open/next/Escape focus return, `<video>` metadata load (`duration > 0`, `videoWidth > 0`), upright photo rendering, relocated `SignalLab` on `/work/leaves-guardian/`, `axe-core` across all routes, `0` console/page errors, `0` overflow at `1440×900` and `390×844`, and capture fresh `public/og.png`**
- [ ] **Step 2: Run full check (`astro.cmd check`, `npm run build`, `node --test`, `verify-site.mjs`) and visually inspect updated desktop/mobile screenshots via `read_file`**
- [ ] **Step 3: Dispatch Final Code Reviewer (`research` subagent) against the new spec and plan, resolve any Important/Critical findings, and rebuild**
