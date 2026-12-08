// In-page navigation. HashRouter owns the URL hash, so section links scroll
// by element id instead of using `#id` hrefs. Phase 2 routes this through
// Lenis (lenis.scrollTo(target, { offset: -80 })).
export function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const top = el.getBoundingClientRect().top + window.scrollY - 80;
  window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
}
