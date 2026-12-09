import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import { PRICE_LABEL, categories, cities, drawRecommendation, place, topRated } from './data.js';

const score = (s) => s.toFixed(1);

// Menu board: highest-rated places per category, set like a café menu.
export function MenuPanel() {
  const [cat, setCat] = useState(categories[0]);
  const list = topRated(cat, 10);
  return (
    <div>
      <div role="tablist" aria-label="Category" className="-mx-1 mb-6 flex flex-wrap gap-1">
        {categories.map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={c === cat}
            onClick={() => setCat(c)}
            className={`rounded-full px-3.5 py-2 text-sm transition-colors ${c === cat ? 'bg-espresso text-cream' : 'hover:bg-espresso/5'}`}
          >
            {c}
          </button>
        ))}
      </div>
      <ol role="tabpanel" aria-label={`Top ${cat}`} className="space-y-4">
        {list.map((r) => (
          <li key={r.id}>
            <div className="flex items-baseline gap-2">
              <span className="w-6 shrink-0 text-sm tabular-nums text-olive">{r.rank}</span>
              <span className="font-display text-lg font-semibold tracking-[-0.015em]">{r.name}</span>
              <span aria-hidden className="mx-1 flex-1 translate-y-[-0.3em] border-b border-dotted border-espresso/30" />
              <span className="tabular-nums">{score(r.score)}</span>
            </div>
            <p className="pl-8 text-sm text-espresso/70">
              {[r.cuisines.slice(0, 2).join(', '), place(r)].filter(Boolean).join(' · ')}
            </p>
          </li>
        ))}
      </ol>
      <p className="mt-8 text-xs text-espresso/60">Scores are my Beli ratings out of 10.</p>
    </div>
  );
}

// Recommendation jar: one random place scored 8 or higher.
export function JarPanel() {
  const [pick, setPick] = useState(() => drawRecommendation());
  return (
    <div>
      <AnimatePresence mode="wait">
        <motion.article
          key={pick.id}
          initial={{ opacity: 0, y: 16, rotate: -1.5 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          exit={{ opacity: 0, y: -12, rotate: 1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-sm bg-paper p-7 shadow-[0_1px_0_rgba(0,0,0,0.04),0_18px_40px_-24px_rgba(43,33,27,0.45)]"
          aria-live="polite"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-olive">{pick.category}</p>
          <h3 className="mt-2 text-3xl">{pick.name}</h3>
          <p className="mt-2 text-espresso/75">{place(pick)}</p>
          <dl className="mt-6 grid grid-cols-3 gap-4 border-t border-espresso/10 pt-5 text-sm">
            <div>
              <dt className="text-espresso/60">My score</dt>
              <dd className="font-display text-2xl font-semibold tabular-nums">{score(pick.score)}</dd>
            </div>
            <div>
              <dt className="text-espresso/60">Price</dt>
              <dd className="font-display text-2xl font-semibold">{PRICE_LABEL[pick.price] ?? '—'}</dd>
            </div>
            <div>
              <dt className="text-espresso/60">Rank</dt>
              <dd className="font-display text-2xl font-semibold tabular-nums">#{pick.rank}</dd>
            </div>
          </dl>
          {pick.cuisines.length > 0 && <p className="mt-5 text-sm text-espresso/75">{pick.cuisines.join(' · ')}</p>}
          {pick.website && (
            <a className="link mt-5 inline-flex items-center gap-1 text-sm font-medium" href={pick.website} target="_blank" rel="noopener noreferrer">
              Website <FiArrowUpRight aria-hidden />
            </a>
          )}
        </motion.article>
      </AnimatePresence>
      <button type="button" className="btn mt-6 bg-espresso text-cream hover:bg-olive" onClick={() => setPick(drawRecommendation(pick.id))}>
        Draw another
      </button>
    </div>
  );
}

// Wall map: where the places are, by country and city.
export function MapPanel() {
  const byCountry = new Map();
  for (const c of cities) {
    if (!byCountry.has(c.country)) byCountry.set(c.country, []);
    byCountry.get(c.country).push(c);
  }
  const groups = [...byCountry.entries()].sort(
    (a, b) => b[1].reduce((n, c) => n + c.count, 0) - a[1].reduce((n, c) => n + c.count, 0),
  );
  return (
    <div className="space-y-8">
      {groups.map(([country, list]) => (
        <section key={country}>
          <h3 className="flex items-baseline justify-between border-b border-espresso/15 pb-2 text-xl">
            {country}
            <span className="text-sm font-normal tabular-nums text-espresso/60">{list.reduce((n, c) => n + c.count, 0)}</span>
          </h3>
          <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-1.5 text-sm">
            {list.map((c) => (
              <li key={`${c.city}${c.region}`} className="flex justify-between gap-3">
                <span>{c.region ? `${c.city}, ${c.region}` : c.city}</span>
                <span className="tabular-nums text-espresso/60">{c.count}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
