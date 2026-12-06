# Design Spec — Mascot Integration, Banner Remake & Portfolio Data Refinement

Date: 2026-12-06  
Project: `xnotarka-portfolio`  
Selected Approach: **Approach A — Editorial Portrait & Clean Banner Remake**

---

## 1. Intent & Why

The current portfolio has three concrete gaps that weaken credibility and visual polish:

1. **Outdated and placeholder profile data:** `src/data/site.ts` and `astro.config.mjs` still use placeholder values (`https://xnotarka.dev`, `hello@xnotarka.dev`), an incomplete personal name (`Rafa Dito`), a secondary studio name (`Royal Engine Studio`) the owner does not want emphasized, and untranslated UI strings in `ID` mode across `SignalLab.astro`, `Footer.astro`, `about.astro`, and `work/[slug].astro`.
2. **Unwanted projects exposed:** The site currently presents five projects (`Leaves-Guardian`, `Leaves-Guardian Docs`, `Spike Cloud`, `xNotArka Identity System`, and a `placeholder: true` private slot) plus a `Live GitHub Repository Explorer` in `SignalLab.astro` that lists `Spike` and `plus-home.github.io` and fetches unrelated public repositories (`todolist`, `Latihan`, `pack`, `Tinzstore-Buat-Kamuhh-ihh`). The owner explicitly wants **only the Leaves-Guardian ecosystem** showcased.
3. **Unused mascot and blurry raster banner:** `src/assets/xnotarka-avatar.png` (`460×460` PNG) is unused, and `src/assets/hero-banner.webp` (`1024×468` WEBP) is unused and visibly soft/pixelated with outdated rasterized text (`66 commits`, `Tauri`, `Next.js`, etc.) baked into the image.

This refinement aligns every piece of copy, metadata, and visual asset with the real **Rafa Dito Saksono (`@xNotArka` / Xoira Labs)** identity and **Leaves-Guardian** flagship work while integrating the mascot cleanly into the existing nocturnal botanical-telemetry aesthetic (`#090C0B` ground, `#14533D` pine, `#3FB950` signal green).

---

## 2. Goals, Non-Goals & Anti-Goals

### Goals
- **Verified identity & contact wiring:**
  - Name: `Rafa Dito Saksono` (`@xNotArka`)
  - Studio: `Xoira Labs` (remove `Royal Engine Studio`)
  - Location: `Kendal, Central Java, Indonesia` (EN) / `Kendal, Jawa Tengah, Indonesia` (ID), `UTC+7`
  - Production URL: `https://xnotarka.web.id` (update `site.ts`, `astro.config.mjs`, `public/robots.txt`, canonical & OG tags)
  - Direct contact email: `rafadito438@gmail.com` (`emailPlaceholder: false`, exposed via `mailto:` and copy-email action in `Footer.astro` and `Base.astro` JSON-LD / metadata as appropriate)
  - Keep verified channels: GitHub (`https://github.com/xNotArka`), Leaves-Guardian Docs (`https://leavesguardian.enginelabs.my.id/`), Trakteer (`https://trakteer.id/xNotArka/gift`), SociaBuzz (`https://sociabuzz.com/xnotarka`), Tako (`https://tako.id/xNotArka`).
- **Google Search indexing & SEO readiness:**
  - `public/robots.txt`: `User-agent: *`, `Allow: /`, `Sitemap: https://xnotarka.web.id/sitemap-index.xml`.
  - `astro.config.mjs`: `site: 'https://xnotarka.web.id'` with `@astrojs/sitemap()` generating `sitemap-index.xml` and `sitemap-0.xml` for all indexable routes (`/`, `/about/`, `/work/leaves-guardian/`, `/work/leaves-guardian-docs/`).
  - `src/layouts/Base.astro`: explicit `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />` by default, with a `noindex?: boolean` prop so `src/pages/404.astro` emits `<meta name="robots" content="noindex, nofollow" />` and omits canonical/sitemap pollution.
  - Rich metadata & Schema.org JSON-LD (`@graph`): `Person` (`Rafa Dito Saksono`, `alternateName: ['xNotArka', '@xNotArka']`, `worksFor: Xoira Labs`, `email: mailto:rafadito438@gmail.com`, `Kendal, Central Java, ID`, `sameAs`), `WebSite` (`https://xnotarka.web.id`, `inLanguage: ['en', 'id']`), plus `SoftwareSourceCode` / `TechArticle` structured data on case study pages (`work/[slug].astro`), OpenGraph (`og:site_name`, `og:locale`, `og:image`), and refreshed `public/og.png` (`1200×630`).
