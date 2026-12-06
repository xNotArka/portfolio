# Mascot, Data Refinement & Google Search Indexing Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Update `xnotarka-portfolio` with verified identity/contact data, restrict showcased work strictly to the `Leaves-Guardian` ecosystem, integrate a cleanly remade banner and crisp mascot across Home/SignalLab/About, and configure complete Google Search indexing metadata.

**Architecture:** All portfolio data and bilingual `EN / ID` strings live centrally in `src/data/site.ts` and `src/motion/i18n.ts`, feeding static Astro routes (`/`, `/about/`, `/work/leaves-guardian/`, `/work/leaves-guardian-docs/`, `/404`). Visual assets (`xnotarka-avatar.png` and remade text-free `hero-banner.webp`) are imported through `astro:assets` `<Image />` and paired with live HTML/SVG telemetry typography, while `Base.astro`, `robots.txt`, and `@astrojs/sitemap` enforce canonical URLs, `noindex` on 404, and Schema.org `@graph` structured data under `https://xnotarka.web.id`.

**Tech Stack:** Astro 7 (`@astrojs/sitemap`, `astro:assets`, `ClientRouter`), TypeScript 6, GSAP 3, Lenis, OGL, Node.js `>=22` (`node --test`), Playwright + `axe-core`.

**Spec:** `docs/superpowers/specs/2026-12-06-mascot-and-data-refinement-design.md`

---

## Global Constraints

- Identity: `Rafa Dito Saksono` (`@xNotArka`), Studio: `Xoira Labs` (remove `Royal Engine Studio`), Location: `Kendal, Central Java, Indonesia` / `Kendal, Jawa Tengah, Indonesia` (`UTC+7`).
- Production Domain: `https://xnotarka.web.id`; Direct Email: `rafadito438@gmail.com` (`emailPlaceholder: false`).
- Project Scope: Strictly `Leaves-Guardian` (`01`) and `Leaves-Guardian Docs` (`02`); zero mentions or fetches of `Spike`, `plus-home.github.io`, `xnotarka-system`, `xoira-private-systems`, `todolist`, `Latihan`, `pack`, or `Tinzstore`.
- Google Search Indexing: `robots.txt` allows `/` and points to `https://xnotarka.web.id/sitemap-index.xml`; indexable pages emit `index, follow` + canonical + Schema.org JSON-LD; `404.astro` emits `noindex, nofollow`.
- Visual & Copy Rules (`DESIGN.md`, `antislop`, `unslop`): Ground `#090C0B`, Surface `#101614`, Surface-2 `#17201C`, Ink `#EFF3F0`, Muted `#9CA8A1`, Accent `#3FB950`, Pine `#14533D`; zero em-dashes (`—`) in UI copy; zero baked-in raster text in `hero-banner.webp`; WCAG AA/AAA contrast (`>= 4.5:1` / `>= 7:1` on ink); `prefers-reduced-motion` respected; `>= 44px` tap targets; zero horizontal overflow on `390px` mobile.
- Repository Note: Workspace has no `.git` directory; verify each task via `node --test`, `npx astro check`, `npm run build`, and Playwright instead of git commits.

## Review Focus

1. Switching `EN <-> ID` after interacting with Signal Lab scenarios must translate active Signal Lab status, summary, and logs without breaking `[data-manifesto]` word spans.
2. Navigating via Astro `ClientRouter` (`/` -> `/about/` -> `/work/leaves-guardian/` -> `/`) must cleanly re-bind Signal Lab buttons, Case Diagram nodes, and Footer copy actions without duplicate listeners.
3. Remade `src/assets/hero-banner.webp` must contain zero baked-in raster text and stay sharp alongside `xnotarka-avatar.png` at both `1440×900` and `390×844` without clipping or overflow.
4. `dist/404.html` must carry `noindex, nofollow` and never appear in `dist/sitemap-0.xml`, while `dist/robots.txt` and all canonical tags resolve strictly to `https://xnotarka.web.id`.
5. No leftover strings (`xnotarka.dev`, `hello@xnotarka.dev`, `Royal Engine Studio`, `Spike`, `66 commits`, `/ 05`) may survive in HTML output, JSON-LD, SVG diagrams, or JS bundles.

---

### Task 1: Remake High-Resolution Mascot Banner & Sharpen Avatar

**Files:**
- Modify: `src/assets/hero-banner.webp`
- Modify (if upscaled): `src/assets/xnotarka-avatar.png`

