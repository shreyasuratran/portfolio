import { useDeferredValue, useMemo, useState } from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import { PRICE_LABEL, categories, cityLabel, countries, cuisines, filterRestaurants, restaurants } from './data.js';

const initial = { q: '', category: '', country: '', city: '', cuisine: '', price: '', minScore: 0, sort: 'rank' };
const PAGE = 30;

// The complete directory as plain, accessible HTML. Works without WebGL.
export default function Directory() {
  const [f, setF] = useState(initial);
  const [shown, setShown] = useState(PAGE);
  const deferred = useDeferredValue(f);
  const results = useMemo(() => filterRestaurants(deferred), [deferred]);

  const cityOptions = useMemo(
    () => [...new Set(restaurants.filter((r) => !f.country || r.country === f.country).map(cityLabel))].sort(),
    [f.country],
  );

  const set = (k) => (e) => {
    const v = e.target.type === 'range' ? Number(e.target.value) : e.target.value;
    setF((prev) => ({ ...prev, [k]: v, ...(k === 'country' ? { city: '' } : {}) }));
    setShown(PAGE);
  };

  const field = 'h-11 w-full rounded-lg border border-espresso/15 bg-paper px-3 text-[15px] text-espresso focus:border-espresso/40';
  const active = JSON.stringify(f) !== JSON.stringify(initial);

  return (
    <section id="directory" aria-labelledby="directory-title" className="scroll-mt-20 bg-paper py-[clamp(4rem,9vw,8rem)] text-espresso">
      <div className="wrap">
        <header className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-olive">The table menu</p>
            <h2 id="directory-title" className="mt-2 text-[clamp(2.5rem,5vw,4.5rem)]">
              Every place, <span className="serif">ranked</span>
            </h2>
          </div>
          <p className="max-w-sm text-espresso/70">Search by name, city, or cuisine, or narrow it down with the filters.</p>
        </header>

        <form role="search" onSubmit={(e) => e.preventDefault()} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <label className="sm:col-span-2">
            <span className="sr-only">Search</span>
            <input type="search" value={f.q} onChange={set('q')} placeholder="Search places, cities, cuisines" className={field} />
          </label>
          <Select label="Category" value={f.category} onChange={set('category')} options={categories} cls={field} />
          <Select label="Cuisine" value={f.cuisine} onChange={set('cuisine')} options={cuisines} cls={field} />
          <Select label="Country" value={f.country} onChange={set('country')} options={countries} cls={field} />
          <Select label="City" value={f.city} onChange={set('city')} options={cityOptions} cls={field} />
          <Select
            label="Price"
            value={f.price}
            onChange={set('price')}
            options={[1, 2, 3, 4].map((p) => ({ value: String(p), label: PRICE_LABEL[p] }))}
            cls={field}
          />
          <Select
            label="Sort"
            value={f.sort}
            onChange={set('sort')}
            all={false}
            options={[
              { value: 'rank', label: 'Sort: my ranking' },
              { value: 'score', label: 'Sort: score' },
              { value: 'name', label: 'Sort: name' },
            ]}
            cls={field}
          />
          <label className="flex items-center gap-3 sm:col-span-2 lg:col-span-3">
            <span className="shrink-0 text-sm text-espresso/75">
              Score at least <strong className="tabular-nums">{f.minScore.toFixed(1)}</strong>
            </span>
            <input type="range" min="0" max="10" step="0.5" value={f.minScore} onChange={set('minScore')} className="w-full accent-[var(--olive)]" />
          </label>
          <button
            type="button"
            disabled={!active}
            onClick={() => {
              setF(initial);
              setShown(PAGE);
            }}
            className="h-11 rounded-lg text-sm font-medium underline-offset-4 hover:underline disabled:opacity-40"
          >
            Clear filters
          </button>
        </form>

        <p className="mt-8 text-sm text-espresso/70" aria-live="polite">
          {results.length} {results.length === 1 ? 'place' : 'places'}
        </p>

        <ul className="mt-3 border-t border-espresso/10">
          {results.slice(0, shown).map((r) => (
            <li key={r.id} className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-1 border-b border-espresso/10 py-4 md:grid-cols-[3rem_1.4fr_1fr_4rem_3.5rem] md:items-baseline">
              <span className="hidden text-sm tabular-nums text-olive md:block" title={`#${r.rank} in ${r.category}`}>
                #{r.rank}
              </span>
              <span>
                <span className="font-display text-lg font-semibold tracking-[-0.015em]">
                  {r.website ? (
                    <a className="link" href={r.website} target="_blank" rel="noopener noreferrer">
                      {r.name}
                      <FiArrowUpRight aria-hidden className="ml-0.5 inline text-sm opacity-50" />
                    </a>
                  ) : (
                    r.name
                  )}
                </span>
                <span className="block text-sm text-espresso/65">{[r.neighborhood, cityLabel(r), r.country].filter(Boolean).join(' · ')}</span>
              </span>
              <span className="order-last col-span-2 text-sm text-espresso/75 md:order-none md:col-span-1">
                {r.category} · {r.cuisines.slice(0, 3).join(', ') || '—'}
              </span>
              <span className="hidden text-sm text-espresso/65 md:block">{PRICE_LABEL[r.price] ?? ''}</span>
              <span className="row-start-1 text-right font-display text-lg font-semibold tabular-nums md:row-auto">
                {r.score.toFixed(1)}
              </span>
            </li>
          ))}
        </ul>
        {shown < results.length && (
          <button type="button" onClick={() => setShown((n) => n + PAGE * 2)} className="btn mt-8 bg-espresso text-cream hover:bg-olive">
            Show more ({results.length - shown} left)
          </button>
        )}
      </div>
    </section>
  );
}

function Select({ label, value, onChange, options, cls, all = true }) {
  return (
    <label>
      <span className="sr-only">{label}</span>
      <select value={value} onChange={onChange} className={cls}>
        {all && <option value="">{`${label}: all`}</option>}
        {options.map((o) => {
          const { value: v, label: l } = typeof o === 'object' ? o : { value: o, label: o };
          return (
            <option key={v} value={v}>
              {l}
            </option>
          );
        })}
      </select>
    </label>
  );
}
