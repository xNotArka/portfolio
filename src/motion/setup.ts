import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ease,
  isTouch,
  onPage,
  onScroll,
  prefersReducedMotion,
  setLoaderExit,
  setLoaderFormat,
  setTransition,
  startScroll,
  stopScroll,
} from '../engine';
import { startIdle } from './idle';
import { startSignal, triggerSignalPulse } from './signal';
import { applyLang, getLang, syncLangButtons } from './i18n';

gsap.registerPlugin(ScrollTrigger);

function registerChromeFrame() {
  document.documentElement.classList.remove('frame-away');
}

function registerButtons() {
  onPage(() => {
    if (isTouch() || prefersReducedMotion()) return;
    const offs: (() => void)[] = [];
    document.querySelectorAll<HTMLElement>('[data-fill]').forEach((btn) => {
      const fill = btn.querySelector<HTMLElement>('.btn__fill');
      if (!fill) return;
      const from = (e: PointerEvent) => {
        const r = btn.getBoundingClientRect();
        return `${e.clientX - r.left}px ${e.clientY - r.top}px`;
      };
      let closed = true;
      const open = (at: string) => {
        if (closed) gsap.set(fill, { clipPath: `circle(0% at ${at})` });
        closed = false;
        btn.classList.add('is-filled');
        gsap.to(fill, {
          clipPath: `circle(155% at ${at})`,
          duration: 0.55,
          ease: ease.soft,
          overwrite: true,
        });
      };
      const close = (at: string) => {
        btn.classList.remove('is-filled');
        gsap.to(fill, {
          clipPath: `circle(0% at ${at})`,
          duration: 0.45,
          ease: ease.soft,
          overwrite: true,
          onComplete: () => {
            closed = true;
          },
        });
      };
      const enter = (e: PointerEvent) => open(from(e));
      const leave = (e: PointerEvent) => close(from(e));
      const focus = () => btn.matches(':focus-visible') && open('50% 50%');
      const blur = () => close('50% 50%');
      btn.addEventListener('pointerenter', enter);
      btn.addEventListener('pointerleave', leave);
      btn.addEventListener('focus', focus);
      btn.addEventListener('blur', blur);
      offs.push(() => {
        btn.removeEventListener('pointerenter', enter);
        btn.removeEventListener('pointerleave', leave);
        btn.removeEventListener('focus', focus);
        btn.removeEventListener('blur', blur);
      });
    });
    return () => offs.forEach((fn) => fn());
  });
}

function registerWorkIndexPreview() {
  onPage(() => {
    const list = document.querySelector<HTMLElement>('[data-index]');
    const box = document.querySelector<HTMLElement>('.work-preview');
    if (!list || !box || isTouch() || prefersReducedMotion()) return;
    const titleEl = box.querySelector<HTMLElement>('[data-preview-title]');
    const subEl = box.querySelector<HTMLElement>('[data-preview-sub]');
    const stackEl = box.querySelector<HTMLElement>('[data-preview-stack]');
    const bgEl = box.querySelector<HTMLElement>('[data-preview-bg]');

    const rot = gsap.quickTo(box, 'rotation', { duration: 0.68, ease: 'power3.out' });
    let lastX = 0;
    let px = 0;
    let py = 0;

    const move = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
      // Preview stays cleanly anchored in the lower-right viewport inspector away from hovered row titles
      rot(gsap.utils.clamp(-4, 4, (px - lastX) * 0.2));
      lastX = px;
    };
    const show = (e: Event) => {
      const a = e.currentTarget as HTMLElement;
      if (titleEl) titleEl.textContent = a.dataset.previewTitle || '';
      if (subEl) subEl.textContent = a.dataset.previewSub || '';
      if (stackEl) stackEl.textContent = a.dataset.previewStack || '';
      if (bgEl) {
        const c1 = a.dataset.previewColor || '#14533D';
        const c2 = a.dataset.previewAccent || '#3FB950';
        bgEl.style.background = `radial-gradient(120% 90% at 20% 20%, ${c2}33, ${c1}bb 52%, #090C0B 100%)`;
      }
      gsap.to(box, { autoAlpha: 1, y: 0, scale: 1, duration: 0.35, ease: ease.out, overwrite: true });
    };
    const hide = () => {
      gsap.to(box, { autoAlpha: 0, y: 12, scale: 0.96, duration: 0.25, ease: ease.out, overwrite: true });
    };

    const rows = list.querySelectorAll<HTMLElement>('[data-preview-title]');
    rows.forEach((a) => {
      a.addEventListener('pointerenter', show);
      a.addEventListener('focus', show);
    });
    list.addEventListener('pointerleave', hide);
    addEventListener('pointermove', move, { passive: true });
    const offScroll = onScroll(() => {
      const el = document.elementFromPoint(px, py);
      if (!el || !list.contains(el)) hide();
    });

    return () => {
      rows.forEach((a) => {
        a.removeEventListener('pointerenter', show);
        a.removeEventListener('focus', show);
      });
      list.removeEventListener('pointerleave', hide);
      removeEventListener('pointermove', move);
      offScroll();
    };
  });
}