**Interfaces:**
- Produces: Text-free landscape artwork at `src/assets/hero-banner.webp` (`width >= 1600`, `height >= 720`, aspect ~2.2:1) and crisp square mascot portrait at `src/assets/xnotarka-avatar.png` (`width >= 460`, `height >= 460`, 1:1) usable by Astro `astro:assets` `<Image />`.

- [ ] **Step 1: Inspect current baseline dimensions**

Run:
```powershell
python -c "from PIL import Image; print(Image.open('src/assets/hero-banner.webp').size, Image.open('src/assets/xnotarka-avatar.png').size)"
```
Expected: `(1024, 468) (460, 460)`.

- [ ] **Step 2: Generate clean high-resolution `hero-banner.webp` and crisp `xnotarka-avatar.png` via `image-generator`**

Invoke `image-generator` referencing `src/assets/xnotarka-avatar.png` and `src/assets/hero-banner.webp` with explicit constraints:
- Keep the exact character design (anime boy with messy dark navy-charcoal hair and curved ahoge, thin rectangular glasses, bright emerald-teal eyes, dark charcoal cardigan over white collared shirt).
- Remove ALL text, badges, dividers, and GitHub stats completely.
- Place the character on the right third facing slightly left/viewer against a calm nocturnal pine-forest/horizon atmosphere harmonized with `#090C0B` obsidian shadow on the left two-thirds so live HTML/SVG typography sits cleanly over calm dark space.
- Export high-resolution `src/assets/hero-banner.webp` (`>= 1600px` wide) and refresh/upscale `src/assets/xnotarka-avatar.png` (`>= 800×800`) if softness appears, matching the nocturnal background `#090C0B`.

- [ ] **Step 3: Verify new asset dimensions, format, and zero baked-in text**

Run:
```powershell
python -c "from PIL import Image; b=Image.open('src/assets/hero-banner.webp'); a=Image.open('src/assets/xnotarka-avatar.png'); assert b.size[0]>=1500 and b.size[0]>b.size[1]; assert a.size[0]>=460 and a.size[0]==a.size[1]; print('OK', b.size, a.size)"
```
Expected: `OK` with `hero-banner.webp` width `>= 1500` and square `xnotarka-avatar.png`. Also inspect both images with `read_file` to confirm character likeness and zero text artifacts.

---

### Task 2: Refine Identity Data, `Leaves-Guardian` Scope & Full `EN / ID` Dictionary

**Files:**
- Modify: `astro.config.mjs:1-15`
- Modify: `src/data/site.ts:1-587`
- Modify: `src/motion/i18n.ts:1-111`
- Create: `tests/data-seo.test.mjs`

**Interfaces:**
- Produces in `src/data/site.ts`:
  - `site.realName: 'Rafa Dito Saksono'`, `site.org: 'Xoira Labs'` (`secondaryOrg` removed)
  - `site.location: { en: string; id: string }` (or bilingual getter/copy keys for `Kendal, Central Java, Indonesia` / `Kendal, Jawa Tengah, Indonesia`)
  - `site.url: 'https://xnotarka.web.id'`, `site.email: 'rafadito438@gmail.com'`, `site.emailPlaceholder: false`
  - `site.githubSnapshot`: `{ username: 'xNotArka', publicRepos: 11, stars: 2, followers: 3, flagshipVersion: 'v0.4.0', joined: 'Oct 2021' }` (no unverified `66` commits)
  - `projects: Project[]` containing strictly `'leaves-guardian'` (`01`, `version: 'v0.4.0'`) and `'leaves-guardian-docs'` (`02`, referencing both `https://leavesguardian.enginelabs.my.id/` and `https://leaves-guardian-lib.vercel.app`)
  - `copy.en` & `copy.id` including all Signal Lab, Hero telemetry, About ledger, Case Study meta, and Footer labels (`email`, `copyEmail`, `channels`, `telemetry`, `origin`, `localTime`, `studio`, etc.) without em-dashes (`—`).
- Consumes in `src/motion/i18n.ts`: `copy`, `projects`, `site`, `Lang` from `../data/site`, plus dispatches a custom `xnotarka:langchange` event (or callback hook) so `SignalLab.astro` re-renders its active scenario text cleanly in the selected language.

- [ ] **Step 1: Write failing data & i18n verification tests in `tests/data-seo.test.mjs`**

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

