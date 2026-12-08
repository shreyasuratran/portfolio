import { footer } from '../data/profile.js';

// Coffee counter arrives in phase 6.
export default function SiteFooter() {
  return (
    <footer className="border-t border-border py-10">
      <div className="container-content flex flex-col gap-2 text-sm text-muted md:flex-row md:justify-between">
        <p>{footer.builtWith}</p>
        <p>© {new Date().getFullYear()} Shreya Suratran</p>
      </div>
    </footer>
  );
}