- **Focused Leaves-Guardian project scope:**
  - Narrow `projects` in `src/data/site.ts` to **two entries**:
    1. `01` — `Leaves-Guardian` (`https://github.com/xNotArka/Leaves-Guardian`)
    2. `02` — `Leaves-Guardian Docs` (`https://github.com/xNotArka/Leaves-Guardian-libs`, live at `https://leavesguardian.enginelabs.my.id/` and mirror `https://leaves-guardian-lib.vercel.app`)
  - Update hero/section headings (`"Five systems..."` -> accurately reflect the two-part Leaves-Guardian ecosystem: runtime library + bilingual documentation).
  - Remove `Spike Cloud`, `xNotArka Identity System`, and `xoira-private-systems` from `projects`, and remove project-specific mentions of `Spike Cloud` and `plus-home.github.io` from `site.timeline`.
  - Remove the `Live GitHub Repository Explorer` (`[data-repo-explorer]`) and its live `api.github.com/users/xNotArka/repos` fetch from `SignalLab.astro` so unrelated repositories never surface.
  - Fix hardcoded `/ 05` project counter in `src/pages/work/[slug].astro` to derive dynamically from `projects.length` (`01 / 02`, `02 / 02`).
  - Reconcile version tag cleanly (`Leaves-Guardian` `package.json` is `0.4.0` while GitHub README mentions `v0.4.1`; present `v0.4.0` / `v0.4.1` accurately or standardize on verified release metadata without inventing numbers).
- **Complete `EN / ID` bilingual parity:**
  - Ensure all user-facing labels in Hero telemetry, Work index, Signal Lab (including scenario pills/logs/captions or interactive translations), About facts ledger, Case Study meta labels (`Discipline`, `Release`, `Year`, `Stack`), and Footer (`Channels`, `Telemetry`, `Origin`, `Local time`, `Studio`, `Email`) switch cleanly between English and Bahasa Indonesia.
- **Banner remake & mascot integration (Approach A):**
  - Remake `src/assets/hero-banner.webp` at high resolution (no baked-in raster text) preserving the exact anime character likeness (dark messy hair with ahoge, rectangular glasses, emerald-teal eyes, dark cardigan over white collared shirt) set against a calm nocturnal botanical atmosphere harmonized with `#090C0B` / `#14533D` / `#3FB950`.
  - Refresh/upscale `src/assets/xnotarka-avatar.png` if needed so it renders razor-sharp on high-DPI screens.
  - Integrate the mascot in **two intentional places**:
    1. **About page (`src/pages/about.astro`):** Replace or pair the static SVG-only crest with the crisp telemetry-framed mascot portrait (`xnotarka-avatar.png`) and showcase the remade clean banner (`hero-banner.webp`) topped with sharp live HTML/SVG telemetry typography (`@xNotArka · Xoira Labs`, `06°55'S · 110°12'E · UTC+7`).
    2. **Home Hero & Signal Lab (`src/pages/index.astro`, `src/components/SignalLab.astro`):** Place a compact, sharp operator avatar badge (`xnotarka-avatar.png`) inside the Hero telemetry card (`hero-specimen`) and a subtle synchronized status badge in Signal Lab (`READY`, `401 PURGE`, `503 DROP`, `L2 EVICT`) that mirrors the active simulation state without cluttering the layout.

