import { useState } from 'react';
import { sections } from '../data/profile.js';
import useRouteTransition from '../hooks/useRouteTransition.js';
import Reveal from '../components/Reveal.jsx';

// Last stop on the home page: a small café facade whose door opens on hover
// and leads into /cafe.
export default function CafeTeaser() {
  const go = useRouteTransition();
  const [open, setOpen] = useState(false);
  const t = sections.cafeTeaser;

  return (
    <section aria-labelledby="cafe-teaser-title" className="section overflow-hidden bg-cream text-espresso">
      <div className="wrap grid items-center gap-14 md:grid-cols-12">
        <Reveal className="md:col-span-6">
          <h2 id="cafe-teaser-title" className="text-[clamp(3rem,7vw,6.5rem)]">
            {t.title} <span className="serif block text-olive">{t.emphasis}</span>
          </h2>
          <p className="mt-6 max-w-[28rem] text-[1.0625rem] text-espresso/80">
            Shreya&apos;s Café: every place I have ranked on Beli, arranged in a small café you can explore.
          </p>
          <button
            type="button"
            className="btn mt-10 bg-espresso text-cream hover:bg-olive"
            onMouseEnter={() => setOpen(true)}
            onMouseLeave={() => setOpen(false)}
            onFocus={() => setOpen(true)}
            onBlur={() => setOpen(false)}
            onClick={() => go('/cafe')}
          >
            Step inside
          </button>
        </Reveal>

        <Reveal className="md:col-span-6" delay={0.1}>
          <button
            type="button"
            aria-label="Enter Shreya's Café"
            onMouseEnter={() => setOpen(true)}
            onMouseLeave={() => setOpen(false)}
            onClick={() => go('/cafe')}
            className="block w-full"
            style={{ viewTransitionName: 'cafe-facade' }}
          >
            <Facade open={open} />
          </button>
        </Reveal>
      </div>
    </section>
  );
}

function Facade({ open }) {
  return (
    <svg viewBox="0 0 520 420" className="w-full" aria-hidden>
      <defs>
        <linearGradient id="glow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f7d9a8" />
          <stop offset="1" stopColor="#e9b878" />
        </linearGradient>
      </defs>
      {/* ground shadow */}
      <ellipse cx="260" cy="404" rx="230" ry="10" fill="#2b211b" opacity="0.12" />
      {/* building */}
      <rect x="40" y="70" width="440" height="330" fill="#f6efe2" />
      <rect x="40" y="70" width="440" height="18" fill="#5f4330" />
      <rect x="40" y="380" width="440" height="20" fill="#8c9a7e" />
      {/* sign */}
      <text x="260" y="128" textAnchor="middle" fontFamily="Instrument Serif, Georgia, serif" fontStyle="italic" fontSize="34" fill="#2b211b">
        Shreya&apos;s Café
      </text>
      {/* awning */}
      {Array.from({ length: 11 }, (_, i) => (
        <path
          key={i}
          d={`M${60 + i * 36.4} 150 h36.4 v34 q-18.2 12 -36.4 0 z`}
          fill={i % 2 ? '#efe6d5' : '#8c9a7e'}
        />
      ))}
      {/* windows */}
      {[70, 330].map((x) => (
        <g key={x}>
          <rect x={x} y="200" width="120" height="150" fill="url(#glow)" />
          <rect x={x} y="200" width="120" height="150" fill="none" stroke="#5f4330" strokeWidth="6" />
          <line x1={x + 60} y1="200" x2={x + 60} y2="350" stroke="#5f4330" strokeWidth="3" />
          <rect x={x + 14} y="318" width="92" height="10" fill="#5f4330" opacity="0.35" />
          <circle cx={x + 30} cy="306" r="12" fill="#5f6a4b" opacity="0.8" />
        </g>
      ))}
      {/* doorway and door */}
      <rect x="215" y="210" width="90" height="170" fill="#2b211b" />
      <rect x="215" y="210" width="90" height="170" fill="url(#glow)" opacity="0.9" />
      <g
        style={{
          transformOrigin: '215px 295px',
          transform: open ? 'perspective(600px) rotateY(-58deg)' : 'none',
          transition: 'transform 700ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <rect x="215" y="210" width="90" height="170" fill="#5f4330" />
        <rect x="229" y="226" width="62" height="78" fill="#f7d9a8" opacity="0.55" />
        <circle cx="292" cy="300" r="4" fill="#d6b98a" />
      </g>
      {/* planters */}
      <rect x="196" y="360" width="16" height="20" fill="#b98b5e" />
      <circle cx="204" cy="352" r="12" fill="#5f6a4b" />
      <rect x="308" y="360" width="16" height="20" fill="#b98b5e" />
      <circle cx="316" cy="352" r="12" fill="#5f6a4b" />
    </svg>
  );
}
