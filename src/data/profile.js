// Site-wide copy. Edit text here; components read from this file.
// Anything marked TODO is for Shreya to write.

const base = import.meta.env.BASE_URL;

export const profile = {
  name: 'Shreya Suratran',
  initials: 'SS',
  eyebrow: 'CS at UT Austin / Product / Engineering / AI',
  homepageLine:
    'I like figuring out what should be built, how it should work, and then actually building it.',
  intro:
    "I'm a computer science student at UT Austin exploring the intersection of engineering, product, and AI. I've worked on everything from multi-agent platforms at Roblox to distributed systems research, early-stage startups, and tools for designers.",
  email: 'shreya.suratran@gmail.com',
  resume: `${base}Shreya_Suratran_Resume.pdf`,
  links: {
    linkedin: 'https://linkedin.com/in/shreya-suratran',
    github: 'https://github.com/shreyasuratran',
    repo: 'https://github.com/shreyasuratran/portfolio',
  },
  // Never add a phone number anywhere on the site.
};

// Floating nav pill: five links plus the Resume button.
export const navLinks = [
  { id: 'work', label: 'Work' },
  { id: 'projects', label: 'Projects' },
  { id: 'research', label: 'Research' },
  { id: 'thinking', label: 'Thinking' },
  { id: 'contact', label: 'Contact' },
];

// Section labels and titles, in page order. `emphasis` is the word set in
// Instrument Serif italic; it must appear in `title`.
export const sections = {
  work: { id: 'work', label: '01 / Work', title: 'Where I have worked', emphasis: 'worked' },
  projects: { id: 'projects', label: '02 / Projects', title: 'Things I have built', emphasis: 'built' },
  research: { id: 'research', label: '03 / Research', title: 'Research', emphasis: 'Research' },
  teaching: { id: 'teaching', label: '04 / Teaching', title: 'Teaching and leadership', emphasis: 'leadership' },
  wins: { id: 'wins', label: null, title: 'Wins', emphasis: null },
  skills: { id: 'skills', label: '05 / Skills', title: 'What I can do', emphasis: 'do' },
  thinking: { id: 'thinking', label: '06 / How I Think', title: 'How I think', emphasis: 'think' },
  outside: { id: 'outside', label: '07 / Outside work', title: 'Outside work', emphasis: 'Outside' },
  contact: { id: 'contact', label: '08 / Contact', title: "Let's build something.", emphasis: 'something.' },
};

export const marquee = ['AI agents', 'Systems', 'Product', 'Design', 'Teaching', 'Zero-to-one'];

// Outside work section.
export const currently = {
  building: 'TODO(Shreya): what you are building right now',
  reading: 'TODO(Shreya): what you are reading',
  learning: 'TODO(Shreya): what you are learning',
};

// Small hover tiles. Interests come from the resume; the one-liners are TODO.
export const interests = [
  { id: 'coffee', title: 'Coffee', line: 'TODO(Shreya): one line' },
  { id: 'cooking', title: 'Cooking', line: 'TODO(Shreya): one line' },
  { id: 'lego', title: 'LEGO', line: 'TODO(Shreya): one line' },
  { id: 'taekwondo', title: 'Tae Kwon Do', line: 'TODO(Shreya): one line' },
  { id: 'office', title: 'The Office', line: 'TODO(Shreya): one line' },
];

// Footer.
export const footer = {
  builtWith: 'Built with React and three.js.',
  coffeeLabel: 'Cups of coffee while building this site:',
};

export const notFound = {
  title: 'Page not found.',
  line: 'Michael is looking into it.',
};
