import { motion } from "framer-motion";

export default function Resume() {
  return (
    <section
      id="resume"
      className="max-w-5xl mx-auto py-16 px-4 font-mono"
    >
      {/* Header + info tooltip */}
      <div className="relative inline-flex items-center gap-2 group mb-10">
        <motion.h2
          initial={{ opacity: 0, y: -12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-xl text-purple-700 dark:text-green-400"
        >
          $ ls documents/
        </motion.h2>

        {/* info icon */}
        <span
          className="inline-flex items-center justify-center w-5 h-5 rounded-full border border-current text-xs cursor-help
                     text-purple-700 dark:text-green-400 group-hover:opacity-100 opacity-80"
          aria-label="More info"
          tabIndex={0}
        >
          i
        </span>

        {/* tooltip */}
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
            Here it just means “these are my documents.”
          </p>
        </div>
      </div>

      {/* File row */}
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="rounded-lg border border-gray-200 dark:border-gray-700 p-6 shadow-sm hover:shadow-md transition-shadow"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="text-purple-700 dark:text-green-400 font-semibold text-lg">
              ➜ resume.pdf
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              PDF · updated recently
            </p>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <a
              href={`${import.meta.env.BASE_URL}Shreya_Suratran_Resume.pdf`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2 rounded-md text-sm font-medium
                         bg-gray-900 text-white hover:bg-gray-700
                         dark:bg-gray-100 dark:text-gray-900 dark:hover:bg-gray-300
                         transition-colors"
            >
              View
            </a>
            <a
              href={`${import.meta.env.BASE_URL}Shreya_Suratran_Resume.pdf`}
              download
              className="px-5 py-2 rounded-md text-sm font-medium
                         bg-gray-200 text-gray-900 hover:bg-gray-300
                         dark:bg-gray-800 dark:text-gray-100 dark:hover:bg-gray-700
                         transition-colors"
            >
              Download
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
