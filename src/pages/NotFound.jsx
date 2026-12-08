import { Link } from 'react-router-dom';
import { notFound } from '../data/profile.js';

// Falling bricks arrive in phase 6/7.
export default function NotFound() {
  return (
    <main className="flex min-h-[100svh] flex-col items-center justify-center gap-6 px-6 text-center">
      <p className="label">404</p>
      <h1 className="text-section">
        {notFound.title} <span className="emphasis">{notFound.line}</span>
      </h1>
      <Link to="/" className="glass rounded-full px-6 py-3 font-medium">
        Back home
      </Link>
    </main>
  );
}
