import Section, { PhaseNote } from '../components/Section.jsx';
import { sections } from '../data/profile.js';
import { convergent, work } from '../data/experience.js';

export default function Work() {
  return (
    <Section section={sections.work}>
      <div className="space-y-6">
        {work.map((job) => (
          <article key={job.id} id={`work-${job.id}`} className="glass p-6 md:p-10">
            <p className="label" style={{ color: job.accent }}>
              {job.capability}
            </p>
            <h3 className="mt-4 text-3xl md:text-4xl">{job.company}</h3>
            <p className="mt-1 text-muted">
              {job.role} · {job.dates}
            </p>
            <ul className="mt-6 list-disc space-y-2 pl-5 marker:text-muted">
              {job.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </article>
        ))}

        <article id={`work-${convergent.id}`} className="glass p-6 md:p-8">
          <p className="label">{convergent.capability}</p>
          <h3 className="mt-4 text-2xl">{convergent.company}</h3>
          <div className="mt-4 space-y-4">
            {convergent.roles.map((r) => (
              <div key={r.role}>
                <p className="font-medium">
                  {r.role} <span className="text-muted">· {r.dates}</span>
                </p>
                {r.bullets.length > 0 && (
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-muted marker:text-muted">
                    {r.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </article>
      </div>
      <PhaseNote phase={4}>Sticky company name on the left, details scrolling on the right.</PhaseNote>
    </Section>
  );
}