### Non-Goals
- **No multi-sprite floating mascot widget (Approach B):** Do not add a persistent corner mascot bubble or multiple full-body character sprite sheets.
- **No Hero takeover (Approach C):** Do not replace the OGL contour interference shader or Hero typography hierarchy with a full-bleed anime illustration.
- **No additional project case studies:** Do not add `Spike`, `Tinzstore`, `todolist`, `Latihan`, or private Next.js/Tauri/Laravel project cards.
- **No redesign of core visual system:** Keep `Zodiak`, `Switzer`, `JetBrains Mono`, existing CSS tokens, GSAP + Lenis + OGL architecture, and `DESIGN.md` accessibility/contrast rules.

### Anti-Goals
- Never bake text into raster images (`hero-banner.webp`, `og.png` if updated) where it blurs on zoom/Retina or drifts out of sync with `site.ts`.
- Never fetch or display filtered-out public repositories from GitHub API.
- Never violate WCAG AA/AAA contrast (`>= 7:1` ink on dark surfaces) or `prefers-reduced-motion` guarantees.

---

## 3. Constraints

- **Framework & Runtime:** Astro static build (`@astrojs/sitemap`), `ClientRouter` SPA transitions (`onPage` lifecycle in `src/engine/astro.ts` requires proper event listener cleanup on unmount).
- **Design System (`DESIGN.md`):**
  - Ground `#090C0B`, Surface `#101614`, Surface-2 `#17201C`, Ink `#EFF3F0`, Muted `#9CA8A1`, Accent `#3FB950`, Pine `#14533D`.
  - Crisp radius tokens (`4px` tags/controls, `10px` panels), `1px` hairlines (`--c-line`), zero neon card glows, `backdrop-filter` restricted to mobile menu only.
- **Assets:**
  - `src/assets/xnotarka-avatar.png` and `src/assets/hero-banner.webp` should use Astro's image pipeline (`astro:assets` `<Image />` or optimized static import) with explicit `width`/`height` and descriptive `alt` attributes (`EN / ID` or language-neutral clean alt).
  - Verify `npm run build` / `astro check` succeeds cleanly with zero broken internal links or missing diagram references.

---

## 4. Approaches Considered

1. **Approach A — Editorial Portrait & Clean Banner Remake (Selected):**
   Remake `hero-banner.webp` clean without text in the nocturnal botanical palette, place the mascot prominently in a telemetry frame on `/about` alongside the banner card, and embed a compact operator avatar badge in the Hero telemetry card + Signal Lab status header. Preserves the calm editorial tone and WebGL signal canvas while making the mascot crisp and integral.
2. **Approach B — Interactive Signal Companion:**
   Generate multiple expression variants and pair Signal Lab with an animated character dialogue box. Rejected to avoid mobile crowding, sprite inconsistency, and shifting tone away from editorial restraint.
3. **Approach C — Hero Split Banner Showcase:**
   Make the remade anime banner the dominant right-hand visual on `/`. Rejected because it displaces the interactive OGL contour telemetry specimen that anchors the *Living Signal Relay* identity.

---

## 5. Decided Architecture & Component Behavior

- **`src/data/site.ts` & `astro.config.mjs`:**
  - `site.realName = 'Rafa Dito Saksono'`, `site.org = 'Xoira Labs'` (remove `secondaryOrg`), `site.location` localized (`EN` / `ID`), `site.url = 'https://xnotarka.web.id'`, `site.email = 'rafadito438@gmail.com'`, `emailPlaceholder = false`.
  - `site.githubSnapshot`: reflect verified public snapshot (`joined: 'Oct 2021'`, `publicRepos: 11`, `stars: 2`, `followers: 3`, `flagshipVersion: 'v0.4.0'`) — avoid displaying stale `66 commits` prominently if unverifiable from REST API, or label clearly as verified GitHub snapshot metrics (`Repos`, `Stars`, `Flagship` in Hero telemetry instead of unverified commit count).
  - `projects`: only `leaves-guardian` (`01`) and `leaves-guardian-docs` (`02`, including both `leavesguardian.enginelabs.my.id` and `leaves-guardian-lib.vercel.app` references).
  - `site.timeline`: keep authentic 2021–2026 progression without naming removed projects (`plus-home.github.io`, `Spike Cloud`), highlighting the progression from early static web experiments (`2021–2022`) to full-stack/desktop/automation foundations (`2025–2026`) and the `Leaves-Guardian` ESM runtime & bilingual docs (`2026`).
  - `site.stackDomains`: retain `Web & Full-Stack`, `Desktop & Systems`, and `APIs & Automation` per user approval (`"sisanya gut"`), optionally refining `Discord.js` only if redundant or keeping it as a genuine skill domain.
