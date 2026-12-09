// Experience, in the order the home page tells it. Bullets follow the resume
// wording unless Shreya supplied newer text. Keep Roblox at resume level:
// no internal tool names, metric values, or team details.
//
// `room` is the label used for this entry in the 3D floor plan.

export const experience = [
  {
    id: 'roblox',
    org: 'Roblox',
    room: 'Roblox',
    kind: 'Product',
    location: 'San Mateo, CA',
    roles: [
      {
        title: 'Product Management Intern',
        dates: 'May – Aug 2026',
        bullets: [
          'Led 0→1 strategy and PRD development for an AI platform for 3,000+ employees, taking V0 from concept to staging',
          'Drove execution across engineering, design, and agent teams, aligning integrations, ownership, dependencies, and rollout criteria',
          'Built an AI agent evaluation and telemetry framework, defining success metrics and guardrails to guide rollout and future routing',
        ],
      },
    ],
  },
  {
    id: 'capital-one',
    org: 'Capital One',
    room: 'Capital One',
    kind: 'Engineering',
    location: 'McLean, VA',
    roles: [
      {
        title: 'Software Engineering Intern',
        dates: 'Jun – Aug 2025',
        bullets: [
          'Built an internal workforce insights platform to visualize organizational trends and support workforce planning',
          'Developed an ML pipeline to cluster unstructured incident data, improving issue categorization and reducing manual analysis',
          'Engineered a full-stack platform that matched veterans with relevant benefits and support programs based on their backgrounds',
        ],
      },
    ],
  },
  {
    id: 'touchdrive',
    org: 'TouchDrive',
    room: 'TouchDrive',
    kind: 'Founder',
    location: 'Dallas, TX',
    roles: [
      {
        title: 'Founder and Chief Scientific Officer',
        dates: 'May 2023 – May 2026', // end month approximate ("beginning of summer 2026")
        bullets: [
          'Developed a dual-sensor alcohol detection prototype combining biochemical sensing and hardware for pre-drive impairment screening',
          'Defined product strategy, customer discovery, and go-to-market initiatives while engaging with fleet and insurance stakeholders',
          'Secured $35,000 in pre-seed funding at a $1.75 million valuation, initiating the R&D phase for future growth of hardware',
          'Selected to be a Kendra Scott FoundHER, leveraging mentorship and networking to accelerate business growth',
        ],
      },
    ],
  },
  {
    id: 'texas-convergent',
    org: 'Texas Convergent',
    room: 'Convergent',
    kind: 'Leadership',
    location: 'Austin, TX',
    roles: [
      {
        title: 'Product Lead, Build Teams',
        dates: 'Aug 2026 – Present',
        bullets: [
          'Guided three early-stage healthtech product teams from ideation through execution, helping them refine their ideas, define product direction, prioritize features, and develop working products',
          'My teams won Best Overall, Best Business, and Best Presentation',
        ],
      },
      {
        title: 'Partnerships Chair',
        dates: 'Jun 2025 – May 2026',
        bullets: [
          'Secured ~$2K in sponsorship funding to support 8 product teams, partnering with companies including Roblox and Reddit',
          'Led external partnerships strategy, enabling student teams to access industry mentors, resources, and real-world project opportunities',
        ],
      },
      {
        title: 'Tech Member',
        dates: 'Aug 2023 – May 2025',
        bullets: [
          'Built full-stack and AI-powered product features across four cross-functional teams using React Native, Next.js, Python, AWS',
          'Designed AI search, chatbot, and recommendation capabilities using LLMs and vector databases',
          'Improved user experience and cloud efficiency by redesigning workflows and reducing AWS costs by 65%',
        ],
      },
    ],
  },
  {
    id: 'research',
    org: 'Research',
    room: 'Research',
    kind: 'Research',
    location: 'UT Austin',
    roles: [
      {
        title: 'Research Assistant, Yet Another Stream Processing Engine (YASPE)',
        dates: 'Jan 2026 – Present',
        bullets: [
          'Built a high-performance C++ stream processing engine to reduce JVM overhead in systems like Flink and Spark',
          'Developed a custom window manager with sliding and tumbling time-based windows, enabling incremental aggregation',
          'Implemented per-key windowing and pluggable aggregations to support concurrent queries and real-time stream processing',
          'Designed buffer-aware window execution to minimize memory duplication and improve runtime efficiency',
        ],
      },
      {
        title: 'Research Assistant, Virostko Lab',
        dates: 'Aug – Dec 2024', // per Shreya; resume PDF says "Sep 2024 – Aug 2024"
        bullets: [
          'Queried research databases via APIs and conducted statistical analysis in R to uncover trends and disparities in cancer imaging data',
          'Accessed TCIA metadata to assess population representation and guide equitable practices in cancer imaging research',
          'Presented findings at the College of Natural Sciences Undergraduate Research Forum to highlight inequalities in medical imaging',
        ],
      },
    ],
  },
  {
    id: 'pitch-to-prototype',
    org: 'Pitch to Prototype',
    room: 'Teaching',
    kind: 'Teaching',
    location: 'UT Austin @ Capital Factory',
    roles: [
      {
        title: 'Teaching Assistant',
        dates: 'Jan 2026 – Present',
        bullets: [
          'Mentored students in a fast-paced “vibe coding” course, guiding rapid MVP builds through aggressive prototyping and iteration',
          'Guided students to design low-code, AI-driven workflows, prioritizing usability and rapid iteration over rigid architecture',
          'Assessed student MVPs, delivering structured feedback on feature prioritization, usability, and technical tradeoffs',
        ],
      },
    ],
  },
];

export const education = {
  school: 'The University of Texas at Austin',
  degree: 'B.S. Computer Science, Minor in Entrepreneurship',
  dates: 'May 2027',
};
