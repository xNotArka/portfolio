# DESIGN.md — xNotArka Portfolio ("Living Signal Relay")

## 1. antislop Design Read & Three Dials
> Reading this as: Creative systems-developer portfolio for technical leads, engineering teams, and product founders, in a nocturnal botanical-telemetry editorial style, dial ENERGY 3 / RHYTHM 3 / MOTION 3.

- **ENERGY 3 (Bold):** Full-viewport Zodiak editorial typography paired with real-time WebGL contour interference, bespoke interactive Signal Lab simulator, and continuous route curtain transitions.
- **RHYTHM 3 (Asymmetric, mixed compositions):** Each section belongs to a distinct layout family (Poster split hero -> Numbered work index with floating preview -> Sticky split interactive Signal Lab -> Scroll-scrubbed manifesto + domain matrix -> Monumental finale footer). Zero repeated card templates.
- **MOTION 3 (Choreographed, responsive):** Single GSAP ticker driving Lenis smooth scroll, SplitText line/char masks, custom OGL interference shader (`uTime`, `uScroll`, `uVelocity`, `uMouse`), velocity-tilted index preview, and a handshake curtain transition (`OPEN -> READY`).

## 2. unslop 5-Line Direction
- **Product:** Interactive engineering portfolio and case-study archive for Rafa Dito (`@xNotArka`), full-stack web, Rust/Tauri desktop, REST API, and WhatsApp/Discord automation developer in Kendal, Indonesia (`Xoira Labs`).
- **Character:** Deliberate, systems-minded, quietly playful.
- **World:** Late-night signal observatory inside dark botanical foliage (inspired directly by `xNotArka`'s own `#14533D` pine green, `#3FB950` emerald signal, dark editorial masthead, and `Leaves-Guardian` reliability engineering).
- **Moments:** (1) The custom OGL topographic signal field rippling with pointer and scroll velocity behind the `xNotArka` editorial wordmark; (2) The interactive **Signal Lab** where visitors trigger real `Leaves-Guardian` connection states (`503 Backoff`, `Rate Burst`, `L1/L2 Eviction`) and inspect live telemetry.
- **Signature:** Every primary interaction follows the **Handshake & Settle** motion verb (`INIT -> OPEN -> READY`): crisp cubic snap into place followed by gentle harmonic settle, echoed across the loader counter, index rows, cursor follower, and transition curtain.

## 3. /awwwards Phase 0 Brief
- **Subject:** Rafa Dito (`@xNotArka`), founder of `Xoira Labs` / `Royal Engine Studio`, developer based in Kendal, Central Java, Indonesia (`UTC+7`), active on GitHub since Oct 2021 (`11` public repos, `66` public commits).
- **Audience:** Technical founders, engineering recruiters, open-source adopters (`Leaves-Guardian`), and collaboration partners.
- **Job:** Demonstrate systems rigor and visual craft simultaneously; invite project inquiries and showcase verified public engineering (`Leaves-Guardian`, `Leaves-Guardian Docs`, `Spike Cloud`, `xNotArka Identity System`) while honestly marking private/unpublished builds (`Next.js`, `Tauri`, `Laravel`).
- **Language:** Bilingual **English (default) & Bahasa Indonesia (`EN / ID`)** instant switch, faithful to `xNotArka`'s bilingual GitHub README and VitePress docs.
- **Explicit Assumptions / Placeholders:**
  - Direct email address (`hello@xnotarka.dev`) is marked `placeholder: true` in `src/data/site.ts` because `email` is `null` on the public GitHub profile (`github.com/xNotArka`).
  - Domain URL (`https://xnotarka.dev`) is marked as a deployment placeholder in `src/data/site.ts` and `astro.config.mjs`.
  - Case study #5 (`Xoira Labs — Private Systems`) represents the private/unpublished Next.js, Tauri/Rust, and Laravel/Prisma builds documented in `xNotArka/README.md`, transparently tagged `privateArchive: true` with zero invented client names or fake metrics.

## 4. /awwwards Phase 1 Concepts (3 Territories)
| Criterion | A. Living Signal Relay (Material) | B. Eclipse Aperture (Name: Not-Arka) | C. Bilingual Lab Dossier (Place/Culture) |
|---|---|---|---|
| **Anchor** | `xNotArka` builds state machines (`OPEN != READY`), backoff jitter, and rate queues in `Leaves-Guardian`. | *Arka* means sun/light in Sanskrit; `xNotArka` reverses light and shadow. | Bilingual `ID / EN` documentation practice from Kendal (`UTC+7`). |
| **Idea** | Site operates as a live signal relay (`INIT -> OPEN -> READY`); visitors inspect cases and trigger real system state transitions. | Darkness masks the site until pointer aperture reveals hidden schematics. | Field manual that cross-flips between Bahasa Indonesia and English plate by plate. |
| **Layout** | 4-corner frame + asymmetric poster hero + floating-preview work index + sticky interactive Signal Lab + manifesto + giant footer. | Fullscreen centered eclipse dial + reveal layers. | Split horizontal specimen filmstrip. |
| **Motion verb** | Handshake & settle (`expo.out` snap + harmonic decay). | Dilate & expose. | Flip & register. |
| **Screenshot** | Zodiak headline over emerald interference field + live `READY` Signal Lab visualizer. | Circular spotlight over schematic. | Bilingual spread with Javanese timecode. |
| **Scores (O/F/Fe/P)** | **5 / 5 / 5 / 1** | 4 / 3 / 5 / 3 | 4 / 4 / 5 / 2 |

**Selected:** Concept **A (Living Signal Relay)** enriched with Concept **C's authentic `EN / ID` bilingual toggle**. It is deeply non-portable (portability `1`) and turns `xNotArka`'s actual code architecture into the visual and interactive soul of the portfolio.

### Concept Card
```text
Idea:        A portfolio built as a live signal relay where real systems engineering (handshakes, backoff jitter, memory eviction) drives the motion, shaders, and interactive lab.
Metaphor:    Botanical signal relay & distributed telemetry deck (deep forest obsidian + live emerald signal paths).
Signature:   Interactive Signal Lab simulator + velocity-tilted Work Index + custom OGL topographic contour wave.
Emotion:     Composed nocturnal precision that rewards curiosity the moment the pointer moves or a system state is triggered.
Motion verb: Handshake & settle (snap lock on trigger, smooth exponential decay).
Screenshot:  Full-bleed Zodiak editorial display headline over the emerald interference field, anchored by live Kendal UTC+7 status and asymmetric work ledger.
```

## 5. /awwwards Phase 2 Art Direction & antislop Purpose Ledger (R-01 to R-31)

### Palette (verified WCAG AA/AAA via `contrast-check.py`)
- `--c-bg: #090C0B` (Ground: Deep botanical obsidian)
- `--c-surface: #101614` (Elevated surface: Dark pine slate)
- `--c-surface-2: #17201C` (Active control / interactive panel surface)
- `--c-fg: #EFF3F0` (Primary ink: Warm mineral bone; 17.54:1 on `--c-bg`, 16.35:1 on `--c-surface`)
- `--c-muted: #9CA8A1` (Secondary ink: Sage ash; 7.98:1 on `--c-bg`, 7.44:1 on `--c-surface`, 6.77:1 on `--c-surface-2`)
- `--c-line: rgba(239, 243, 240, 0.12)` (Hairlines: quiet structural division)
- `--c-accent: #3FB950` (One deliberate accent: Botanical signal green from `xNotArka`'s own GitHub telemetry; 7.73:1 on `--c-bg`, `#090C0B` on `#3FB950` = 7.73:1)
- `--c-pine: #14533D` (Deep botanical brand tone from `xNotArka`'s GitHub badges; `#EFF3F0` on `#14533D` = 8.03:1)
- `--c-curtain: #0E1512` (Page transition curtain)

### Typography
- **Display & Editorial Serif:** `Zodiak` (Fontshare, weights 400 + 400 italic, self-hosted WOFF2) — chosen because `xNotArka`'s own GitHub masthead pairs a sharp editorial serif display title (`xNotArka`) with italic subheads, giving literary weight to engineering prose.
- **UI & Body Neo-Grotesk:** `Switzer` (Fontshare, weights 400, 500, 600, self-hosted WOFF2) — clean Swiss neo-grotesk for effortless readability (`16-18px`, `1.55` leading) and zero AI-template look.
- **Telemetry Mono:** `JetBrains Mono` (Google, weights 400, 500, self-hosted WOFF2) — used strictly for real tabular metadata, version tags (`v0.4.1`), UTC+7 clock, and Signal Lab metrics (never as giant decorative headings, obeying R-06).

### Written Purpose Reasons (antislop Block 2 & Quality Locks)
- **R-01 Color & Gradients:** No purple/blue AI gradients or blobs. The sole atmospheric depth comes from the low-luminance OGL contour wave (`#090C0B` to `#14533D`) so foreground bone text stays above 7:1 contrast everywhere while expressing real-time signal propagation.
- **R-04 Icons:** Custom geometric inline SVG mark for `xNotArka` (signal leaf/node prism) plus strictly functional directional glyphs and state indicators inside the Signal Lab; no Lucide boilerplate or decorative emojis.
- **R-06 Typography:** `Zodiak` expresses `xNotArka`'s editorial side (matching his GitHub masthead), `Switzer` anchors body clarity, and `JetBrains Mono` renders tabular numbers (`tabular-nums`) and state codes in sentence/code case without wide-tracked uppercase boilerplate.
- **R-07 Background:** No stock dot grids or graph paper. The OGL contour shader exists specifically to visualize live signal interference (`uMouse`, `uVelocity`) tied to the concept.
- **R-08 Button Arrows:** Arrows appear only on outward navigation / next-project links (`->`) where direction matters, animated along their travel axis on hover.
- **R-09 Badges:** No decorative "AI Powered" / "New" pills or eyebrow badges above the H1. Status tags (`READY`, `v0.4.1`, `Private / NDA`) denote genuine functional state or software versions.
- **R-10 Glassmorphism:** `backdrop-filter` limited strictly to the compact mobile overlay backdrop (`1` element) so desktop surfaces keep solid crisp hierarchy.
- **R-11 Radius:** Crisp architectural system (`4px` controls/tags, `10px` panels/drawers, `999px` reserved exclusively for primary pill CTAs and `EN/ID` switcher) for clear visual hierarchy.
- **R-12 Shadow & R-13 Glow:** Elevation uses surface steps (`#090C0B -> #101614 -> #17201C`) and `1px` hairlines (`--c-line`); shadow reserved only for the floating work index preview card (`0 24px 60px rgba(0,0,0,0.55)`). Zero glowing cards/borders.
- **R-14 Feature Cards:** No equal-size feature card grids; projects appear as a numbered editorial index with floating preview on desktop and staggered full-bleed summaries on mobile.
- **R-19 Animations:** Every animation executes the "Handshake & Settle" verb (`expo.out` / `expo.inOut`), drives one shared GSAP ticker, pauses offscreen, and disables cleanly under `prefers-reduced-motion`.

### Composition Plan (ASCII Section Wireframes, Home `/`)
```text
1. HERO (Poster + Asymmetric Split, 100svh)
+-------------------------------------------------------------------+
| [Mark] xNotArka          Work  Systems  About  Contact  [EN | ID] |
|                                                                   |
|   Systems that hold                                               |
|   under *real traffic.*                                           |
|                                                                   |
|   Full-stack web, Rust/Tauri      +---------------------------+   |
|   desktop tools & automation.     | 21:42 UTC+7  Kendal, ID   |   |
|   [Inspect work]  [GitHub ->]     | Signal: READY · 11 repos  |   |
+-----------------------------------+---------------------------+---+

2. SELECTED WORK (Full-width Index Rows + Floating Preview, RHYTHM break)
+-------------------------------------------------------------------+
| 01 / Leaves-Guardian        Baileys ESM Runtime        v0.4.1  -> |
|-------------------------------------------------------------------|
| 02 / Leaves-Guardian Docs   VitePress + SVG Systems    2026    -> |
|-------------------------------------------------------------------|
| 03 / Spike Cloud            Discord Bot & Handler      2026    -> |
|-------------------------------------------------------------------|
| 04 / xNotArka Identity      Bilingual Telemetry Repo   2026    -> |
|-------------------------------------------------------------------|
| 05 / Xoira Private Builds   Next.js · Tauri · Laravel  NDA     -> |
+-------------------------------------------------------------------+

3. INTERACTIVE SIGNAL LAB + REPO TELEMETRY (Sticky Split Workbench)
+---------------------------+---------------------------------------+
| Sticky Controls           | Live Interactive Telemetry Stage      |
| [01 Handshake OPEN/READY] | Visual node graph + real backoff math |
| [02 Backoff & Rate Queue] | + Live GitHub Sync (Loading/Empty/Err)|
| [03 L1/L2 Memory Guard]   | Filterable stack ledger               |
+---------------------------+---------------------------------------+

4. CAPABILITIES & MANIFESTO (Scroll Word-Fill + 3-Col Domain Split)
+-------------------------------------------------------------------+
| "From Laravel and Next.js web layers to Rust desktop binaries..." |
|                                                                   |
| Web & Full-Stack       Desktop & Systems      APIs & Automation   |
| Next.js, React, TS     Rust, Tauri, Java      Node, Express, WA   |
+-------------------------------------------------------------------+

5. FINALE FOOTER (Giant Wordmark + Links + Colophon)
+-------------------------------------------------------------------+
|  xNotArka                                                         |
|  GitHub · Docs · Trakteer · SociaBuzz · Tako · Email (Copy)       |
|  Kendal, Central Java (UTC+7)   Built with Astro, GSAP, OGL       |
+-------------------------------------------------------------------+
```

### Genericness Test
If the name `xNotArka` were swapped for another developer:
1. The Signal Lab specifically simulates `OPEN != READY`, `401 Auto-Purge`, `TrafficController`, and `L1/L2 MessageStore` from `Leaves-Guardian`.
2. The color identity (`#14533D` + `#3FB950` + `#090C0B`) comes straight from `xNotArka`'s GitHub README badges and artwork.
3. The bilingual `EN / ID` mode mirrors his real bilingual docs (`leavesguardian.enginelabs.my.id`) and GitHub README.
Result: Swap the subject and the entire portfolio breaks. Passes genericness test.
