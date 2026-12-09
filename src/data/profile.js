// Site-wide copy. Edit text here; components read from this file.

const base = import.meta.env.BASE_URL;

export const profile = {
  name: 'Shreya Suratran',
  homepageLine:
    'I like figuring out what should be built, how it should work, and then actually building it.',
  intro:
    "I'm a computer science student at UT Austin interested in engineering, product, and AI. I've spent the past few years building software, working on AI products, exploring entrepreneurship, conducting research, and helping others bring their ideas to life.",
  email: 'shreya.suratran@gmail.com',
  resume: `${base}Shreya_Suratran_Resume.pdf`,
  links: {
    linkedin: 'https://linkedin.com/in/shreya-suratran',
    github: 'https://github.com/shreyasuratran',
  },
  // Never add a phone number anywhere on the site.
};

// Primary navigation. `id` scrolls within the home page; `to` is a route.
export const navLinks = [
  { id: 'work', label: 'Work' },
  { id: 'projects', label: 'Side projects' },
  { id: 'contact', label: 'Contact' },
  { to: '/cafe', label: 'Café' },
];

export const sections = {
  work: { id: 'work', title: 'Work', lead: 'Product, engineering, a company of my own, research, and teaching.' },
  projects: { id: 'projects', title: 'Side projects' },
  contact: { id: 'contact', title: "Let's build something." },
  cafeTeaser: { title: 'Enough about work.', emphasis: 'Hungry?' },
};

export const recognition = [
  'Capital One Technology Summit Hack-a-Thon, 1st place (Aug 2024)',
  'Business Professionals of America National Competition, 1st place, Podcast Production Team (Apr 2023)',
  'National Merit Finalist (2022)',
  'Kendra Scott FoundHER, through TouchDrive',
];

export const notFound = {
  title: 'Page not found.',
  line: 'Michael is looking into it.',
};
