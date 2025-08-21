import { useState } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section className="py-16 px-4 max-w-5xl mx-auto font-mono">
      <div className="relative inline-flex items-center gap-2 group mb-8">
        <motion.h2
          initial={{ opacity: 0, y: -12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-lg text-purple-700 dark:text-green-400"
        >
          $ mail shreya
        </motion.h2>
        <span
          className="inline-flex items-center justify-center w-5 h-5 rounded-full border border-current text-xs cursor-help
                     text-purple-700 dark:text-green-400 group-hover:opacity-100 opacity-80"
          aria-label="More info"
          tabIndex={0}
        >
          i
        </span>
        <div
          className="absolute left-0 top-full mt-2 hidden group-hover:block group-focus-within:block
                     w-80 rounded-md border border-gray-200 dark:border-gray-700
                     bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-200
                     text-sm p-3 shadow-xl z-20"
          role="tooltip"
        >
          <p className="font-semibold mb-1">What does “mail” mean?</p>
          <p>
            In some terminals, <code className="font-mono">mail</code> sends an email.
            Here it opens a simple form to message me directly.
          </p>
        </div>
      </div>

      <div className="rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
        {/* terminal title bar dots */}
        <div className="flex items-center gap-2 px-3 py-2 bg-gray-100 dark:bg-gray-800">
          <span className="w-3 h-3 rounded-full bg-red-500" />
          <span className="w-3 h-3 rounded-full bg-yellow-500" />
          <span className="w-3 h-3 rounded-full bg-green-500" />
          <span className="ml-2 text-xs text-gray-600 dark:text-gray-300">contact.sh</span>
        </div>

        <div className="p-4">
          {/* prompt line */}
          <p className="text-purple-700 dark:text-green-400 mb-4">$ ./contact.sh</p>

          {/* form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="block">
              <span className="text-sm text-gray-600 dark:text-gray-400">› name:</span>
              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                required
                className="mt-1 w-full px-3 py-2 rounded-md bg-gray-50 dark:bg-gray-800
                           border border-gray-300 dark:border-gray-700
                           text-gray-900 dark:text-gray-100
                           focus:outline-none focus:ring-2 focus:ring-purple-400 dark:focus:ring-green-500"
              />
            </label>

            <label className="block">
              <span className="text-sm text-gray-600 dark:text-gray-400">› email:</span>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="mt-1 w-full px-3 py-2 rounded-md bg-gray-50 dark:bg-gray-800
                           border border-gray-300 dark:border-gray-700
                           text-gray-900 dark:text-gray-100
                           focus:outline-none focus:ring-2 focus:ring-purple-400 dark:focus:ring-green-500"
              />
            </label>

            <label className="block">
              <span className="text-sm text-gray-600 dark:text-gray-400">› message:</span>
              <textarea
                id="message"
                name="message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
                className="mt-1 w-full px-3 py-2 rounded-md bg-gray-50 dark:bg-gray-800
                           border border-gray-300 dark:border-gray-700
                           text-gray-900 dark:text-gray-100
                           focus:outline-none focus:ring-2 focus:ring-purple-400 dark:focus:ring-green-500"
              />
            </label>

            <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between pt-2">
              <button
                type="submit"
                className="px-5 py-2 rounded-md text-sm font-medium
                           bg-gray-900 text-white hover:bg-gray-700
                           dark:bg-gray-100 dark:text-gray-900 dark:hover:bg-gray-300
                           transition-colors"
              >
                send
              </button>

              {/* quick links styled like terminal links */}
              <div className="flex items-center gap-4 text-xl">
                <a
                  href="https://github.com/shreyasuratran"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-purple-600 dark:hover:text-green-300 transition-colors"
                  aria-label="GitHub"
                >
                  <FaGithub />
                </a>
                <a
                  href="https://linkedin.com/in/shreya-suratran"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-purple-600 dark:hover:text-green-300 transition-colors"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin />
                </a>
                <a
                  href="mailto:shreya.suratran@gmail.com"
                  className="hover:text-purple-600 dark:hover:text-green-300 transition-colors"
                  aria-label="Email"
                >
                  <FaEnvelope />
                </a>
              </div>
            </div>

            {/* terminal exit line */}
            <p className="mt-4 text-xs text-gray-500 dark:text-gray-400">
              $ echo "message queued — thanks!"
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
