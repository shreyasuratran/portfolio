// Renders a heading with its emphasis word in Instrument Serif italic.
export function Emphasized({ text, emphasis }) {
  if (!emphasis || !text.includes(emphasis)) return text;
  const i = text.indexOf(emphasis);
  return (
    <>
      {text.slice(0, i)}
      <span className="emphasis">{emphasis}</span>
      {text.slice(i + emphasis.length)}
    </>
  );
}

// Mono label ("02 / Work") above a section title.
export default function SectionHeading({ section, as: Tag = 'h2', className = '' }) {
  return (
    <header className={`mb-12 md:mb-16 ${className}`}>
      {section.label && <p className="label mb-5">{section.label}</p>}
      <Tag id={`${section.id}-title`} className="text-section font-display font-semibold">
        <Emphasized text={section.title} emphasis={section.emphasis} />
      </Tag>
    </header>
  );
}
