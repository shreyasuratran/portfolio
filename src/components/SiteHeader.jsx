import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { navLinks, profile } from '../data/profile.js';
import { scrollToId } from '../app/scrollTo.js';
import useRouteTransition from '../hooks/useRouteTransition.js';

// Slim top bar. Hides while scrolling down, returns on scroll up.
// `tone` adapts it to the café's warmer palette.
export default function SiteHeader({ tone = 'portfolio' }) {
  const [hidden, setHidden] = useState(false);
  const { pathname } = useLocation();
  const go = useRouteTransition();

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > last && y > 120);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const onHome = pathname === '/';
  const linkCls = 'link rounded-sm py-2 transition-colors';
  const cafe = tone === 'cafe';

  const navigateSection = (id) => (onHome ? scrollToId(id) : go('/'));

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-out ${hidden ? '-translate-y-full' : ''}`}
    >
      <div className={`wrap flex h-16 items-center justify-between text-sm ${cafe ? 'text-espresso' : 'text-charcoal'}`}>
        <Link to="/" className="font-display text-[15px] font-semibold tracking-[-0.02em]" onClick={(e) => { if (onHome) { e.preventDefault(); scrollToId('hero', { offset: 0 }); } }}>
          {profile.name}
        </Link>
        <nav aria-label="Primary">
          <ul className="flex items-center gap-5 md:gap-7">
            {navLinks.map((l) => (
              <li key={l.label} className={l.id ? 'hidden sm:block' : ''}>
                {l.to ? (
                  <button
                    type="button"
                    className={`${linkCls} ${pathname === l.to ? 'serif text-base' : ''}`}
                    aria-current={pathname === l.to ? 'page' : undefined}
                    onClick={() => go(l.to)}
                  >
                    {l.label}
                  </button>
                ) : (
                  <button type="button" className={linkCls} onClick={() => navigateSection(l.id)}>
                    {l.label}
                  </button>
                )}
              </li>
            ))}
            <li>
              <a className={`btn min-h-0 px-4 py-2 text-[13px] ${cafe ? 'bg-espresso text-cream hover:bg-olive' : 'btn-solid'}`} href={profile.resume} target="_blank" rel="noopener noreferrer">
                Resume
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