test('site.ts contains verified Rafa Dito Saksono identity and strictly Leaves-Guardian projects', () => {
  const src = fs.readFileSync('src/data/site.ts', 'utf8');
  assert.match(src, /Rafa Dito Saksono/);
  assert.match(src, /Xoira Labs/);
  assert.match(src, /https:\/\/xnotarka\.web\.id/);
  assert.match(src, /rafadito438@gmail\.com/);
  for (const forbidden of ['xnotarka.dev', 'hello@xnotarka.dev', 'Royal Engine Studio', 'spike-cloud', 'xnotarka-system', 'xoira-private-systems', 'plus-home.github.io', 'Spike Cloud']) {
    assert.equal(src.includes(forbidden), false, `Unexpected stale string: ${forbidden}`);
  }
  assert.equal(src.includes('—'), false, 'No em-dash allowed in UI copy');
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test tests/data-seo.test.mjs`
Expected: FAIL (`Rafa Dito Saksono` missing, stale strings present).

- [ ] **Step 3: Update `astro.config.mjs`, `src/data/site.ts`, and `src/motion/i18n.ts`**

- Set `site: 'https://xnotarka.web.id'` in `astro.config.mjs`.
- Update `site`, `projects`, `timeline`, and `copy` in `src/data/site.ts` per Interfaces above; ensure `copy.en` and `copy.id` have identical key sets and zero em-dashes (`—`), and ensure `CaseStudy` metadata (`Discipline`, `Release`, `Year`, `Stack`), `About` ledger (`Name / Handle`, `Studio`, `Location`, `GitHub Member`, `GitHub Stats`), `SignalLab` scenarios (`handshake`, `backoff`, `memory`, `default`), and `Footer` headings have both `en` and `id` entries.
- Update `src/motion/i18n.ts` to sync dynamic `site.timeline`, `site.stackDomains`, `projects`, and dispatch `window.dispatchEvent(new CustomEvent('xnotarka:langchange', { detail: { lang } }))` inside `applyLang`.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test tests/data-seo.test.mjs`
Expected: PASS.

---

### Task 3: Configure Google Search Indexing, `robots.txt`, Canonical, Schema.org `@graph` & `404` Noindex

**Files:**
- Modify: `public/robots.txt:1-3`
- Modify: `src/layouts/Base.astro:1-107`
- Modify: `src/pages/404.astro:1-65`
- Modify: `src/pages/work/[slug].astro:1-128`
- Modify: `tests/data-seo.test.mjs`

**Interfaces:**
- Consumes: `site` (`url`, `realName`, `handle`, `org`, `email`, `socials`, `role`, `description`) and `projects` from `src/data/site.ts`.
- Produces in `src/layouts/Base.astro`: props `{ title?: string; description?: string; image?: string; hideFooter?: boolean; noindex?: boolean; extraSchema?: Record<string, unknown>[] }`.

- [ ] **Step 1: Add build-output SEO & indexing assertions to `tests/data-seo.test.mjs`**

Add tests checking built `dist/`:
- `dist/robots.txt` contains `Sitemap: https://xnotarka.web.id/sitemap-index.xml` and `Allow: /`.
- `dist/sitemap-index.xml` and `dist/sitemap-0.xml` list `https://xnotarka.web.id/`, `https://xnotarka.web.id/about/`, `https://xnotarka.web.id/work/leaves-guardian/`, `https://xnotarka.web.id/work/leaves-guardian-docs/`, and do NOT list `404`, `spike-cloud`, `xnotarka-system`, or `xoira-private-systems`.
- `dist/404.html` contains `<meta name="robots" content="noindex, nofollow">` and omits `rel="canonical"`.
- `dist/index.html`, `dist/about/index.html`, `dist/work/leaves-guardian/index.html`, and `dist/work/leaves-guardian-docs/index.html` contain `<meta name="robots" content="index, follow`, `<link rel="canonical" href="https://xnotarka.web.id/...`, `application/ld+json` with `Rafa Dito Saksono` and `https://xnotarka.web.id`, and dynamic `01 / 02` / `02 / 02` counters (no `/ 05`).

- [ ] **Step 2: Run test + build to verify SEO checks currently fail**

Run: `npm run build; node --test tests/data-seo.test.mjs`
Expected: FAIL on `robots.txt`, `noindex` on `404.html`, `canonical` domain, and `/ 05` counter.

- [ ] **Step 3: Implement SEO metadata in `public/robots.txt`, `src/layouts/Base.astro`, `src/pages/404.astro`, and `src/pages/work/[slug].astro`**

- Update `public/robots.txt` sitemap URL to `https://xnotarka.web.id/sitemap-index.xml`.
- Update `src/layouts/Base.astro`:
  - Emit `<meta name="robots" content="noindex, nofollow" />` when `noindex` is true, else `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />` + `<link rel="canonical" href={canonical} />`.
  - Add `<meta name="author" content={site.realName} />`, `og:site_name` (`xNotArka`), `og:locale` (`en_US`), `og:locale:alternate` (`id_ID`).
  - Upgrade JSON-LD to `@graph` containing `Person` (`Rafa Dito Saksono`, `alternateName: ['xNotArka', '@xNotArka']`, `email: mailto:rafadito438@gmail.com`, `worksFor: { '@type': 'Organization', name: 'Xoira Labs' }`, `address`, `sameAs`) and `WebSite` (`url: site.url`, `inLanguage: ['en', 'id']`), plus any `extraSchema` entries.
- Update `src/pages/404.astro` to pass `noindex={true}` and list the 4 real routes (`/`, `/work/leaves-guardian/`, `/work/leaves-guardian-docs/`, `/about/`), removing `Spike` or stale assumptions.
- Update `src/pages/work/[slug].astro` to render `{project.index} / {String(projects.length).padStart(2, '0')}`, wire `data-i18n` on meta `<dt>` labels (`Discipline`, `Release`, `Year`, `Stack`), and pass `SoftwareSourceCode` / `TechArticle` structured data via `extraSchema`.

- [ ] **Step 4: Build and run tests to verify SEO checks pass**

Run: `npm run build; node --test tests/data-seo.test.mjs`
Expected: PASS.

---

### Task 4: Integrate Mascot, Clean Up `SignalLab`, and Update `Hero`, `About` & `Footer`

**Files:**
- Modify: `src/pages/index.astro:1-177`
- Modify: `src/components/SignalLab.astro:1-490`
- Modify: `src/pages/about.astro:1-92`
- Modify: `src/components/Footer.astro:1-91`
- Modify: `src/styles/base.css`
- Delete unused diagrams: `public/diagrams/spike-cloud.svg`, `public/diagrams/xnotarka-system.svg`, `public/diagrams/xoira-private-systems.svg`

**Interfaces:**
- Consumes: `src/assets/xnotarka-avatar.png`, `src/assets/hero-banner.webp` via `import { Image } from 'astro:assets'`; `site`, `projects`, `copy` from `../data/site`; `getLang` from `../motion/i18n`; `onPage` from `../engine`; `triggerSignalPulse` from `../motion/signal`.

- [ ] **Step 1: Add DOM/layout assertions for mascot integration and repo explorer removal in `tests/data-seo.test.mjs`**

Assert in built `dist/index.html` and `dist/about/index.html`:
- `dist/index.html` does NOT contain `data-repo-explorer` or `api.github.com/users/xNotArka/repos`.
- `dist/index.html` renders the mascot operator `<img>` inside `.hero-specimen` and Signal Lab operator status badge.
- `dist/about/index.html` renders both the crisp mascot portrait `<img>` and the remade `hero-banner` `<img>` with live HTML/SVG metadata (`Rafa Dito Saksono`, `Xoira Labs`, `06°55'S · 110°12'E`).
- `dist/index.html` footer contains `mailto:rafadito438@gmail.com` and `data-copy-value="rafadito438@gmail.com"`.

- [ ] **Step 2: Run build & test to verify new assertions fail before UI edits**

Run: `npm run build; node --test tests/data-seo.test.mjs`
Expected: FAIL on `data-repo-explorer` still present and missing mascot/email elements.

- [ ] **Step 3: Implement UI updates across `index.astro`, `SignalLab.astro`, `about.astro`, `Footer.astro`, and `base.css`**

- **`src/pages/index.astro`:**
  - Update Hero telemetry specimen (`.hero-specimen`) to show a compact operator identity strip featuring `<Image src={avatarImg} ... />` (`44×44` rounded square with `#3FB950` live dot), `Rafa Dito Saksono · @xNotArka`, and `Xoira Labs`, plus verified telemetry metrics (`11` Repos, `2` Stars, `v0.4.0` Flagship).
  - Add `data-i18n` attributes on `workHeading`, `heroIntro`, etc. matching `site.ts` (`Two systems powering the Leaves-Guardian ecosystem.` / Indonesian equivalent).
- **`src/components/SignalLab.astro`:**
  - Remove `[data-repo-explorer]` markup, `initialRepos` array, and the GitHub `fetch` script completely.
  - Add a compact mascot operator status pill inside `.relay-deck__top` (`<Image src={avatarImg} ... />` `32×32` + dynamic `[data-sim-operator]` text switching across `READY`, `401 PURGE`, `503 DROP`, `L2 EVICT`).
  - Store bilingual `en` / `id` scenario strings in `SignalLab.astro` and listen to `xnotarka:langchange` (cleaned up inside `onPage` return callback!) alongside `getLang()` on mount so clicking a scenario OR toggling `EN / ID` always displays matching localized text.
- **`src/pages/about.astro`:**
  - Replace the SVG-only `.about-crest` graphic with a crisp telemetry-framed mascot portrait (`<Image src={avatarImg} ... />`) paired with clean coordinates (`06°55'S · 110°12'E · UTC+7 · ONLINE`) and `Xoira Labs` caption.
  - Add a clean editorial banner showcase card displaying `<Image src={bannerImg} ... />` (`hero-banner.webp`, text-free) overlaid on its calm left negative space with crisp live HTML/SVG identity typography (`xNotArka`, `Rafa Dito Saksono · Xoira Labs`, `Kendal, Jawa Tengah`, `Leaves-Guardian v0.4.0`).
  - Update `.facts-ledger` with localized `data-i18n` labels (`Name / Handle`, `Studio`, `Location`, `Direct Email`, `GitHub Member`, `GitHub Stats`).
- **`src/components/Footer.astro`:**
  - Add direct email action (`mailto:rafadito438@gmail.com` or copy email button `data-copy-value="rafadito438@gmail.com"`) alongside GitHub profile button, show `Studio: Xoira Labs`, and translate all Footer column titles & labels via `data-i18n`.
- **`src/styles/base.css`:**
  - Add clean styling for `.specimen-operator`, `.relay-operator`, `.about-portrait`, and `.about-banner` on the 4px spacing grid, preserving >= 7:1 text contrast over any gradient scrim on `.about-banner`, >= 44px touch targets, and clean stacking at `<= 1024px` and `<= 768px`.
- Delete unused `public/diagrams/spike-cloud.svg`, `public/diagrams/xnotarka-system.svg`, `public/diagrams/xoira-private-systems.svg`.

- [ ] **Step 4: Run `astro check`, `npm run build`, and `node --test`**

Run: `npx astro check; npm run build; node --test tests/data-seo.test.mjs`
Expected: Zero TypeScript/Astro errors, clean build, all `data-seo.test.mjs` tests PASS.

---

### Task 5: End-to-End Browser Verification, Accessibility (`axe-core`) & Refresh `public/og.png`

**Files:**
- Create (temporary scratch or script): `tests/verify-site.mjs` (or run in artifact scratch dir)
- Modify: `public/og.png`

- [ ] **Step 1: Run Playwright end-to-end verification against `astro preview`**

Start `npm run preview` in background or inside a self-contained Playwright verification script testing desktop (`1440×900`) and mobile (`390×844`):
- Visit `/`, `/about/`, `/work/leaves-guardian/`, `/work/leaves-guardian-docs/`, `/404`.
- Assert zero `console.error` and zero `pageerror`.
- Assert every `<img>` has `complete === true && naturalWidth > 0`.
- Assert `document.documentElement.scrollWidth <= window.innerWidth` at both `1440px` and `390px`.
- Run `axe-core` audit on `/`, `/about/`, and `/work/leaves-guardian/` asserting zero critical/serious violations.
- Click through every interactive element and log evidence:
  - `EN` -> `ID` language toggle updates Hero, Signal Lab, About, and Footer copy; `ID` -> `EN` restores English.
  - Signal Lab buttons `01`, `02`, `03`, and `Reset relay` update pill, operator badge, node states, and log rows.
  - Work index row navigates to `/work/leaves-guardian/`; Case Diagram node buttons update active detail panel.
  - Footer `Copy email` (`rafadito438@gmail.com`) updates live status text.
  - Mobile `Menu` button opens `#mobile-menu` and `Escape` closes it cleanly.
- Capture a fresh `1200×630` screenshot of `/` Hero (with loader hidden) to `public/og.png`.

- [ ] **Step 2: Rebuild and re-run automated test suite after `public/og.png` refresh**

Run: `npx astro check; npm run build; node --test tests/data-seo.test.mjs`
Expected: PASS across typecheck, build, and SEO/data assertions, with refreshed `dist/og.png` verified via `read_file`.
