import Section, { PhaseNote } from '../components/Section.jsx';
import { highlights, sections } from '../data/profile.js';

const fmt = new Intl.NumberFormat('en-US');

export default function Highlights() {
  return (
    <Section section={sections.highlights}>
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {highlights.map((h) => (
          <li key={h.label} className="glass p-6 md:p-8">
            <p className="font-display text-5xl font-semibold tracking-tight text-warm md:text-6xl">
              {h.prefix}
              {fmt.format(h.value)}
              {h.suffix}
            </p>
            <p className="mt-4">{h.label}</p>
            <p className="label mt-6">{h.source}</p>
          </li>
        ))}
      </ul>
      <PhaseNote phase={4}>Pinned tiles that light up and count up.</PhaseNote>
    </Section>
  );
}
