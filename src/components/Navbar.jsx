import { useState, useEffect } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import DarkModeToggle from "./DarkModeToggle.jsx";

function Navbar({ darkMode, setDarkMode }) {
  const navItems = [
    { id: "about", label: "about/" },
    { id: "projects", label: "projects/" },
    { id: "resume", label: "resume.pdf" },
    { id: "contact", label: "contact.sh" },
  ];

  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  // === Auto-highlight logic ===
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.4 }
    );

    navItems.forEach((item) => {
      const section = document.getElementById(item.id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-black/70 backdrop-blur border-b border-gray-200 dark:border-gray-800 font-mono">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">
        {/* Brand */}
        <a
          href="#home"
          className="text-base md:text-lg font-bold text-gray-900 dark:text-gray-100"
        >
          Shreya Suratran
        </a>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`text-sm underline decoration-dotted underline-offset-4 transition-colors
                  ${
                    activeSection === item.id
                      ? "text-purple-700 dark:text-green-400 font-semibold"
                      : "text-gray-700 dark:text-gray-300 hover:text-purple-700 dark:hover:text-green-400"
                  }`}
              >
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <DarkModeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
          </li>
        </ul>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="md:hidden p-2 rounded-md border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-200"
          onClick={() => setMobileOpen((o) => !o)}
          aria-label="Toggle navigation"
        >
          {mobileOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-gray-200 dark:border-gray-800">
          <ul className="bg-white dark:bg-black px-4 py-3 space-y-2">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`block py-2 underline decoration-dotted underline-offset-4 transition-colors
                    ${
                      activeSection === item.id
                        ? "text-purple-700 dark:text-green-400 font-semibold"
                        : "text-gray-800 dark:text-gray-200 hover:text-purple-700 dark:hover:text-green-400"
                    }`}
                >
                  $ {item.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <DarkModeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
