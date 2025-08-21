import { motion } from "framer-motion";
import { FaArrowDown } from "react-icons/fa";

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center px-6 font-mono overflow-hidden"
    >
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(rgba(0,0,0,0.06) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
          maskImage:
            "radial-gradient(ellipse at center, black 50%, transparent 85%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black 50%, transparent 85%)",
        }}
      />

      <motion.div
        aria-hidden
        className="absolute -top-24 -left-24 w-72 h-72 rounded-full blur-3xl opacity-40 
                   bg-gradient-to-tr from-purple-400 via-fuchsia-400 to-amber-300
                   dark:from-emerald-400 dark:via-green-400 dark:to-lime-300"
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full blur-3xl opacity-30 
                   bg-gradient-to-tr from-amber-300 via-pink-300 to-purple-400
                   dark:from-lime-300 dark:via-emerald-300 dark:to-green-400"
        animate={{ y: [0, -16, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
      />

      <motion.h1
        className="text-4xl md:text-6xl font-extrabold mb-4 
                   bg-gradient-to-r from-purple-700 via-fuchsia-600 to-amber-500 
                   dark:from-green-300 dark:via-emerald-300 dark:to-lime-300 
                   bg-clip-text text-transparent tracking-tight text-center"
        initial={{ opacity: 0, y: 20, filter: "blur(2px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        transition={{ duration: 0.7 }}
      >
        Hi, I’m Shreya Suratran
      </motion.h1>

      <motion.p
        className="text-base md:text-lg max-w-2xl text-center 
                   text-gray-700 dark:text-gray-300 leading-relaxed"
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
      >
        A computer science student passionate about AI, design, and building
        impactful technology. I love turning ideas into interactive,
        human-centered solutions.
      </motion.p>

      {/* --- CTA --- */}
      <motion.div
        className="mt-10"
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
      >
        <a
          href="#about"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border
                     border-gray-300 dark:border-gray-700 shadow-sm
                     bg-white/80 dark:bg-gray-900/70 backdrop-blur
                     text-gray-900 dark:text-gray-100
                     hover:shadow-md hover:-translate-y-0.5 transition-all"
        >
          Learn More
          <FaArrowDown className="motion-safe:animate-bounce" />
        </a>
      </motion.div>

      {/* --- Scroll cue at bottom --- */}
      <motion.a
        href="#about"
        className="absolute bottom-6 inline-flex items-center gap-2 text-xs 
                   text-gray-600 dark:text-gray-400 hover:text-purple-700 
                   dark:hover:text-green-300 transition-colors"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.9 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        scroll for more
        <FaArrowDown />
      </motion.a>
    </section>
  );
}
