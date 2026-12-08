import Section, { PhaseNote } from '../components/Section.jsx';
import { sections } from '../data/profile.js';
import { thinking, thinkingIntro } from '../data/thinking.js';

export default function Thinking() {
  return (
    <Section section={sections.thinking}>
      <p className="-mt-6 mb-10 max-w-2xl text-muted">{thinkingIntro}</p>
      <ol className="border-t border-border">
        {thinking.map((t, i) => (
          <li key={t.slug} className="flex items-baseline gap-6 border-b border-border py-6">
            <span className="label">0{i + 1}</span>
            <span className="font-display text-2xl font-semibold tracking-tight md:text-4xl">{t.title}</span>
            {!t.published && <span className="chip ml-auto shrink-0">Soon</span>}
          </li>
        ))}
      </ol>
      <PhaseNote phase={7}>Hover excerpts and article pages.</PhaseNote>
    </Section>
  );
}
