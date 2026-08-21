import { useInView } from "react-intersection-observer";
import { useState, useEffect } from "react";

const timeline = [
  {
    company: "Roblox",
    role: "Product Management Intern",
    duration: "May 2026 – Aug 2026 · San Mateo, CA",
    details: [
      "Led 0→1 strategy and PRD development for an AI platform serving 3,000+ employees, taking V0 from concept to staging.",
      "Drove execution across engineering, design, and agent teams, aligning integrations, ownership, dependencies, and rollout criteria.",
      "Built an AI agent evaluation and telemetry framework, defining success metrics and guardrails to guide rollout and future routing."
    ],
  },
  {
    company: "Capital One",
    role: "Software Engineering Intern",
    duration: "Jun 2025 – Aug 2025",
    details: [
      "Developed workforce insights platform with FastAPI, Python, PostgreSQL, and React.",
      "Built ML pipeline with HuggingFace, UMAP, and HDBSCAN.",
      "Created full-stack app for veterans’ personalized resources."
    ],
  },
  {
    company: "Texas Convergent",
    role: "Member",
    duration: "Jan 2024 – Present · Austin, TX",
    details: ["Collaborated on technical projects and partnerships."],
    subroles: [
      {
        role: "Incoming Product Lead – Build Teams",
        duration: "Aug 2026",
        details: [
          "Leading product direction for student build teams shipping semester-long projects."
        ],
      },
      {
        role: "Partnerships Chair",
        duration: "Jun 2025 – May 2026",
        details: [
          "Secured sponsorship funding to support 8 product teams, partnering with companies including Roblox and Reddit.",
          "Led external partnerships strategy, enabling student teams to access industry mentors, resources, and real-world project opportunities."
        ]
      },
      {
        role: "AI Tech Member – Alcan Dental",
        duration: "Jan 2025 – May 2025",
        details: [
          "Built vectorization pipeline for chatbot accuracy.",
          "Integrated OpenAI API with Next.js + TypeScript."
        ],
      },
      {
        role: "Frontend Tech Member – BlueVerse",
        duration: "Aug 2024 – Dec 2024",
        details: [
          "Built React Native restaurant detail pages.",
          "Implemented AI recommendations with Python + Pandas."
        ],
      },
      {
        role: "Backend Tech Member – Queen of To Do",
        duration: "Jan 2024 – May 2024",
        details: [
          "Redesigned intake system for faster onboarding.",
          "Architected DynamoDB schemas and optimized AWS infra (-65% cost)."
        ],
      },
    ],
  },
  {
    company: "TouchDrive",
    role: "Founder & CSO",
    duration: "May 2023 – Present",
    details: [
      "Raised $35,000 pre-seed funding ($1.75M valuation).",
      "Developed dual-sensor alcohol detection technology.",
      "Led product strategy and stakeholder engagement."
    ],
  },
  {
    company: "YASPE",
    role: "Research Assistant",
    duration: "Jan 2026 – Present · Austin, TX",
    details: [
      "Built a high-performance C++ stream processing engine (Yet Another Stream Processing Engine) to reduce JVM overhead in systems like Flink and Spark.",
      "Developed a custom window manager with sliding and tumbling time-based windows, enabling incremental aggregation.",
      "Implemented per-key windowing and pluggable aggregations to support concurrent queries and real-time stream processing.",
      "Designed buffer-aware window execution to minimize memory duplication and improve runtime efficiency."
    ],
  },
  {
    company: "Pitch to Prototype",
    role: "Teaching Assistant",
    duration: "Jan 2026 – Present · UT Austin @ Capital Factory",
    details: [
      "Mentored students in a fast-paced “vibe coding” course, guiding rapid MVP builds through aggressive prototyping and iteration.",
      "Guided students to design low-code, AI-driven workflows, prioritizing usability and rapid iteration over rigid architecture.",
      "Assessed student MVPs, delivering structured feedback on feature prioritization, usability, and technical tradeoffs."
    ],
  },
  {
    company: "INSPIRE Lab",
    role: "AI Research Assistant",
    duration: "Sep 2024 – Present",
    details: [
      "Refined YOLO models for parking detection.",
      "Optimized ML for real-time congestion reduction."
    ],
  },
  {
    company: "Virostko Lab",
    role: "AI Research Assistant",
    duration: "Sep 2024 – Present",
    details: [
      "Queried TCIA databases & analyzed cancer imaging in R.",
      "Presented findings on disparities in medical imaging."
    ],
  },
];

