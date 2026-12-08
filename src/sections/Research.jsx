import Section, { PhaseNote } from '../components/Section.jsx';
import { sections } from '../data/profile.js';
import { research } from '../data/experience.js';

export default function Research() {
  return (
    <Section section={sections.research}>
      <div className="space-y-6">
        {research.map((r) => (
          <article key={r.id} id={`research-${r.id}`} className="glass p-6 md:p-10">
            <h3 className="text-3xl">{r.name}</h3>
            <p className="mt-1 text-muted">
              {r.role}
              {r.dates && ` · ${r.dates}`}
            </p>
            <ul className="mt-6 list-disc space-y-2 pl-5 marker:text-muted">
              {r.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <PhaseNote phase={4}>Stacking cards; YASPE links to the window demo.</PhaseNote>
    </Section>
  );
}
