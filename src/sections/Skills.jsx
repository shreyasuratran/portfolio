import Section, { PhaseNote } from '../components/Section.jsx';
import { sections } from '../data/profile.js';
import { capabilities, evidence } from '../data/skills.js';

export default function Skills() {
  return (
    <Section section={sections.skills}>
      <ul className="divide-y divide-border border-y border-border">
        {capabilities.map((c) => (
          <li key={c.id} className="grid grid-cols-1 gap-3 py-6 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-7">
              <h3 className="text-xl md:text-2xl">{c.title}</h3>
              <p className="mt-1 text-sm text-muted">{c.skills.join(', ')}</p>
            </div>
            <ul className="flex flex-wrap content-start gap-2 md:col-span-5">
              {c.evidence.map((id) => (
                <li key={id} className="chip">
                  {evidence[id].label}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <PhaseNote phase={4}>Hover a capability to highlight and connect its evidence.</PhaseNote>
    </Section>
  );
}
