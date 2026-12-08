import { wins } from '../data/wins.js';

// Strip of four glass badges. No numbered label per the spec's label list.
export default function Wins() {
  return (
    <section id="wins" aria-label="Wins" className="py-12">
      <ul className="container-content grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {wins.map((w) => (
          <li key={w.title} className="glass p-5">
            <p className="font-display font-semibold leading-snug">{w.title}</p>
            {w.detail && <p className="mt-1 text-sm text-muted">{w.detail}</p>}
            {w.date && <p className="label mt-4">{w.date}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}
