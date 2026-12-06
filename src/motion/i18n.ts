import { gsap } from 'gsap';
import { copy, projects, site, type Lang } from '../data/site';
import { photos, videos } from '../data/media';
import { revertSplits, prefersReducedMotion } from '../engine';

const STORAGE_KEY = 'xnotarka_lang';

const dict: Record<Lang, Record<string, string>> = {
  en: { ...copy.en },
  id: { ...copy.id },
};

// Inject project-specific keys cleanly so case study & index pages translate seamlessly
projects.forEach((p) => {
  dict.en[`proj.${p.slug}.discipline`] = p.discipline.en;
  dict.id[`proj.${p.slug}.discipline`] = p.discipline.id;
  dict.en[`proj.${p.slug}.summary`] = p.summary.en;
  dict.id[`proj.${p.slug}.summary`] = p.summary.id;
  dict.en[`proj.${p.slug}.context`] = p.body.context.en;
  dict.id[`proj.${p.slug}.context`] = p.body.context.id;
  dict.en[`proj.${p.slug}.idea`] = p.body.idea.en;
  dict.id[`proj.${p.slug}.idea`] = p.body.idea.id;
  dict.en[`proj.${p.slug}.outcome`] = p.body.outcome.en;
  dict.id[`proj.${p.slug}.outcome`] = p.body.outcome.id;
  p.body.craft.forEach((c, idx) => {
    dict.en[`proj.${p.slug}.craft.${idx}.title`] = c.title.en;
    dict.id[`proj.${p.slug}.craft.${idx}.title`] = c.title.id;
    dict.en[`proj.${p.slug}.craft.${idx}.detail`] = c.detail.en;
    dict.id[`proj.${p.slug}.craft.${idx}.detail`] = c.detail.id;
  });
});

site.stackDomains.forEach((d) => {
  dict.en[`domain.${d.index}.title`] = d.title.en;
  dict.id[`domain.${d.index}.title`] = d.title.id;
  dict.en[`domain.${d.index}.summary`] = d.summary.en;
  dict.id[`domain.${d.index}.summary`] = d.summary.id;
});

site.timeline.forEach((m, idx) => {
  dict.en[`timeline.${idx}.title`] = m.title.en;
  dict.id[`timeline.${idx}.title`] = m.title.id;
  dict.en[`timeline.${idx}.detail`] = m.detail.en;
  dict.id[`timeline.${idx}.detail`] = m.detail.id;
});

photos.forEach((p) => {
  dict.en[`photo.${p.id}.title`] = p.title.en;
  dict.id[`photo.${p.id}.title`] = p.title.id;
  dict.en[`photo.${p.id}.caption`] = p.caption.en;
  dict.id[`photo.${p.id}.caption`] = p.caption.id;
  dict.en[`photo.${p.id}.location`] = p.location.en;
  dict.id[`photo.${p.id}.location`] = p.location.id;
});

videos.forEach((v) => {
  dict.en[`video.${v.id}.title`] = v.title.en;
  dict.id[`video.${v.id}.title`] = v.title.id;
  dict.en[`video.${v.id}.category`] = v.category.en;
  dict.id[`video.${v.id}.category`] = v.category.id;
  dict.en[`video.${v.id}.summary`] = v.summary.en;
  dict.id[`video.${v.id}.summary`] = v.summary.id;
});

export function getLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === 'id' ? 'id' : 'en';
  } catch {
    return 'en';
  }
}

export function applyLang(lang: Lang, animate = false) {
  document.documentElement.lang = lang;
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // ignore storage limits
  }

  if (animate) revertSplits();

  const table = dict[lang];
  document.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (!key || !(key in table)) return;
    el.textContent = table[key];
    // Keep .roll CSS ::after mirror in sync without duplicating accessible DOM text
    if (el.dataset.i18nRoll) {
      el.dataset.roll = table[key];
    }
    if (el.dataset.i18nMirror) {
      const sibling = el.parentElement?.querySelector<HTMLElement>('[aria-hidden="true"]');
      if (sibling) sibling.textContent = table[key];
    }
  });

  document.querySelectorAll<HTMLInputElement>('[data-i18n-placeholder]').forEach((el) => {
    const key = el.dataset.i18nPlaceholder;
    if (key && key in table) el.placeholder = table[key];
  });

  document.querySelectorAll<HTMLElement>('[data-lang-btn]').forEach((btn) => {
    const active = btn.dataset.langBtn === lang;
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    btn.classList.toggle('is-active', active);
  });

  if (animate && !prefersReducedMotion()) {
    const targets = document.querySelectorAll('main [data-i18n]');
    gsap.fromTo(
      targets,
      { autoAlpha: 0.4, y: 6 },
      { autoAlpha: 1, y: 0, duration: 0.42, ease: 'expo.out', stagger: 0.008, clearProps: 'transform' }
    );
  }

  window.dispatchEvent(new CustomEvent('xnotarka:langchange', { detail: { lang } }));
}

export function syncLangButtons(lang: Lang = getLang()) {
  document.querySelectorAll<HTMLElement>('[data-lang-btn]').forEach((btn) => {
    const active = btn.dataset.langBtn === lang;
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    btn.classList.toggle('is-active', active);
  });
}

export function syncSavedLang() {
  const lang = getLang();
  if (lang !== 'en') applyLang(lang, false);
  else syncLangButtons('en');
}