- **Hero Telemetry (`src/pages/index.astro`):**
  - Compact operator header inside `.hero-specimen` pairing the crisp mascot avatar (`xnotarka-avatar.png`, `40×40`–`48×48` rounded-square frame with `#3FB950` status dot) with `Rafa Dito Saksono · @xNotArka` and `Xoira Labs`, keeping the OGL shader, ECG heartbeat line, and 3-column metrics intact.
- **Work Index (`src/pages/index.astro` & `src/pages/work/[slug].astro`):**
  - Renders the 2 curated `Leaves-Guardian` entries (`01`, `02`), with dynamic `{project.index} / {String(projects.length).padStart(2, '0')}` on case study pages.
- **Signal Lab (`src/components/SignalLab.astro`):**
  - Keeps the 3 interactive simulation scenarios (`401 Purge & Re-Pair`, `503 Drop + Rate Burst`, `L1 RAM -> L2 Cold Disk`) and `Reset relay`, adds a compact mascot operator status pill that shifts state label (`OPERATOR: NOMINAL`, `PURGING AUTH`, `BACKOFF WAIT`, `SWEEPING HEAP`) with scenario changes, makes Signal Lab summary/log/UI text respect active `EN / ID` language cleanly, and removes the `Live GitHub Repository Explorer` block completely.
- **About Page (`src/pages/about.astro`):**
  - Replaces the abstract SVG-only crest in `.about-crest` with a composed telemetry portrait card featuring the crisp mascot (`xnotarka-avatar.png`) + live coordinates (`06°55'S · 110°12'E · UTC+7 · ONLINE`), and adds a clean editorial banner spread using the remade text-free `hero-banner.webp` overlaid with crisp live HTML/SVG metadata (`xNotArka · Xoira Labs · Kendal, Jawa Tengah`).
- **Footer (`src/components/Footer.astro`):**
  - Surfaces direct email CTA/action (`rafadito438@gmail.com`, both `mailto:` and copyable email/URL), `Studio: Xoira Labs`, `Kendal, Jawa Tengah / Central Java`, and full `EN / ID` translation of column headings and labels.

---

## 6. What's Left to the Builder

1. **Asset generation & optimization:** Exact prompt/workflow to remake `hero-banner.webp` at high DPI (recommended `>= 1600px` wide, clean character art without baked text, matching `xnotarka-avatar.png` likeness and `#090C0B` / `#14533D` palette) and verify whether `xnotarka-avatar.png` needs upscaling (`>= 640×640`) or crisp Astro `<Image />` sizing; also decide whether to refresh `public/og.png` to match the updated domain `xnotarka.web.id` and mascot.
2. **Timeline & stack fine-tuning:** Clean wording in `site.timeline` (removing `Spike Cloud` / `plus-home.github.io` project names while preserving the authentic 2021–2026 journey) and deciding whether `Discord.js` stays in `stackDomains` as a skill tag.
3. **Unused file hygiene:** Decide whether to delete or keep unused files (`public/diagrams/spike-cloud.svg`, `xnotarka-system.svg`, `xoira-private-systems.svg`) and `public/robots.txt` domain update.
4. **Responsive CSS & animation details:** Exact spacing between the `SignalLab` section (now without the repo explorer) and the Manifesto section, mobile stacking for the new About banner spread, and ensuring `i18n.ts` updates Signal Lab dynamic labels cleanly when switching `EN / ID`.
