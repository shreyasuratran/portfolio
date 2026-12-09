// In-page navigation. HashRouter owns the URL hash, so section links scroll by
// element id instead of `#id` hrefs. Uses Lenis when it is running.
export function scrollToId(id, { offset = -24 } = {}) {
  const el = document.getElementById(id);
  if (!el) return;
  if (window.__lenis) {
    window.__lenis.scrollTo(el, { offset, duration: 1.4 });
  } else {
    const top = el.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top });
  }
}

// Route change wrapped in a view transition where supported.
export function withViewTransition(update) {
  if (document.startViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.startViewTransition(update);
  } else {
    update();
  }
}
