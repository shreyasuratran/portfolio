import { Link } from 'react-router-dom';
import { notFound } from '../data/profile.js';

export default function NotFound() {
  return (
    <main className="flex min-h-[100svh] flex-col items-center justify-center gap-8 px-6 text-center">
      <p className="kicker">404</p>
      <h1 className="text-section">
        {notFound.title} <span className="serif block text-blue">{notFound.line}</span>
      </h1>
      <Link to="/" className="btn btn-solid">
        Back home
      </Link>
    </main>
  );
}
