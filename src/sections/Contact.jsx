import { useState } from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import Section, { PhaseNote } from '../components/Section.jsx';
import { profile, sections } from '../data/profile.js';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const btn =
    'glass inline-flex min-h-[44px] items-center gap-2 rounded-full px-6 py-3 font-medium';

  return (
    <Section section={sections.contact}>
      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={copyEmail} className={btn} aria-live="polite">
          {copied ? 'Copied' : 'Copy email'}
        </button>
        <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className={btn}>
          <FaLinkedin aria-hidden /> LinkedIn
        </a>
        <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className={btn}>
          <FaGithub aria-hidden /> GitHub
        </a>
        <a href={profile.resume} target="_blank" rel="noopener noreferrer" className={btn}>
          Resume
        </a>
      </div>
      <PhaseNote phase={4}>Working contact form (Formspree) with honeypot and confetti.</PhaseNote>
    </Section>
  );
}
