import Reveal from '../components/Reveal.jsx';
import { experience } from '../data/experience.js';
import { recognition, sections } from '../data/profile.js';

export default function Work() {
  const s = sections.work;
  return (
    <section id="work" aria-labelledby="work-title" className="pb-[clamp(4rem,8vw,6rem)] pt-[clamp(4rem,8vw,7rem)]">
      <div className="wrap">
        <Reveal as="header" className="mb-16 grid gap-6 md:mb-24 md:grid-cols-12">
          <h2 id="work-title" className="text-section md:col-span-5">
            {s.title}
          </h2>
          <p className="max-w-[30rem] self-end font-display text-[clamp(1.25rem,2vw,1.6rem)] font-medium leading-snug tracking-[-0.02em] text-graphite md:col-span-6 md:col-start-7">
            {s.lead}
          </p>
        </Reveal>

        <ol>
          {experience.map((e) => (
            <li key={e.id} id={`exp-${e.id}`} className="scroll-mt-24 border-t border-rule">
              <Reveal as="article" className="grid gap-6 py-12 md:grid-cols-12 md:gap-10 md:py-16">
                <header className="md:sticky md:top-28 md:col-span-4 md:self-start">
                  <p className="kicker">{e.kind}</p>
                  <h3 className="mt-3 text-[clamp(2rem,3.6vw,3.25rem)]">{e.org}</h3>
                  <p className="mt-2 text-sm text-muted">{e.location}</p>
                </header>
                <div className="space-y-10 md:col-span-8">
                  {e.roles.map((r) => (
                    <div key={r.title}>
                      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                        <h4 className="font-display text-xl font-semibold tracking-[-0.02em]">{r.title}</h4>
                        <p className="shrink-0 text-sm tabular-nums text-muted">{r.dates}</p>
                      </div>
                      <ul className="mt-4 space-y-3 text-graphite">
                        {r.bullets.map((b) => (
                          <li key={b} className="relative pl-5 before:absolute before:left-0 before:top-[0.8em] before:h-px before:w-2.5 before:bg-blue-soft">
                            {b}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal className="grid gap-6 border-t border-rule pt-12 md:grid-cols-12 md:gap-10">
          <h3 className="kicker md:col-span-4">Recognition</h3>
          <ul className="space-y-2 text-graphite md:col-span-8">
            {recognition.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
