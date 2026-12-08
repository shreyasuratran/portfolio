import Section from '../components/Section.jsx';
import { sections } from '../data/profile.js';
import { teaching } from '../data/experience.js';

export default function Teaching() {
  const { pitchToPrototype: p2p, convergent } = teaching;
  return (
    <Section section={sections.teaching}>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <article className="glass p-6 md:p-8">
          <h3 className="text-2xl">{p2p.title}</h3>
          <p className="mt-3 text-muted">{p2p.summary}</p>
          <ol className="mt-6 space-y-2">
            {p2p.lessons.map((l, i) => (
              <li key={i} className="flex gap-3">
                <span className="label pt-1.5">0{i + 1}</span>
                <span>{l}</span>
              </li>
            ))}
          </ol>
        </article>
        <article className="glass p-6 md:p-8">
          <h3 className="text-2xl">{convergent.title}</h3>
          <p className="mt-3 text-muted">{convergent.summary}</p>
        </article>
      </div>
    </Section>
  );
}
