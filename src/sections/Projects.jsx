import { FiArrowUpRight } from 'react-icons/fi';
import Reveal from '../components/Reveal.jsx';
import { sections } from '../data/profile.js';
import { projects } from '../data/projects.js';

export default function Projects() {
  const s = sections.projects;
  return (
    <section id="projects" aria-labelledby="projects-title" className="section bg-paper">
      <div className="wrap">
        <Reveal as="header" className="mb-14 grid gap-6 md:mb-20 md:grid-cols-12">
          <h2 id="projects-title" className="text-section md:col-span-5">
            {s.title}
          </h2>
          <p className="max-w-[30rem] self-end font-display text-[clamp(1.25rem,2vw,1.6rem)] font-medium leading-snug tracking-[-0.02em] text-graphite md:col-span-6 md:col-start-7">
            {s.lead}
          </p>
        </Reveal>
        <ul>
          {projects.map((p) => (
            <li key={p.slug} className="border-t border-rule last:border-b">
              <Reveal className="group grid gap-3 py-8 md:grid-cols-12 md:items-baseline md:gap-10 md:py-10">
                <h3 className="text-[clamp(1.75rem,3vw,2.5rem)] transition-transform duration-500 ease-out group-hover:translate-x-1.5 md:col-span-4">
                  {p.title}
                </h3>
                <div className="md:col-span-6">
                  <p className="text-graphite">{p.description}</p>
                  <p className="mt-2 text-sm text-muted">{p.tags.join(' · ')}</p>
                </div>
                <p className="flex gap-5 text-sm font-medium md:col-span-2 md:justify-end">
                  {p.links.live && (
                    <a className="link inline-flex items-center gap-1" href={p.links.live} target="_blank" rel="noopener noreferrer">
                      Live <FiArrowUpRight aria-hidden />
                    </a>
                  )}
                  {p.links.repo && (
                    <a className="link inline-flex items-center gap-1" href={p.links.repo} target="_blank" rel="noopener noreferrer">
                      Code <FiArrowUpRight aria-hidden />
                    </a>
                  )}
                </p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
