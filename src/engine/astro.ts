import { boot, cleanup, enter, leave, syncFlags } from './index';

let navigating = false;
let currentPath = location.pathname;
let navKind: 'push' | 'traverse' = 'push';

export function start(setup?: () => void, beforeInit?: () => void) {
  document.addEventListener('astro:before-preparation', (e) => {
    const navEv = e as unknown as { to?: URL; navigationType?: string; loader: () => Promise<void> };
    const isTraverse = navEv.navigationType === 'traverse';
    if (!isTraverse && navEv.to && navEv.to.pathname === currentPath) return;
    navigating = true;
    navKind = isTraverse ? 'traverse' : 'push';
    const tagEl = document.querySelector<HTMLElement>('[data-curtain-tag]');
    if (tagEl && navEv.to) tagEl.textContent = `● SYNCING · ${navEv.to.pathname}`;
    const load = e.loader;
    e.loader = async () => {
      if (isTraverse) {
        await load();
      } else {
        await Promise.all([leave(), load()]);
      }
    };
  });
  document.addEventListener('astro:before-swap', () => cleanup());
  document.addEventListener('astro:after-swap', () => {
    currentPath = location.pathname;
    syncFlags();
    beforeInit?.();
    document.getElementById('loader')?.remove();
  });
  document.addEventListener('astro:page-load', () => {
    currentPath = location.pathname;
    if (!navigating) return void boot(setup);
    navigating = false;
    enter({ transition: navKind !== 'traverse', instant: navKind === 'traverse' });
  });
  beforeInit?.();
  boot(setup);
}
