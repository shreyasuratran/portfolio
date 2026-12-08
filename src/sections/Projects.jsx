import Section, { PhaseNote } from '../components/Section.jsx';
import { sections } from '../data/profile.js';
import { projects } from '../data/projects.js';

export default function Projects() {
  const main = projects.filter((p) => !p.earlier);
  const earlier = projects.filter((p) => p.earlier);
  return (
    <Section section={sections.projects}>
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {main.map((p) => (
          <li key={p.slug} className={p.flagship ? 'md:col-span-2' : ''}>
            <ProjectCard project={p} />
          </li>
        ))}
      </ul>
      <h3 className="label mb-4 mt-12">Earlier builds</h3>
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {earlier.map((p) => (
          <li key={p.slug}>
            <ProjectCard project={p} />
          </li>
        ))}
      </ul>
      <PhaseNote phase={4}>Horizontal scroll with tilt cards and live demo previews.</PhaseNote>
    </Section>
  );
}

function ProjectCard({ project }) {
  const { live, repo } = project.links;
  return (
    <article className="glass flex h-full flex-col p-6 md:p-8">
      <span className="chip self-start">{project.status}</span>
      <h4 className="mt-5 text-2xl md:text-3xl">{project.title}</h4>
      <p className="mt-3 text-muted">{project.description}</p>
      <ul className="mt-5 flex flex-wrap gap-2">
        {project.tags.map((t) => (
          <li key={t} className="chip">
            {t}
          </li>
        ))}
      </ul>
      {(live || repo) && (
        <p className="mt-auto flex gap-5 pt-6 text-sm font-medium">
          {live && (
            <a href={live} target="_blank" rel="noopener noreferrer" className="text-accent-soft hover:underline">
              Live
            </a>
          )}
          {repo && (
            <a href={repo} target="_blank" rel="noopener noreferrer" className="text-accent-soft hover:underline">
              GitHub
            </a>
          )}
        </p>
      )}
    </article>
  );
}
