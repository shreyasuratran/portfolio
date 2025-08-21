// Projects.jsx
import { useState, useMemo } from "react";
import { useInView } from "react-intersection-observer";
import pokeball from "../assets/pokeball.png";
import plant from "../assets/plant.png";

const projects = [
  {
    title: "Pokémon App",
    slug: "pokemon-app",
    description:
      "Interactive app using the PokeAPI to display Pokémon stats, types, and abilities. Demonstrates API integration and data rendering in React.",
    link: "https://shreyasuratran.github.io/cs378-p4/",
    repo: "https://github.com/shreyasuratran/cs378-p4",
  },
  {
    title: "Rooted",
    slug: "rooted",
    description:
      "A plant-tracking app: lets users log plants, monitor health, and interpret signals to keep a garden thriving. Built with a clean login and tracking system.",
    link: "https://shreyasuratran.github.io/rooted/login",
    repo: "https://github.com/shreyasuratran/rooted",
  },
];

export default function Projects() {
  // which card is raining + an incrementing id to force replay
  const [burst, setBurst] = useState({ slug: null, id: 0 });

  const triggerRain = (slug) => {
    // always bump id so animation restarts even if slug is same
    setBurst((b) => ({ slug, id: b.id + 1 }));
  };
  const stopRain = () => {
    setTimeout(() => setBurst((b) => ({ ...b, slug: null })), 200);
  };

  return (
    <div
      id="projects"
      className="relative max-w-5xl mx-auto py-16 px-4 font-mono overflow-hidden"
    >
      {/* Header + info icon + tooltip */}
      <div className="relative inline-flex items-center gap-2 group mb-10">
        <h2 className="text-xl text-purple-700 dark:text-green-400">
          $ ls projects/
        </h2>
        {/* info icon */}
        <span
          className="inline-flex items-center justify-center w-5 h-5 rounded-full border border-current text-xs cursor-help
                     text-purple-700 dark:text-green-400 group-hover:opacity-100 opacity-80"
          aria-label="More info about this command"
          tabIndex={0}
        >
          i
        </span>
        {/* tooltip (shows on hover/focus of either header or icon) */}
        <div
          className="absolute left-0 top-full mt-2 hidden group-hover:block group-focus-within:block
                     w-72 rounded-md border border-gray-200 dark:border-gray-700
                     bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-200
                     text-sm p-3 shadow-xl z-20"
          role="tooltip"
        >
          <p className="font-semibold mb-1">What does “ls” mean?</p>
          <p>
            In a terminal, <code className="font-mono">ls</code> lists files/folders.
            Here it just means “these are my projects.”
          </p>
        </div>
      </div>

      {/* Rain overlay lives at section level so drops from the top of this section */}
      <FallingOverlay key={burst.id} slug={burst.slug} />

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 relative z-10">
        {projects.map((project) => (
          <ProjectBlock
            key={project.slug}
            project={project}
            onPointerEnter={() => triggerRain(project.slug)}
            onPointerLeave={stopRain}
            onTouchStart={() => triggerRain(project.slug)}
          />
        ))}
      </div>
    </div>
  );
}

function ProjectBlock({ project, onPointerEnter, onPointerLeave, onTouchStart }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <div
      ref={ref}
      className={`relative p-4 border border-gray-200 dark:border-gray-700 rounded-lg transition-all duration-500 hover:shadow-xl ${
        inView ? "opacity-100" : "opacity-0"
      }`}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      onTouchStart={onTouchStart}
    >
      <p className="text-purple-700 dark:text-green-400 mb-2">
        ➜ {project.slug}/
      </p>

      <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">
        {project.title}
      </h3>
      <p className="mt-2 text-base leading-relaxed text-gray-700 dark:text-gray-300">
        {project.description}
      </p>

      <div className="space-x-4 mt-3">
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="underline font-medium hover:text-purple-500 dark:hover:text-green-300"
        >
          Live Demo
        </a>
        {project.repo && (
          <a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-medium hover:text-purple-500 dark:hover:text-green-300"
          >
            GitHub
          </a>
        )}
      </div>
    </div>
  );
}

/** Renders rain from the top of the section ONLY when a card is active */
function FallingOverlay({ slug }) {
  if (!slug) return null;
  const icon = slug === "pokemon-app" ? pokeball : plant;

  // precompute seeds so rerenders don't reshuffle mid-animation
  const seeds = useMemo(
    () =>
      Array.from({ length: 14 }).map(() => ({
        left: `${Math.random() * 100}%`,
        top: `-${80 + Math.random() * 120}px`,
        delay: `${Math.random() * 0.6}s`,
        dur: `${2.2 + Math.random() * 1.4}s`,
        size: 24 + Math.round(Math.random() * 12),
        spin: Math.random() < 0.5, // half of them spin
      })),
    []
  );

  return (
    <div className="absolute inset-0 pointer-events-none z-0">
      {seeds.map((s, i) => (
        <img
          key={i}
          src={icon}
          alt=""
          className={`absolute opacity-80 animate-fall ${
            s.spin ? "animate-[fall_var(--dur)_linear_forwards,spin_1.2s_linear_infinite]" : ""
          }`}
          style={{
            top: s.top,
            left: s.left,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animationDelay: s.delay,
            ["--dur"]: s.dur,
          }}
        />
      ))}
    </div>
  );
}
