// Capabilities (left column) and the evidence they point to (right column).
// Each capability lists evidence ids; hovering a capability highlights them.
// HashRouter owns the URL hash, so in-page links use `target` (an element id,
// scrolled to in JS) and page links use `route`.

export const evidence = {
  roblox: { label: 'Roblox', target: 'work-roblox' },
  capitalOne: { label: 'Capital One', target: 'work-capital-one' },
  convergent: { label: 'Texas Convergent', target: 'work-texas-convergent' },
  convergentAi: { label: 'Texas Convergent AI search and chatbot work', target: 'work-texas-convergent' },
  convergentAws: { label: 'AWS cost work', target: 'work-texas-convergent' },
  branchboard: { label: 'Branchboard', route: '/work/branchboard' },
  agentDemo: { label: 'Agent routing demo', route: '/lab' },
  yaspe: { label: 'YASPE', target: 'research-yaspe' },
  windowDemo: { label: 'Window demo', route: '/lab' },
  allconnect: { label: 'Allconnect redesign', route: '/work/allconnect-redesign' },
  touchdrive: { label: 'TouchDrive', target: 'work-touchdrive' },
  pitchToPrototype: { label: 'Pitch to Prototype', target: 'work-pitch-to-prototype' },
};

export const capabilities = [
  {
    id: 'ai',
    title: 'AI and agentic systems',
    skills: ['RAG', 'multi-agent experiences', 'LLM integration', 'AI evaluation', 'context management'],
    evidence: ['roblox', 'convergentAi', 'agentDemo'],
  },
  {
    id: 'swe',
    title: 'Software engineering',
    skills: ['Python', 'Java', 'C++', 'TypeScript', 'React', 'Next.js', 'FastAPI', 'SQL'],
    evidence: ['capitalOne', 'convergent', 'branchboard'],
  },
  {
    id: 'systems',
    title: 'Systems and infrastructure',
    skills: ['APIs', 'distributed systems', 'concurrency', 'stream processing', 'cloud computing'],
    evidence: ['yaspe', 'convergentAws', 'windowDemo'],
  },
  {
    id: 'product',
    title: 'Product development',
    skills: ['Product discovery', 'PRDs', 'prioritization', 'metrics', 'experimentation', 'user workflows'],
    evidence: ['roblox', 'allconnect', 'convergent'],
  },
  {
    id: 'design',
    title: 'Design and HCI',
    skills: ['Interaction design', 'prototyping', 'usability', 'accessibility', 'human-AI interaction'],
    evidence: ['branchboard', 'allconnect'],
  },
  {
    id: 'entrepreneurship',
    title: 'Entrepreneurship',
    skills: ['Customer discovery', 'fundraising', 'market validation', 'zero-to-one development'],
    evidence: ['touchdrive'],
  },
  {
    id: 'leadership',
    title: 'Leadership and communication',
    skills: ['Teaching', 'technical communication', 'stakeholder alignment', 'partnerships'],
    evidence: ['pitchToPrototype', 'convergent'],
  },
];
