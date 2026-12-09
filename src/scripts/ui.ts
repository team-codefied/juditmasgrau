/** Small, dependency-free UI behaviour. Re-runs after each Astro view transition. */

type Lang = 'es' | 'ca';

export function getLang(): Lang {
  return document.documentElement.dataset.lang === 'ca' ? 'ca' : 'es';
}

function setLang(l: Lang) {
  document.documentElement.dataset.lang = l;
  document.documentElement.lang = l;
  try { localStorage.setItem('lang', l); } catch {}
  document.querySelectorAll<HTMLButtonElement>('[data-set-lang]').forEach((b) =>
    b.setAttribute('aria-pressed', String(b.dataset.setLang === l)),
  );
  document.dispatchEvent(new CustomEvent('langchange', { detail: l }));
}

let io: IntersectionObserver | undefined;

function init() {
  document.documentElement.classList.add('js');

  // language
  setLang(getLang());
  document.querySelectorAll<HTMLButtonElement>('[data-set-lang]').forEach((b) => {
    b.onclick = () => setLang(b.dataset.setLang as Lang);
  });

  // sticky header state
  const header = document.querySelector<HTMLElement>('[data-header]');
  const onScroll = () => header?.classList.toggle('scrolled', window.scrollY > 12);
  window.removeEventListener('scroll', (window as any).__onScroll);
  (window as any).__onScroll = onScroll;
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // mobile menu
  const burger = document.querySelector<HTMLButtonElement>('[data-burger]');
  const nav = document.querySelector<HTMLElement>('[data-nav]');
  const setMenu = (open: boolean) => {
    burger?.setAttribute('aria-expanded', String(open));
    nav?.classList.toggle('open', open);
  };
  if (burger && nav) {
    burger.onclick = () => setMenu(burger.getAttribute('aria-expanded') !== 'true');
    nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
    document.onkeydown = (e) => {
      if (e.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') { setMenu(false); burger.focus(); }
    };
  }

  // privacy link opens the <details>
  document.querySelector('[data-open-privacy]')?.addEventListener('click', () => {
    (document.getElementById('privacidad') as HTMLDetailsElement | null)?.setAttribute('open', '');
  });

  // reveal on scroll
  io?.disconnect();
  const items = document.querySelectorAll<HTMLElement>('[data-reveal]');
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    items.forEach((el) => el.classList.add('in'));
  } else {
    io = new IntersectionObserver(
      (entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io!.unobserve(en.target); } }),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
    items.forEach((el) => io!.observe(el));
  }
}

document.addEventListener('astro:page-load', init);
