// Work, research, and teaching entries. Bullets use the resume wording.
// Keep Roblox at resume level: no internal tool names, metric values, or team details.

export const work = [
  {
    id: 'roblox',
    company: 'Roblox',
    role: 'Product Management Intern',
    dates: 'May 2026 – Aug 2026',
    location: 'San Mateo, CA',
    capability: 'AI product management, multi-agent systems, product strategy',
    accent: '#8B5CF6',
    bullets: [
      'Led 0→1 strategy and PRD development for an AI platform for 3,000+ employees, taking V0 from concept to staging',
      'Drove execution across engineering, design, and agent teams, aligning integrations, ownership, dependencies, and rollout criteria',
      'Built an AI agent evaluation and telemetry framework, defining success metrics and guardrails to guide rollout and future routing',
    ],
  },
  {
    id: 'capital-one',
    company: 'Capital One',
    role: 'Software Engineering Intern',
    dates: 'Jun 2025 – Aug 2025',
    location: 'McLean, VA',
    capability: 'Full-stack engineering, enterprise software, applied ML',
    accent: '#4CC9F0',
    bullets: [
      'Built an internal workforce insights platform to visualize organizational trends and support workforce planning',
      'Developed an ML pipeline to cluster unstructured incident data, improving issue categorization and reducing manual analysis',
      'Engineered a full-stack platform that matched veterans with relevant benefits and support programs based on their backgrounds',
    ],
  },
  {
    id: 'touchdrive',
    company: 'TouchDrive',
    role: 'Founder and Chief Scientific Officer',
    dates: 'May 2023 – Present', // TODO(Shreya): confirm status (spec frames it as a founder retrospective)
    location: 'Dallas, TX',
    capability: 'Zero to one building, fundraising, customer discovery',
    accent: '#F5B544',
    bullets: [
      'Developed a dual-sensor alcohol detection prototype combining biochemical sensing and hardware for pre-drive impairment screening',
      'Defined product strategy, customer discovery, and go-to-market initiatives while engaging with fleet and insurance stakeholders',
      'Secured $35,000 in pre-seed funding at a $1.75 million valuation, initiating the R&D phase for future growth of hardware',
      'Selected to be a Kendra Scott FoundHER, leveraging mentorship and networking to accelerate business growth',
    ],
  },
  {
    id: 'pitch-to-prototype',
    company: 'Pitch to Prototype',
    role: 'Teaching Assistant',
    dates: 'Jan 2026 – Present',
    location: 'UT Austin @ Capital Factory',
    capability: 'Teaching, rapid prototyping, helping others turn ideas into products',
    accent: '#FF6B6B',
    bullets: [
      'Mentored students in a fast-paced “vibe coding” course, guiding rapid MVP builds through aggressive prototyping and iteration',
      'Guided students to design low-code, AI-driven workflows, prioritizing usability and rapid iteration over rigid architecture',
      'Assessed student MVPs, delivering structured feedback on feature prioritization, usability, and technical tradeoffs',
    ],
  },
];

// Smaller card under the four main entries.
export const convergent = {
  id: 'texas-convergent',
  company: 'Texas Convergent',
  location: 'Austin, TX',
  capability: 'Leadership and partnerships',
  roles: [
    { role: 'Incoming Product Lead (Build Teams)', dates: 'Aug 2026', bullets: [] },
    {
      role: 'Partnerships Chair',
      dates: 'Jun 2025 – May 2026',
      bullets: [
        'Secured ~$2K in sponsorship funding to support 8 product teams, partnering with companies including Roblox and Reddit',
        'Led external partnerships strategy, enabling student teams to access industry mentors, resources, and real-world project opportunities',
      ],
    },
    {
      role: 'Tech Member',
      dates: 'Aug 2023 – May 2025',
      bullets: [
        'Built full-stack and AI-powered product features across four cross-functional teams using React Native, Next.js, Python, AWS',
        'Designed AI search, chatbot, and recommendation capabilities using LLMs and vector databases',
        'Improved user experience and cloud efficiency by redesigning workflows and reducing AWS costs by 65%',
      ],
    },
  ],
};

export const research = [
  {
    id: 'yaspe',
    name: 'Yet Another Stream Processing Engine (YASPE)',
    short: 'YASPE',
    role: 'Research Assistant',
    dates: 'Jan 2026 – Present',
    location: 'Austin, TX',
    demo: 'WindowViz',
    bullets: [
      'Built a high-performance C++ stream processing engine to reduce JVM overhead in systems like Flink and Spark',
      'Developed a custom window manager with sliding and tumbling time-based windows, enabling incremental aggregation',
      'Implemented per-key windowing and pluggable aggregations to support concurrent queries and real-time stream processing',
      'Designed buffer-aware window execution to minimize memory duplication and improve runtime efficiency',
    ],
  },
  {
    id: 'virostko',
    name: 'Virostko Lab',
    short: 'Virostko Lab',
    role: 'Research Assistant',
    dates: null, // TODO(Shreya): resume says "Sep 2024 – Aug 2024"; confirm before showing dates
    location: 'Austin, TX',
    bullets: [
      'Queried research databases via APIs and conducted statistical analysis in R to uncover trends and disparities in cancer imaging data',
      'Accessed TCIA metadata to assess population representation and guide equitable practices in cancer imaging research',
      'Presented findings at the College of Natural Sciences Undergraduate Research Forum to highlight inequalities in medical imaging',
    ],
  },
];

export const teaching = {
  pitchToPrototype: {
    title: 'Pitch to Prototype',
    summary:
      'Teaching assistant for a fast-paced “vibe coding” course at UT Austin @ Capital Factory. I mentor students through rapid MVP builds, low-code and AI-driven workflows, and feedback on prioritization, usability, and trade-offs.',
    lessons: [
      'TODO(Shreya): lesson one',
      'TODO(Shreya): lesson two',
      'TODO(Shreya): lesson three',
    ],
  },
  convergent: {
    title: 'Texas Convergent',
    summary:
      'Partnerships Chair (Jun 2025 – May 2026), securing ~$2K in sponsorships for 8 product teams. Incoming Product Lead for Build Teams (Aug 2026).',
  },
};
