import { gsap } from 'gsap';
import { ease, prefersReducedMotion } from './env';

let format = (p: number) => String(Math.round(p)).padStart(3, '0');
export const setLoaderFormat = (fn: (p: number) => string) => {
  format = fn;
};

let exit: ((root: HTMLElement) => gsap.core.Timeline) | null = null;
export const setLoaderExit = (fn: (root: HTMLElement) => gsap.core.Timeline) => {
  exit = fn;
};

const MIN = 0.08;
const MAX = 0.22;

function criticalAssets(): Promise<unknown>[] {
  const imgs = [
    ...document.querySelectorAll<HTMLImageElement>(
      'img[data-critical], [data-intro] img, [data-gl-instant] img'
    ),
  ];
  return [
    document.fonts.ready,
    ...imgs.map((i) => (i.complete ? Promise.resolve() : i.decode().catch(() => {}))),
  ];
}

export async function runLoader(): Promise<void> {
  clearTimeout((window as unknown as { __loaderTimer?: number }).__loaderTimer);
  const root = document.getElementById('loader');
  if (!root || root.hidden || performance.now() > 850) {
    if (root) finish(root);
    else document.documentElement.classList.add('is-loaded');
    return;
  }
  if (prefersReducedMotion()) {
    await Promise.race([Promise.all(criticalAssets()), wait(MAX)]);
    await gsap.to(root, { autoAlpha: 0, duration: 0.18 });
    return finish(root);
  }
  const count = root.querySelector<HTMLElement>('[data-loader-count]');
  const stateEl = root.querySelector<HTMLElement>('[data-loader-state]');
  const bar = root.querySelector<HTMLElement>('[data-loader-bar]');
  const tasks = criticalAssets();
  let done = 0;
  const shown = { v: 0 };
  const target = { v: 0 };
  tasks.forEach((t) =>
    t.then(() => {
      done++;
      target.v = (done / tasks.length) * 100;
    })
  );
  const start = performance.now();

  await new Promise<void>((resolve) => {
    const tick = () => {
      const elapsed = (performance.now() - start) / 1000;
      const sinceNav = performance.now() / 1000;
      // On slow/throttled mobile connections where JS arrived after 0.9s, finish cleanly at once.
      if (sinceNav >= 0.95) {
        shown.v = 100;
      } else {
        const timeCap = Math.min(100, (elapsed / MIN) * 100);
        const goal = elapsed >= MAX ? 100 : Math.min(target.v, timeCap);
        const step = Math.max(0.32, 1 - Math.pow(0.65, gsap.ticker.deltaRatio()));
        shown.v += (goal - shown.v) * step;
        if (elapsed >= MAX || (goal === 100 && shown.v > 98.5)) shown.v = 100;
      }
      if (count) count.textContent = format(shown.v);
      if (stateEl) {
        stateEl.textContent =
          shown.v < 45 ? 'STATE: INIT' : shown.v < 95 ? 'STATE: OPEN' : 'STATE: READY';
      }
      if (bar) bar.style.transform = `scaleX(${shown.v / 100})`;
      if (shown.v === 100) {
        gsap.ticker.remove(tick);
        resolve();
      }
    };
    gsap.ticker.add(tick);
  });

  if (performance.now() > 1100) {
    await gsap.to(root, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.18, ease: ease.inOut });
    return finish(root);
  }
  if (exit) {
    await exit(root);
    return finish(root);
  }
  await gsap
    .timeline()
    .to(root.querySelectorAll('[data-loader-out]'), {
      y: -12,
      opacity: 0,
      duration: 0.14,
      ease: ease.inOut,
      stagger: 0.02,
    })
    .to(root, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.2, ease: ease.inOut }, '-=0.06');
  finish(root);
}

function finish(root: HTMLElement) {
  root.hidden = true;
  document.documentElement.classList.add('is-loaded');
}

const wait = (s: number) => new Promise((r) => setTimeout(r, s * 1000));
