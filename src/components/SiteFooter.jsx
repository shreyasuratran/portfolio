export default function SiteFooter({ className = '' }) {
  return (
    <footer className={`py-10 text-sm ${className}`}>
      <div className="wrap flex flex-col gap-2 md:flex-row md:justify-between">
        <p>Built with React and three.js.</p>
        <p>© {new Date().getFullYear()} Shreya Suratran</p>
      </div>
    </footer>
  );
}
