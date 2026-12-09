import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import { PRICE_LABEL, austinCafes, categories, cities, drawRecommendation, topRated } from './data.js';
import { item, list } from './Sheet.jsx';

const score = (s) => s.toFixed(1);
const where = (r) => [r.neighborhood, r.region ? `${r.city}, ${r.region}` : r.city].filter(Boolean).join(', ');

// One menu line: rank, name, dotted leader, score; details beneath.
export function MenuLine({ r, rank = r.rank, details }) {
  return (
    <>
      <div className="flex items-baseline">
        <span className="serif w-9 shrink-0 text-lg text-c-brown">{rank}</span>
        <span className="font-serif text-[1.5rem] leading-tight">{r.name}</span>
        <span aria-hidden className="c-leader" />
        <span className="font-serif text-[1.5rem] leading-tight tabular-nums">{score(r.score)}</span>
      </div>
      <p className="pl-9 text-[0.9375rem] leading-snug text-c-sub">{details}</p>
    </>
  );
}

// Menu board: highest-rated places per category.
export function MenuPanel() {
  const [cat, setCat] = useState(categories[0]);
  return (
    <div>
      <div role="tablist" aria-label="Category" className="flex flex-wrap justify-center gap-x-5 gap-y-1">
        {categories.map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={c === cat}
            onClick={() => setCat(c)}
            className={`min-h-[44px] border-b transition-colors ${
              c === cat ? 'serif border-c-brown text-[1.2rem] text-c-ink' : 'border-transparent text-[0.9375rem] text-c-sub hover:text-c-ink'
            }`}
          >
            {c}
          </button>
        ))}
      </div>
      <motion.ol
        key={cat}
        role="tabpanel"
        aria-label={`Top ${cat}`}
        variants={list}
        initial="hidden"
        animate="show"
        className="mt-8 space-y-5"
      >
        {topRated(cat, 10).map((r) => (
          <motion.li key={r.id} variants={item}>
            <MenuLine r={r} details={[r.cuisines.slice(0, 2).join(', '), where(r)].filter(Boolean).join(' · ')} />
          </motion.li>
        ))}
      </motion.ol>
    </div>
  );
}

// Recommendation jar: one slip, drawn from places scored 8 or higher.
export function JarPanel() {
  const [pick, setPick] = useState(() => drawRecommendation());
  return (
    <div className="text-center">
      <AnimatePresence mode="wait">
        <motion.article
          key={pick.id}
          initial={{ opacity: 0, y: 18, rotate: -2 }}
          animate={{ opacity: 1, y: 0, rotate: -0.6 }}
          exit={{ opacity: 0, y: -14, rotate: 1.5 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-[24rem] bg-c-paper px-8 py-10 shadow-[0_1px_0_rgba(46,58,47,0.06),0_22px_40px_-28px_rgba(43,33,27,0.55)]"
          style={{
            WebkitMaskImage: 'radial-gradient(circle at 6px 0, transparent 4px, #000 4.5px) 0 0 / 12px 100% repeat-x',
            maskImage: 'radial-gradient(circle at 6px 0, transparent 4px, #000 4.5px) 0 0 / 12px 100% repeat-x',
          }}
          aria-live="polite"
        >
          <p className="serif text-lg text-c-brown">Try</p>
          <h3 className="mt-2 font-serif text-[2.5rem] font-normal leading-[1.05] tracking-[-0.01em]">{pick.name}</h3>
          <p className="mt-3 text-c-sub">{where(pick)}</p>
          <p className="mt-6 text-[0.9375rem] text-c-sub">
            {[pick.category, pick.cuisines.slice(0, 2).join(', '), PRICE_LABEL[pick.price]].filter(Boolean).join(' · ')}
          </p>
          <p className="mt-6 font-serif text-xl">
            {score(pick.score)} <span className="serif text-base text-c-sub">from me, #{pick.rank} in {pick.category}</span>
          </p>
          {pick.website && (
            <a className="link mt-6 inline-flex items-center gap-1 text-[0.9375rem] text-c-ink" href={pick.website} target="_blank" rel="noopener noreferrer">
              Visit their website <FiArrowUpRight aria-hidden />
            </a>
          )}
        </motion.article>
      </AnimatePresence>
      <button type="button" className="btn mt-8 bg-c-ink text-c-sheet hover:bg-c-brown" onClick={() => setPick(drawRecommendation(pick.id))}>
        Draw another
      </button>
    </div>
  );
}

// Wall map: places by country, then city.
export function MapPanel() {
  const byCountry = new Map();
  for (const c of cities) {
    if (!byCountry.has(c.country)) byCountry.set(c.country, []);
    byCountry.get(c.country).push(c);
  }
  const total = (l) => l.reduce((n, c) => n + c.count, 0);
  const groups = [...byCountry.entries()].sort((a, b) => total(b[1]) - total(a[1]));
  return (
    <motion.div variants={list} initial="hidden" animate="show" className="space-y-10">
      {groups.map(([country, cs]) => (
        <motion.section key={country} variants={item}>
          <h3 className="flex items-baseline border-b border-c-rule pb-2 font-serif text-[1.75rem] font-normal tracking-[-0.01em]">
            {country}
            <span className="serif ml-auto text-lg text-c-sub">{total(cs)}</span>
          </h3>
          <ul className="mt-3 grid gap-x-8 gap-y-1.5 sm:grid-cols-2">
            {cs.map((c) => (
              <li key={`${c.city}${c.region}`} className="flex items-baseline text-[0.9375rem]">
                <span>{c.region ? `${c.city}, ${c.region}` : c.city}</span>
                <span aria-hidden className="c-leader" />
                <span className="tabular-nums text-c-sub">{c.count}</span>
              </li>
            ))}
          </ul>
        </motion.section>
      ))}
    </motion.div>
  );
}

// Café passport: a stamp for each Austin coffee place I have ranked.
const INKS = ['var(--c-ink)', 'var(--c-brown)', '#47607e'];
const tilt = (i) => (((i * 37) % 11) - 5) * 0.55;

export function PassportPanel() {
  return (
    <motion.ol
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05, delayChildren: 0.25 } } }}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 gap-x-5 gap-y-6 min-[420px]:grid-cols-2"
    >
      {austinCafes.map((r, i) => {
        const ink = INKS[i % INKS.length];
        return (
          <motion.li
            key={r.id}
            variants={{
              hidden: { opacity: 0, scale: 1.18, rotate: tilt(i) - 4 },
              show: { opacity: 1, scale: 1, rotate: tilt(i), transition: { duration: 0.35, ease: [0.3, 1.4, 0.5, 1] } },
            }}
            className="relative flex min-h-[9.5rem] flex-col items-center justify-center rounded-[14px] border-[1.5px] px-4 py-5 text-center"
            style={{ color: ink, borderColor: ink }}
          >
            <span aria-hidden className="pointer-events-none absolute inset-[5px] rounded-[10px] border border-dashed opacity-50" style={{ borderColor: ink }} />
            <span className="text-[0.8125rem] font-semibold uppercase tracking-[0.16em]">No. {i + 1}</span>
            <span className="mt-1.5 font-serif text-[1.3rem] leading-tight">{r.name}</span>
            {r.neighborhood && <span className="mt-1 text-[0.875rem] opacity-80">{r.neighborhood}</span>}
            <span className="serif mt-2 text-lg">{score(r.score)}</span>
          </motion.li>
        );
      })}
    </motion.ol>
  );
}
