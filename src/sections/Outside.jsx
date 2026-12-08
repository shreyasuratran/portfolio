import Section, { PhaseNote } from '../components/Section.jsx';
import { currently, interests, sections } from '../data/profile.js';

export default function Outside() {
  return (
    <Section section={sections.outside}>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <article className="glass col-span-2 p-6 md:row-span-2">
          <h3 className="label">Currently</h3>
          <dl className="mt-5 space-y-4">
            {Object.entries(currently).map(([k, v]) => (
              <div key={k}>
                <dt className="text-sm capitalize text-muted">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </article>
        <div className="glass col-span-2 flex min-h-[10rem] items-center justify-center p-6 text-muted">
          Mini crossword
        </div>
        {interests.map((t) => (
          <article key={t.id} className="glass p-5">
            <h3 className="text-lg">{t.title}</h3>
            <p className="mt-1 text-sm text-muted">{t.line}</p>
          </article>
        ))}
      </div>
      <PhaseNote phase={6}>Crossword, product flip cards, hover tiles.</PhaseNote>
    </Section>
  );
}