export default function ResumeVisualizer() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="max-w-6xl mx-auto py-16 px-4 font-mono flex">
      {/* === Sticky Sidebar Nav === */}
      <aside className="hidden md:flex flex-col mr-12 sticky top-24 h-fit space-y-4 text-sm">
        {timeline.map((item, i) => (
          <a
            key={i}
            href={`#exp-${i}`}
            className={`transition-colors ${
              activeIndex === i
                ? "text-purple-700 dark:text-green-400 font-semibold"
                : "text-gray-500 dark:text-gray-400 hover:text-purple-500 dark:hover:text-green-300"
            }`}
          >
            {item.company}
          </a>
        ))}
      </aside>

      {/* === Timeline Content === */}
      <div className="flex-1 space-y-12">
        {/* Header with tooltip for `cat` */}
        <div className="relative inline-flex items-center gap-2 group mb-8">
          <h2 className="text-lg text-purple-700 dark:text-green-400">
            $ cat resume.txt
          </h2>
          <span
            className="inline-flex items-center justify-center w-5 h-5 rounded-full border border-current text-xs cursor-help
                       text-purple-700 dark:text-green-400 group-hover:opacity-100 opacity-80"
            aria-label="More info about this command"
            tabIndex={0}
          >
            i
          </span>
          <div
            className="absolute left-0 top-full mt-2 hidden group-hover:block group-focus-within:block
                       w-72 rounded-md border border-gray-200 dark:border-gray-700
                       bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-200
                       text-sm p-3 shadow-xl z-20"
            role="tooltip"
          >
            <p className="font-semibold mb-1">What does “cat” mean?</p>
            <p>
              In a terminal, <code className="font-mono">cat</code> prints a file’s
              contents. Here it means “show my resume content below.”
            </p>
          </div>
        </div>

        {timeline.map((item, i) => (
          <ResumeBlock
            key={i}
            item={item}
            id={`exp-${i}`}
            index={i}
            setActiveIndex={setActiveIndex}
          />
        ))}

        {/* Footer with tooltip for `echo` */}
        <div className="relative inline-flex items-center gap-2 group mt-8">
          <p className="text-purple-700 dark:text-green-400">
            $ echo "End of file"
          </p>
          <span
            className="inline-flex items-center justify-center w-5 h-5 rounded-full border border-current text-xs cursor-help
                       text-purple-700 dark:text-green-400 group-hover:opacity-100 opacity-80"
            aria-label="More info about this command"
            tabIndex={0}
          >
            i
          </span>
          <div
            className="absolute left-0 top-full mt-2 hidden group-hover:block group-focus-within:block
                       w-72 rounded-md border border-gray-200 dark:border-gray-700
                       bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-200
                       text-sm p-3 shadow-xl z-20"
            role="tooltip"
          >
            <p className="font-semibold mb-1">What does “echo” mean?</p>
            <p>
              <code className="font-mono">echo</code> outputs text you give it. Here it’s
              just a playful way to say the section has ended.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ResumeBlock({ item, id, index, setActiveIndex }) {
  const { ref, inView } = useInView({
    triggerOnce: false,
    threshold: 0.3,
  });

  useEffect(() => {
    if (inView) setActiveIndex(index);
  }, [inView, index, setActiveIndex]);

  return (
    <div
      id={id}
      ref={ref}
      className={`transition-all duration-700 transform ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      <h3 className="text-xl font-bold text-purple-700 dark:text-green-400">
        {item.role}{" "}
        <span className="text-gray-600 dark:text-gray-400">@ {item.company}</span>
      </h3>
      <p className="text-sm text-gray-500 dark:text-gray-400">{item.duration}</p>

      <ul className="list-disc ml-6 text-base leading-relaxed text-gray-800 dark:text-gray-200 mt-2">
        {item.details?.map((d, j) => (
          <li key={j}>{d}</li>
        ))}
      </ul>

      {item.subroles && (
        <div className="ml-6 mt-4 space-y-6 border-l-2 border-purple-300 dark:border-green-700 pl-4">
          {item.subroles.map((sub, k) => (
            <div key={k}>
              <p className="font-semibold text-purple-700 dark:text-green-400">
                {sub.role}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
                {sub.duration}
              </p>
              <ul className="list-disc ml-6 text-base leading-relaxed text-gray-800 dark:text-gray-200">
                {sub.details?.map((d, j) => (
                  <li key={j}>{d}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
