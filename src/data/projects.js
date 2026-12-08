// Project cards (home page horizontal scroll), case studies, and the Lab.
// Copy comes from the spec's copy deck. Do not invent facts; use TODO.

const caseStudyTodo = {
  problem: 'TODO(Shreya)',
  audience: 'TODO(Shreya)',
  decisions: 'TODO(Shreya)',
  tradeoffs: 'TODO(Shreya)',
  result: 'TODO(Shreya)',
  change: 'TODO(Shreya)',
};

export const projects = [
  {
    slug: 'branchboard',
    title: 'Branchboard',
    description:
      'Git for designers. A visual design editor with version control, branching, and three-way merging.',
    tags: ['Systems design', 'HCI', 'Conflict resolution', '556 automated tests'],
    status: 'Shipped',
    flagship: true,
    demo: 'BranchboardMerge',
    links: { live: null, repo: null }, // TODO(Shreya): Branchboard links and screenshot
    caseStudy: {
      ...caseStudyTodo,
      // The Branchboard case study also covers why merging visual documents
      // is hard, the architecture, and the trade-offs.
      whyHard: 'TODO(Shreya)',
      architecture: 'TODO(Shreya)',
    },
  },
  {
    slug: 'multi-agent-assistant',
    title: 'Multi-agent assistant experience (Roblox)',
    description:
      'Exploring how specialized AI agents can collaborate through one conversation. Focus on fragmented AI experiences and on measuring whether an agent helped.',
    tags: ['Agent orchestration', 'AI UX', 'Evaluation', 'Product strategy'],
    status: 'Internship project',
    demo: 'AgentRouting',
    links: {},
    caseStudy: caseStudyTodo,
  },
  {
    slug: 'yaspe',
    title: 'YASPE',
    description:
      'A C++ stream processing engine with sliding and tumbling windows, built to cut JVM overhead.',
    tags: ['C++', 'Data infrastructure', 'Stream processing', 'Systems research'],
    status: 'Research',
    demo: 'WindowViz',
    links: {},
    caseStudy: caseStudyTodo,
  },
  {
    slug: 'touchdrive',
    title: 'TouchDrive',
    description:
      'An impairment detection startup, and what it taught me about the distance between a working prototype and a viable product.',
    tags: ['Entrepreneurship', 'Customer discovery', 'Fundraising', 'Validation'],
    status: 'Founder retrospective',
    demo: 'FounderTimeline',
    links: {},
    caseStudy: caseStudyTodo,
  },
  {
    slug: 'allconnect-redesign',
    title: 'Allconnect redesign',
    description:
      'A prototype that helps people who are moving choose an internet plan, with recommendations personalized to their situation.',
    tags: ['Product design', 'Web', 'Personalization'],
    status: 'Prototype',
    links: { live: null, repo: null }, // TODO(Shreya): links and screenshot
    caseStudy: caseStudyTodo,
  },
  {
    slug: 'sift',
    title: 'sift',
    description:
      'An open-source file organization tool with a command-line interface and a local web UI, written in Python.',
    tags: ['Python', 'CLI', 'Open source'],
    status: 'Shipped',
    links: { live: null, repo: null }, // TODO(Shreya): links and screenshot
    caseStudy: caseStudyTodo,
  },
  {
    slug: 'pokemon-app',
    title: 'Pokemon App',
    description: 'Interactive app using the PokeAPI to show stats, types, and abilities.',
    tags: ['React', 'API integration'],
    status: 'Earlier build',
    earlier: true,
    links: {
      live: 'https://shreyasuratran.github.io/cs378-p4/',
      repo: 'https://github.com/shreyasuratran/cs378-p4',
    },
  },
  {
    slug: 'rooted',
    title: 'Rooted',
    description: 'A plant-tracking app for logging plants and monitoring their health.',
    tags: ['React', 'Auth', 'Tracking'],
    status: 'Earlier build',
    earlier: true,
    links: {
      live: 'https://shreyasuratran.github.io/rooted/login',
      repo: 'https://github.com/shreyasuratran/rooted',
    },
  },
];

// Lab page (/#/lab).
export const labIntro =
  'Smaller things I build, test, and sometimes leave unfinished. Each one has a note on what I learned.';

export const lab = [
  { slug: 'branchboard-merge', title: 'Branchboard: merge a design', status: 'Prototype', demo: 'BranchboardMerge', note: 'TODO(Shreya): what I learned' },
  { slug: 'yaspe-windows', title: 'YASPE: watch windows aggregate', status: 'Prototype', demo: 'WindowViz', note: 'TODO(Shreya): what I learned' },
  { slug: 'agent-routing', title: 'Agent routing toy', status: 'Prototype', demo: 'AgentRouting', note: 'TODO(Shreya): what I learned' },
  { slug: 'founder-timeline', title: 'TouchDrive: founder timeline', status: 'Prototype', demo: 'FounderTimeline', note: 'TODO(Shreya): what I learned' },
  { slug: 'allconnect-redesign', title: 'Allconnect redesign', status: 'Prototype', note: 'TODO(Shreya): what I learned' },
  { slug: 'sift', title: 'sift', status: 'Shipped', note: 'TODO(Shreya): what I learned' },
];

// TouchDrive founder timeline demo. Dates only where the resume gives one.
export const founderTimeline = [
  { id: 'idea', label: 'The idea', date: 'May 2023' },
  { id: 'prototype', label: 'Dual-sensor prototype', date: null },
  { id: 'discovery', label: 'Customer discovery with fleet and insurance stakeholders', date: null },
  { id: 'preseed', label: '$35,000 pre-seed at a $1.75M valuation', date: null, funding: 35000 },
  { id: 'foundher', label: 'Kendra Scott FoundHER', date: null },
  { id: 'rnd', label: 'Start of R&D', date: null },
];

export const founderRetro = [
  'TODO(Shreya): what I would do differently, one',
  'TODO(Shreya): what I would do differently, two',
  'TODO(Shreya): what I would do differently, three',
];
