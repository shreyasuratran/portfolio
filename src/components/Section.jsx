import SectionHeading from './Heading.jsx';

// Standard home-page section: landmark, label, title, content width.
export default function Section({ section, children, className = '', headingClassName = '' }) {
  return (
    <section id={section.id} aria-labelledby={`${section.id}-title`} className={`section ${className}`}>
      <div className="container-content">
        <SectionHeading section={section} className={headingClassName} />
        {children}
      </div>
    </section>
  );
}

// Marks layout that a later phase replaces. Visible only in previews.
export function PhaseNote({ phase, children }) {
  return (
    <p className="mt-8 rounded-card border border-dashed border-border px-4 py-3 text-sm text-muted">
      Placeholder layout. {children} Built in phase {phase}.
    </p>
  );
}
