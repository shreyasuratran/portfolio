import { useState } from 'react';
import Reveal from '../components/Reveal.jsx';
import { profile, sections } from '../data/profile.js';

// Dark section for contrast before the café. The form (Formspree) comes later;
// it needs Shreya's account and receiving address.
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

  const line = 'btn text-paper shadow-[inset_0_0_0_1px_rgba(255,255,255,0.2)] hover:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.7)]';

  return (
    <section id="contact" aria-labelledby="contact-title" className="section bg-night text-paper">
      <div className="wrap">
        <Reveal>
          <h2 id="contact-title" className="max-w-[12ch] text-[clamp(3rem,8vw,7.5rem)]">
            {sections.contact.title}
          </h2>
          <div className="mt-12 flex flex-wrap gap-3">
            <button type="button" onClick={copyEmail} className="btn bg-paper text-charcoal hover:bg-blue-soft">
              <span aria-live="polite">{copied ? 'Copied' : 'Copy email'}</span>
            </button>
            <a className={line} href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a className={line} href={profile.links.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a className={line} href={profile.resume} target="_blank" rel="noopener noreferrer">
              Resume
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
