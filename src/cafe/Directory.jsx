import { useDeferredValue, useMemo, useState } from 'react';
import { FiArrowUpRight } from 'react-icons/fi';
import { PRICE_LABEL, categories, cityLabel, countries, cuisines, filterRestaurants, restaurants } from './data.js';

const initial = { q: '', category: '', country: '', city: '', cuisine: '', price: '', minScore: 0, sort: 'rank' };
const PAGE = 40;
const SORTS = [
  { value: 'rank', label: 'my ranking' },
  { value: 'score', label: 'score' },
  { value: 'name', label: 'name' },
];

// The complete directory as plain, accessible HTML, set like a printed menu.
// Works without WebGL.
export default function Directory() {
  const [f, setF] = useState(initial);
  const [shown, setShown] = useState(PAGE);
  const deferred = useDeferredValue(f);
  const results = useMemo(() => filterRestaurants(deferred), [deferred]);

  const cityOptions = useMemo(
    () => [...new Set(restaurants.filter((r) => !f.country || r.country === f.country).map(cityLabel))].sort(),
    [f.country],
  );

  const update = (k, v) => {
    setF((prev) => ({ ...prev, [k]: v, ...(k === 'country' ? { city: '' } : {}) }));
    setShown(PAGE);
  };
  const set = (k) => (e) => update(k, e.target.type === 'range' ? Number(e.target.value) : e.target.value);
  const active = JSON.stringify({ ...f, sort: 'rank' }) !== JSON.stringify(initial);

  // Under "my ranking", group by category like sections of a menu.
  const visible = results.slice(0, shown);
  const groups =
    f.sort === 'rank'
      ? categories.map((c) => [c, visible.filter((r) => r.category === c)]).filter(([, l]) => l.length)
      : [[null, visible]];

  return (
    <section id="directory" aria-labelledby="directory-title" className="scroll-mt-16 bg-c-paper py-[clamp(4.5rem,9vw,8rem)] text-c-ink">
      <div className="wrap max-w-[64rem]">
        <header className="text-center">
          <h2 id="directory-title" className="font-serif text-[clamp(2.75rem,6vw,4.75rem)] font-normal leading-none tracking-[-0.015em]">
            The table menu
          </h2>
          <p className="serif mt-3 text-xl text-c-sub">Every place I have ranked, best first.</p>
        </header>

        <form role="search" onSubmit={(e) => e.preventDefault()} className="mt-14">
          <label className="block">
            <span className="sr-only">Search</span>
            <input
              type="search"
              value={f.q}
              onChange={set('q')}
              placeholder="Search by name, city, or cuisine"
              className="c-field h-14 font-serif text-[1.6rem] placeholder:italic placeholder:text-c-sub"
            />
          </label>

          <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5 md:grid-cols-5">
            <Select label="Category" value={f.category} onChange={set('category')} options={categories} />
            <Select label="Cuisine" value={f.cuisine} onChange={set('cuisine')} options={cuisines} />
            <Select label="Country" value={f.country} onChange={set('country')} options={countries} />
            <Select label="City" value={f.city} onChange={set('city')} options={cityOptions} />
            <Select
              label="Price"
              value={f.price}
              onChange={set('price')}
              options={[1, 2, 3, 4].map((p) => ({ value: String(p), label: PRICE_LABEL[p] }))}
            />
          </div>

          <div className="mt-6 grid items-center gap-x-10 gap-y-4 md:grid-cols-[1fr_auto]">
            <label className="flex items-center gap-4">
              <span className="shrink-0 text-[0.9375rem] text-c-sub">
                Score <span className="font-serif text-lg text-c-ink tabular-nums">{f.minScore.toFixed(1)}</span> and up
              </span>
              <input type="range" min="0" max="10" step="0.5" value={f.minScore} onChange={set('minScore')} className="c-range" />
            </label>
            <fieldset className="flex items-center gap-1 text-[0.9375rem]">
              <legend className="sr-only">Sort by</legend>
              <span className="mr-2 text-c-sub" aria-hidden>
                Sort by
              </span>
              {SORTS.map((s) => (
                <label key={s.value} className="cursor-pointer">
                  <input type="radio" name="sort" value={s.value} checked={f.sort === s.value} onChange={set('sort')} className="peer sr-only" />
                  <span className="block min-h-[44px] border-b border-transparent px-2 py-2.5 text-c-sub transition-colors hover:text-c-ink peer-checked:serif peer-checked:border-c-brown peer-checked:text-[1.075rem] peer-checked:text-c-ink peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-c-ink">
                    {s.label}
                  </span>
                </label>
              ))}
            </fieldset>
          </div>
        </form>

        <div className="mt-10 flex items-baseline justify-between border-b border-c-rule pb-3">
          <p className="serif text-lg text-c-sub" aria-live="polite">
            {results.length} {results.length === 1 ? 'place' : 'places'}
          </p>
          {active && (
            <button
              type="button"
              onClick={() => {
                setF((prev) => ({ ...initial, sort: prev.sort }));
                setShown(PAGE);
              }}
              className="link min-h-[44px] text-[0.9375rem] text-c-ink"
            >
              Clear filters
            </button>
          )}
        </div>

        {groups.map(([cat, rows]) => (
          <div key={cat ?? 'all'} className={cat ? 'mt-12' : 'mt-4'}>
            {cat && (
              <h3 className="c-ornament mb-4 font-serif text-[1.75rem] font-normal italic text-c-ink">
                <span className="px-1">{cat}</span>
              </h3>
            )}
            <ul>
              {rows.map((r) => (
                <li key={r.id} className="grid grid-cols-[2.25rem_1fr_auto] items-baseline gap-x-3 border-b border-c-rule py-4">
                  <span className="serif text-lg text-c-brown" title={`#${r.rank} in ${r.category}`}>
                    {r.rank}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-serif text-[1.5rem] leading-tight">
                      {r.website ? (
                        <a className="link group" href={r.website} target="_blank" rel="noopener noreferrer">
                          {r.name}
                          <FiArrowUpRight aria-hidden className="ml-1 inline text-base opacity-0 transition-opacity group-hover:opacity-60 group-focus-visible:opacity-60" />
                        </a>
                      ) : (
                        r.name
                      )}
                    </span>
                    <span className="mt-1 block text-[0.9375rem] leading-snug text-c-sub">
                      {[
                        [r.neighborhood, cityLabel(r)].filter(Boolean).join(', '),
                        r.country !== 'United States' && r.country,
                        !cat && r.category,
                        r.cuisines.slice(0, 2).join(', '),
                        PRICE_LABEL[r.price],
                      ]
                        .filter(Boolean)
                        .join(' · ')}
                    </span>
                  </span>
                  <span className="font-serif text-[1.5rem] leading-tight tabular-nums">{r.score.toFixed(1)}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {results.length === 0 && <p className="serif mt-10 text-center text-xl text-c-sub">Nothing matches yet. Try fewer filters.</p>}

        {shown < results.length && (
          <div className="mt-10 text-center">
            <button type="button" onClick={() => setShown((n) => n + PAGE * 2)} className="btn bg-c-ink text-c-sheet hover:bg-c-brown">
              Show more <span className="opacity-70">({results.length - shown})</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

function Select({ label, value, onChange, options }) {
  return (
    <label className="block">
      <span className="block text-[0.8125rem] font-medium text-c-sub">{label}</span>
      <select value={value} onChange={onChange} className="c-field">
        <option value="">All</option>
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
