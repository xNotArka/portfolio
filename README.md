# xNotArka Portfolio

Multi-disciplinary portfolio for **Rafa Dito Saksono** (`@xNotArka`, [Xoira Labs](https://xnotarka.web.id)) covering full-stack & real-time Node.js engineering, photography, videography, and video editing.

## Stack

- **Framework:** [Astro](https://astro.build/) (static output) + `@astrojs/sitemap`
- **Interactive Graphics & Motion:** `ogl` (WebGL shader background), `gsap`, `lenis`
- **SEO & Google Search Console Ready:**
  - Canonical URLs, Open Graph (`og:image` `1200x630`), and `robots.txt` pointing to `https://xnotarka.web.id/sitemap-index.xml`
  - Auto-generated sitemap with `<lastmod>` and `noindex, nofollow` on `404.html`
  - Schema.org `@graph` JSON-LD (`Person`, `WebSite`, `ProfilePage`, `SoftwareSourceCode`, `TechArticle`, `ImageObject` with `contentUrl`, `VideoObject` with `uploadDate` & `duration`)
  - Optional `PUBLIC_GOOGLE_SITE_VERIFICATION` env var to inject `<meta name="google-site-verification" ... />` if verifying via HTML tag

## Commands

```bash
npm install
npm run dev
npm run build
npx astro check
node --test tests/data-seo.test.mjs
```
