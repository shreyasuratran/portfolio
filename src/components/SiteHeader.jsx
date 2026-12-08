import { navLinks, profile } from '../data/profile.js';
import { scrollToId } from '../app/scrollTo.js';

// Floating glass pill at top center. Phase 2 adds hide-on-scroll-down and
// magnetic Resume button.
export default function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <nav
        aria-label="Primary"
        className="glass flex items-center gap-1 rounded-full py-1.5 pl-5 pr-1.5 text-sm hover:shadow-none"
      >
        <button
          type="button"
          onClick={() => scrollToId('hero')}
          className="mr-2 font-display font-semibold tracking-tight"
        >
          {profile.name}
        </button>
        <ul className="hidden items-center md:flex">
          {navLinks.map((l) => (
            <li key={l.id}>
              <button
                type="button"
                onClick={() => scrollToId(l.id)}
                className="rounded-full px-3 py-2 text-muted transition-colors duration-hover hover:text-text"
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>
        <a
          href={profile.resume}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-1 rounded-full bg-text px-4 py-2 font-medium text-bg transition-opacity duration-hover hover:opacity-90"
        >
          Resume
        </a>
      </nav>
    </header>
  );
}
