import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();

test('site.ts contains verified identity and strictly Leaves-Guardian ecosystem', () => {
  const src = fs.readFileSync(path.join(root, 'src/data/site.ts'), 'utf8');
  assert.match(src, /Rafa Dito Saksono/);
  assert.match(src, /Xoira Labs/);
  assert.match(src, /https:\/\/xnotarka\.web\.id/);
  assert.match(src, /rafadito438@gmail\.com/);
  assert.match(src, /emailPlaceholder:\s*false/);
  assert.match(src, /leaves-guardian-lib\.vercel\.app/);

  const forbidden = [
    'xnotarka.dev',
    'hello@xnotarka.dev',
    'Royal Engine Studio',
    'spike-cloud',
    'xnotarka-system',
    'xoira-private-systems',
    'plus-home.github.io',
    'Spike Cloud',
    '66 commits',
    'publicCommits',
  ];
  for (const term of forbidden) {
    assert.equal(src.includes(term), false, `Found stale reference in site.ts: ${term}`);
  }
  assert.equal(src.includes('—'), false, 'Found forbidden em-dash in site.ts');
});

test('astro.config.mjs points site to https://xnotarka.web.id', () => {
  const cfg = fs.readFileSync(path.join(root, 'astro.config.mjs'), 'utf8');
  assert.match(cfg, /site:\s*'https:\/\/xnotarka\.web\.id'/);
  assert.equal(cfg.includes('xnotarka.dev'), false);
});

test('site.ts copy.en and copy.id have identical keys without em-dashes', () => {
  const src = fs.readFileSync(path.join(root, 'src/data/site.ts'), 'utf8');
  const enMatch = src.match(/en:\s*\{([\s\S]*?)\n\s*\},\n\s*id:\s*\{/);
  const idMatch = src.match(/id:\s*\{([\s\S]*?)\n\s*\},\n\}\s*as const/);
  assert.ok(enMatch, 'Expected copy.en block');
  assert.ok(idMatch, 'Expected copy.id block');

  const extractKeys = (block) =>
    [...block.matchAll(/^\s{4}([a-zA-Z0-9_]+):/gm)].map((m) => m[1]);

  const enKeys = extractKeys(enMatch[1]);
  const idKeys = extractKeys(idMatch[1]);
  assert.deepEqual(idKeys, enKeys, 'copy.en and copy.id keys must match in exact order');
  assert.ok(enKeys.includes('footerEmailLabel'), 'Missing footerEmailLabel translation key');
  assert.ok(enKeys.includes('caseMetaDiscipline'), 'Missing caseMetaDiscipline translation key');
  assert.ok(enKeys.includes('aboutFactStudio'), 'Missing aboutFactStudio translation key');
});

