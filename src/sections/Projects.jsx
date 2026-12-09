import { FiArrowUpRight } from 'react-icons/fi';
import Reveal from '../components/Reveal.jsx';
import { sections } from '../data/profile.js';
import { projects } from '../data/projects.js';

// Compact, secondary: same column grid as the Work entries, smaller scale.
export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="pb-[clamp(5rem,10vw,8rem)]">
      <div className="wrap">
        <Reveal className="grid gap-8 border-t border-rule pt-12 md:grid-cols-12 md:gap-10 md:pt-16">
          <h2 id="projects-title" className="text-[clamp(1.75rem,2.6vw,2.25rem)] md:col-span-4">
            {sections.projects.title}
          </h2>
          <ul className="grid gap-10 sm:grid-cols-2 md:col-span-8">
            {projects.map((p) => (
              <li key={p.slug}>
                <h3 className="font-display text-xl font-semibold tracking-[-0.02em]">{p.title}</h3>
                <p className="mt-2 text-graphite">{p.description}</p>
                <p className="mt-2 text-sm text-muted">{p.tags.join(' · ')}</p>
                {(p.links.live || p.links.repo) && (
                  <p className="mt-3 flex gap-5 text-sm font-medium">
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
                )}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
