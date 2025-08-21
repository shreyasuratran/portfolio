import { FaSun, FaMoon } from "react-icons/fa";

function DarkModeToggle({ darkMode, setDarkMode }) {
  return (
    <button
      type="button"
      onClick={() => setDarkMode(!darkMode)}
      aria-label="Toggle Dark Mode"
      className="p-2 rounded-full border border-gray-300 dark:border-gray-700 
                 hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors"
    >
      {darkMode ? <FaSun /> : <FaMoon />}
    </button>
  );
}

export default DarkModeToggle;