function registerManifesto() {
  onPage(() => {
    const el = document.querySelector<HTMLElement>('[data-manifesto]');
    if (!el || prefersReducedMotion()) return;
    let tween: gsap.core.Tween | null = null;
    const buildManifesto = () => {
      tween?.scrollTrigger?.kill();
      tween?.kill();
      const text = el.textContent?.trim() || '';
      if (!text) return;
      const words = text.split(/\s+/);
      el.innerHTML = words
        .map((w) => `<span class="mword" style="opacity:0.56">${w}</span>`)
        .join(' ');
      const spans = el.querySelectorAll('.mword');
      tween = gsap.to(spans, {
        opacity: 1,
        stagger: 0.04,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top 82%',
          end: 'bottom 45%',
          scrub: true,
        },
      });
    };
    buildManifesto();
    window.addEventListener('xnotarka:langchange', buildManifesto);
    return () => {
      window.removeEventListener('xnotarka:langchange', buildManifesto);
      tween?.scrollTrigger?.kill();
      tween?.kill();
    };
  });
}

function registerHeaderInteractions() {
  onPage(() => {
    syncLangButtons();

    // Sync [aria-current='page'] accurately across forward and history back navigations
    const path = location.pathname;
    document.querySelectorAll<HTMLAnchorElement>('.primary-nav .nav-link').forEach((link) => {
      const href = link.getAttribute('href') || '';
      const active =
        (href.startsWith('/about') && path.startsWith('/about')) ||
        (href.endsWith('#work') && path.startsWith('/work'));
      if (active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
      if (document.activeElement === link) link.blur();
    });

    const langBtns = document.querySelectorAll<HTMLElement>('[data-lang-btn]');
    const onLangClick = (e: Event) => {
      const btn = e.currentTarget as HTMLElement;
      const next = btn.dataset.langBtn === 'id' ? 'id' : 'en';
      if (next !== getLang()) {
        applyLang(next, true);
        triggerSignalPulse();
      }
    };
    langBtns.forEach((b) => b.addEventListener('click', onLangClick));

    const menuBtn = document.querySelector<HTMLButtonElement>('[data-menu-btn]');
    const drawer = document.getElementById('mobile-menu');
    const closeDrawer = () => {
      if (!drawer || !menuBtn) return;
      drawer.hidden = true;
      menuBtn.setAttribute('aria-expanded', 'false');
      document.documentElement.classList.remove('menu-open');
      startScroll();
    };
    const openDrawer = () => {
      if (!drawer || !menuBtn) return;
      drawer.hidden = false;
      menuBtn.setAttribute('aria-expanded', 'true');
      document.documentElement.classList.add('menu-open');
      stopScroll();
      const firstLink = drawer.querySelector<HTMLElement>('a, button');
      firstLink?.focus();
    };
    const toggleDrawer = () => {
      if (!drawer) return;
      if (drawer.hidden) openDrawer();
      else closeDrawer();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && drawer && !drawer.hidden) {
        closeDrawer();
        menuBtn?.focus();
      }
      if (e.key === 'Tab' && drawer && !drawer.hidden) {
        const focusables = [
          ...drawer.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
        ];
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    const onDrawerNav = () => closeDrawer();

    menuBtn?.addEventListener('click', toggleDrawer);
    addEventListener('keydown', onKey);
    drawer?.querySelectorAll('a').forEach((a) => a.addEventListener('click', onDrawerNav));

    // Footer / channel copy-URL action
    const copyBtns = document.querySelectorAll<HTMLElement>('[data-copy-value]');
    const onCopy = async (e: Event) => {
      const btn = e.currentTarget as HTMLElement;
      const value = btn.dataset.copyValue || 'https://github.com/xNotArka';
      try {
        await navigator.clipboard.writeText(value);
      } catch {
        // clipboard fallback ignored cleanly
      }
      const status = document.querySelector<HTMLElement>('[data-copy-status]');
      if (status) {
        status.textContent = getLang() === 'id' ? `Disalin: ${value}` : `Copied: ${value}`;
        triggerSignalPulse();
      }
    };
    copyBtns.forEach((b) => b.addEventListener('click', onCopy));

    return () => {
      langBtns.forEach((b) => b.removeEventListener('click', onLangClick));
      menuBtn?.removeEventListener('click', toggleDrawer);
      removeEventListener('keydown', onKey);
      drawer?.querySelectorAll('a').forEach((a) => a.removeEventListener('click', onDrawerNav));
      copyBtns.forEach((b) => b.removeEventListener('click', onCopy));
    };
  });
}

export function setupMotion() {
  setLoaderFormat((p) => `${String(Math.round(p)).padStart(3, '0')}%`);
  setLoaderExit((root) =>
    gsap
      .timeline()
      .to(root.querySelectorAll('[data-loader-out]'), {
        y: -12,
        opacity: 0,
        duration: 0.14,
        ease: ease.inOut,
        stagger: 0.02,
      })
      .to(
        root,
        {
          clipPath: 'inset(0% 0% 100% 0%)',
          duration: 0.2,
          ease: ease.inOut,
        },
        '-=0.06'
      )
  );

  let clickPt = { x: innerWidth / 2, y: innerHeight / 2 };
  addEventListener(
    'pointerdown',
    (e) => {
      clickPt = { x: e.clientX, y: e.clientY };
    },
    { passive: true }
  );

  setTransition({
    leave: (c) =>
      gsap
        .timeline()
        .set(c, { autoAlpha: 1 })
        .set(c.querySelector('.curtain__panel'), { yPercent: 0 })
        .fromTo(
          c.querySelector('.curtain__panel'),
          { clipPath: `circle(0% at ${clickPt.x}px ${clickPt.y}px)` },
          {
            clipPath: `circle(155% at ${clickPt.x}px ${clickPt.y}px)`,
            duration: 0.7,
            ease: ease.inOut,
          }
        ),
    enter: (c) =>
      gsap
        .timeline()
        .to(c.querySelector('.curtain__panel'), {
          clipPath: 'circle(0% at 50% 50%)',
          duration: 0.72,
          ease: ease.inOut,
        })
        .set(c, { autoAlpha: 0 }),
  });

  startIdle();
  startSignal();
  registerChromeFrame();
  registerButtons();
  registerWorkIndexPreview();
  registerManifesto();
  registerHeaderInteractions();

  onPage(({ intro }) => {
    if (prefersReducedMotion()) return;
    const h1 = document.querySelector<HTMLElement>('.hero-title, .case-title');
    if (h1) intro.fromTo(h1, { y: 16 }, { y: 0, duration: 0.7, ease: ease.out, clearProps: 'transform' }, 0);
  });
}
