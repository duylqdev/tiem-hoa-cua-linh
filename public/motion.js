// Runs before the page is drawn, so nothing flashes. Everything here is skipped
// when the visitor's device asks for less motion.
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // The opening animations play when someone arrives or reloads, not when moving between pages.
  const nav = performance.getEntriesByType('navigation')[0]?.type;
  const inside = document.referrer.startsWith(location.origin + '/');
  if (nav === 'reload' || (nav === 'navigate' && !inside)) {
    document.documentElement.classList.add('intro');
    setTimeout(() => document.documentElement.classList.remove('intro'), 3200);
  }

  // A tapped photo grows into the big photo of its page, and shrinks back afterwards.
  let clicked = null;
  addEventListener('click', (e) => { clicked = e.target.closest?.('a')?.querySelector('img') ?? null; }, true);
  const inView = (el) => { const r = el.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; };
  const big = () => { const el = document.querySelector('#photo img'); return el && inView(el) ? el : null; };
  const small = (url) => {
    const path = new URL(url).pathname;
    if (!path.startsWith('/hoa/')) return null;
    return [...document.querySelectorAll(`main a[href="${CSS.escape(path).replaceAll('\\', '')}"] img`)].find(inView) ?? null;
  };
  const name = (el, transition) => {
    document.querySelectorAll('.morph').forEach((x) => x.classList.remove('morph'));
    if (!el) return;
    el.classList.add('morph');
    const done = () => el.classList.remove('morph');
    transition.finished.then(done, done);
  };
  addEventListener('pageswap', (e) => {
    if (!e.viewTransition || !e.activation?.entry?.url) return;
    const { entry, navigationType } = e.activation;
    const thumb = clicked && small(entry.url) && clicked.closest('main') ? clicked : small(entry.url);
    name(navigationType === 'traverse' ? big() ?? thumb : thumb ?? big(), e.viewTransition);
    clicked = null;
  });
  addEventListener('pagereveal', (e) => {
    const from = window.navigation?.activation;
    if (!e.viewTransition || !from?.from?.url) return;
    const thumb = small(from.from.url);
    name(from.navigationType === 'traverse' ? thumb ?? big() : big() ?? thumb, e.viewTransition);
  });
})();