test('dist robots.txt, sitemap, canonicals, JSON-LD and 404 noindex are Google Search ready', () => {
  const dist = path.join(root, 'dist');
  assert.ok(fs.existsSync(dist), 'dist/ must exist (run npm run build first)');

  const robots = fs.readFileSync(path.join(dist, 'robots.txt'), 'utf8');
  assert.match(robots, /Allow:\s*\//);
  assert.match(robots, /Sitemap:\s*https:\/\/xnotarka\.web\.id\/sitemap-index\.xml/);
  assert.equal(robots.includes('xnotarka.dev'), false);

  const sitemapIndex = fs.readFileSync(path.join(dist, 'sitemap-index.xml'), 'utf8');
  assert.match(sitemapIndex, /https:\/\/xnotarka\.web\.id\/sitemap-0\.xml/);

  const sitemapUrls = fs.readFileSync(path.join(dist, 'sitemap-0.xml'), 'utf8');
  for (const expectedUrl of [
    'https://xnotarka.web.id/',
    'https://xnotarka.web.id/about/',
    'https://xnotarka.web.id/work/leaves-guardian/',
    'https://xnotarka.web.id/work/leaves-guardian-docs/',
  ]) {
    assert.ok(sitemapUrls.includes(`<loc>${expectedUrl}</loc>`), `Sitemap missing ${expectedUrl}`);
  }
  for (const excluded of ['404', 'spike-cloud', 'xnotarka-system', 'xoira-private-systems']) {
    assert.equal(sitemapUrls.includes(excluded), false, `Sitemap must exclude ${excluded}`);
  }

  const notFoundHtml = fs.readFileSync(path.join(dist, '404.html'), 'utf8');
  assert.match(notFoundHtml, /<meta name="robots" content="noindex,\s*nofollow">/);
  assert.equal(notFoundHtml.includes('rel="canonical"'), false, '404.html must not emit canonical');

  const indexablePages = [
    ['index.html', 'https://xnotarka.web.id/'],
    ['about/index.html', 'https://xnotarka.web.id/about/'],
    ['work/leaves-guardian/index.html', 'https://xnotarka.web.id/work/leaves-guardian/'],
    ['work/leaves-guardian-docs/index.html', 'https://xnotarka.web.id/work/leaves-guardian-docs/'],
  ];

  for (const [relPath, expectedCanonical] of indexablePages) {
    const html = fs.readFileSync(path.join(dist, relPath), 'utf8');
    assert.match(html, /<meta name="robots" content="index,\s*follow/);
    assert.ok(html.includes(`<link rel="canonical" href="${expectedCanonical}">`), `${relPath} canonical mismatch`);
    assert.ok(html.includes('application/ld+json'), `${relPath} missing JSON-LD`);
    assert.ok(html.includes('Rafa Dito Saksono'), `${relPath} missing Rafa Dito Saksono`);
    if (relPath.startsWith('work/')) {
      assert.equal(html.includes('/ 05'), false, `${relPath} still has hardcoded / 05 counter`);
    }
    assert.equal(html.includes('xnotarka.dev'), false, `${relPath} still references xnotarka.dev`);
  }
});

test('dist pages integrate mascot images, remove repo explorer, and wire direct email', () => {
  const dist = path.join(root, 'dist');
  const homeHtml = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
  const lgHtml = fs.readFileSync(path.join(dist, 'work/leaves-guardian/index.html'), 'utf8');
  const aboutHtml = fs.readFileSync(path.join(dist, 'about/index.html'), 'utf8');

  assert.equal(homeHtml.includes('data-repo-explorer'), false, 'Home must not include repo explorer');
  assert.equal(homeHtml.includes('api.github.com/users/xNotArka/repos'), false, 'Home must not fetch unrelated repos');
  assert.match(homeHtml, /class="specimen-operator"/);
  assert.match(lgHtml, /data-sim-operator/);
  assert.match(homeHtml, /mailto:rafadito438@gmail\.com/);
  assert.match(homeHtml, /data-copy-value="rafadito438@gmail\.com"/);

  assert.match(aboutHtml, /class="[^"]*about-portrait[^"]*"/);
  assert.match(aboutHtml, /class="[^"]*about-banner[^"]*"/);
  assert.match(aboutHtml, /06°55'S/);
  assert.match(aboutHtml, /data-i18n="aboutFactJoinedVal"/);
  assert.match(aboutHtml, /data-i18n="aboutFactStatsVal"/);
});

test('Important fixes: i18n manifesto preservation and non-clipping about-banner CSS', () => {
  const src = fs.readFileSync(path.join(root, 'src/data/site.ts'), 'utf8');
  assert.match(src, /aboutFactJoinedVal:/);
  assert.match(src, /aboutFactStatsVal:/);

  const setupSrc = fs.readFileSync(path.join(root, 'src/motion/setup.ts'), 'utf8');
  assert.equal(
    setupSrc.includes('syncSavedLang();'),
    false,
    'registerHeaderInteractions must not call syncSavedLang() after initReveals/registerManifesto'
  );
  assert.match(setupSrc, /xnotarka:langchange/);

  const css = fs.readFileSync(path.join(root, 'src/styles/base.css'), 'utf8');
  assert.match(css, /\.about-banner\s*\{[\s\S]*?min-height:\s*clamp\(380px/);
  assert.match(css, /\.about-banner__img\s*\{[\s\S]*?object-position:\s*right\s+18%/);
});

test('multi-disciplinary media.ts, 4 stackDomains, and new navStudio/filter keys exist', () => {
  const mediaPath = path.join(root, 'src/data/media.ts');
  assert.ok(fs.existsSync(mediaPath), 'src/data/media.ts must exist');
  const mediaSrc = fs.readFileSync(mediaPath, 'utf8');
  assert.match(mediaSrc, /cfd-portrait\.jpg/);
  assert.match(mediaSrc, /ferry-crossing\.jpg/);
  assert.match(mediaSrc, /turf-candid\.jpg/);
  assert.match(mediaSrc, /ungasan-cliff\.jpg/);
  assert.match(mediaSrc, /natya-signage\.jpg/);
  assert.match(mediaSrc, /tinzzstore-reel\.mp4/);
  assert.match(mediaSrc, /carnival-doc\.mp4/);

  const siteSrc = fs.readFileSync(path.join(root, 'src/data/site.ts'), 'utf8');
  assert.match(siteSrc, /Photography & Color/);
  assert.match(siteSrc, /Videography & Editing/);
  assert.match(siteSrc, /navStudio:/);
  assert.match(siteSrc, /filterPhoto:/);
  assert.match(siteSrc, /filterVideo:/);
  assert.match(siteSrc, /studioHeading:/);
  assert.equal(siteSrc.includes('navSystems:'), false, 'navSystems should be replaced by navStudio');
});

test('dist routes rewire SignalLab off home, add Studio gallery & unified filter, and update navStudio', () => {
  const dist = path.join(root, 'dist');
  const homeHtml = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
  const lgHtml = fs.readFileSync(path.join(dist, 'work/leaves-guardian/index.html'), 'utf8');
  const docsHtml = fs.readFileSync(path.join(dist, 'work/leaves-guardian-docs/index.html'), 'utf8');

  assert.equal(homeHtml.includes('data-sim-btn'), false, 'Home must no longer host SignalLab');
  assert.match(homeHtml, /id="studio"/);
  assert.match(homeHtml, /data-filter-btn="photo"/);
  assert.match(homeHtml, /data-lightbox/);
  assert.match(homeHtml, /tinzzstore-reel\.mp4/);
  assert.match(homeHtml, /carnival-doc\.mp4/);
  assert.match(homeHtml, /href="#studio"/);
  assert.equal(homeHtml.includes('href="#systems"'), false, 'Header nav must link #studio instead of #systems');

  assert.match(lgHtml, /data-sim-btn="handshake"/, 'Leaves-Guardian case study must host SignalLab');
  assert.equal(docsHtml.includes('data-sim-btn'), false, 'Docs case study should not render SignalLab');
  assert.match(lgHtml, /Full-Stack Web Development/);
  assert.match(lgHtml, /Photography/);
  assert.match(lgHtml, /Video Editing/);
});

test('Critical & Important review fixes: lightbox portal, SSR copy parity, filter pause/#studio nav, tablet grid order, MP4 cap', () => {
  const dist = path.join(root, 'dist');
  const homeHtml = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
  const lgHtml = fs.readFileSync(path.join(dist, 'work/leaves-guardian/index.html'), 'utf8');
  const visualSrc = fs.readFileSync(path.join(root, 'src/components/VisualDesk.astro'), 'utf8');
  const indexSrc = fs.readFileSync(path.join(root, 'src/pages/index.astro'), 'utf8');
  const css = fs.readFileSync(path.join(root, 'src/styles/base.css'), 'utf8');

  assert.match(homeHtml, /Open for web engineering, automation, photography, and video editing collaborations\./);
  assert.match(lgHtml, /Interactive Architecture Lab/);
  assert.match(homeHtml, /VideoObject/);
  assert.match(homeHtml, /ImageObject/);

  assert.match(visualSrc, /document\.body\.appendChild\(lightbox\)/);
  assert.equal(visualSrc.includes('src=""'), false, 'Lightbox img should omit empty src attribute');
  assert.match(css, /\.lightbox\s*\{[\s\S]*?z-index:\s*95/);
  assert.match(css, /@media\s*\(max-width:\s*1024px\)[\s\S]*?\.photo-card--slot-1[\s\S]*?order:\s*-1/);

  assert.match(indexSrc, /\[data-reel-video\]/);
  assert.match(indexSrc, /href="#studio"/);

  for (const mp4 of ['tinzzstore-reel.mp4', 'carnival-doc.mp4']) {
    const sizeMb = fs.statSync(path.join(root, 'public/media', mp4)).size / (1024 * 1024);
    assert.ok(sizeMb < 15, `${mp4} must be under 15 MB (got ${sizeMb.toFixed(2)} MB)`);
  }

  assert.equal(homeHtml.includes('data-gl="procedural"'), false, 'Hero specimen must not use offset data-gl procedural quad');
  const siteSrc = fs.readFileSync(path.join(root, 'src/data/site.ts'), 'utf8');
  for (const m of siteSrc.matchAll(/(?:heroIntro|manifestoText):\s*'([^']*)'/g)) {
    assert.equal(/(Canon EOS R50|Premiere Pro)/.test(m[1]), false, `Prose should not drop hardware/software brands: ${m[1]}`);
  }
});

test('Work rows on home link directly to Leaves-Guardian site and Docs repo plus Signal Lab button', () => {
  const dist = path.join(root, 'dist');
  const homeHtml = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
  assert.match(homeHtml, /<a href="https:\/\/leavesguardian\.enginelabs\.my\.id\/"[^>]*class="work-row"/);
  assert.match(homeHtml, /<a href="https:\/\/github\.com\/xNotArka\/Leaves-Guardian-libs"[^>]*class="work-row"/);
  assert.match(homeHtml, /href="\/work\/leaves-guardian\/"[^>]*data-i18n|data-i18n="workSignalLabLink"/);
});

test('Google Search Console structured data, sitemap lastmod, and favicon metadata are complete', () => {
  const dist = path.join(root, 'dist');
  const homeHtml = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
  const aboutHtml = fs.readFileSync(path.join(dist, 'about/index.html'), 'utf8');
  const sitemapUrls = fs.readFileSync(path.join(dist, 'sitemap-0.xml'), 'utf8');

  assert.match(sitemapUrls, /<lastmod>\d{4}-\d{2}-\d{2}T/);
  assert.match(homeHtml, /rel="icon" href="\/favicon\.ico"/);
  assert.match(homeHtml, /property="og:image:width" content="1200"/);

  const homeLdMatch = homeHtml.match(/<script type=.?application\/ld\+json.?>([\s\S]*?)<\/script>/);
  assert.ok(homeLdMatch, 'Home JSON-LD script must exist');
  const homeLd = JSON.parse(homeLdMatch[1]);
  const videos = homeLd['@graph'].filter((n) => n['@type'] === 'VideoObject');
  const images = homeLd['@graph'].filter((n) => n['@type'] === 'ImageObject');
  assert.equal(videos.length, 2, 'Expected 2 VideoObject entries on home');
  assert.equal(images.length, 5, 'Expected 5 ImageObject entries on home');
  for (const v of videos) {
    assert.ok(v.uploadDate, 'VideoObject must include uploadDate for Google Search Console');
    assert.match(v.duration, /^PT\d+S$/);
    assert.ok(v.thumbnailUrl && v.contentUrl);
  }
  for (const img of images) {
    assert.ok(img.contentUrl && img.contentUrl.startsWith('https://xnotarka.web.id/'), 'ImageObject must include contentUrl');
  }

  const aboutLdMatch = aboutHtml.match(/<script type=.?application\/ld\+json.?>([\s\S]*?)<\/script>/);
  assert.ok(aboutLdMatch, 'About JSON-LD script must exist');
  const aboutLd = JSON.parse(aboutLdMatch[1]);
  assert.ok(aboutLd['@graph'].some((n) => n['@type'] === 'ProfilePage'), 'About page must emit ProfilePage schema');

  const llms = fs.readFileSync(path.join(dist, 'llms.txt'), 'utf8');
  assert.match(llms, /Rafa Dito Saksono/);
  assert.match(llms, /https:\/\/xnotarka\.web\.id\//);
  assert.match(llms, /https:\/\/www\.npmjs\.com\/~rapaaadito/);
  assert.match(llms, /Leaves-Guardian/);
  assert.equal(llms.includes('—'), false, 'llms.txt must not use em-dash');

  assert.ok(homeHtml.includes('https://www.npmjs.com/~rapaaadito'), 'Home channels & JSON-LD must include npm profile');
  assert.ok(aboutHtml.includes('https://www.npmjs.com/~rapaaadito'), 'About page must include npm profile');
});



