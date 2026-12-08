import { profile } from '../data/profile.js';
import { scrollToId } from '../app/scrollTo.js';

// Phase 1: static hero. Phase 3 adds the 3D bricks on the right; until then
// (and whenever WebGL is unavailable) the gradient poster stands in.
export default function Hero() {
  return (
    <section id="hero" aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-24">
      <div aria-hidden className="hero-grid absolute inset-0 -z-10" />
      <div
        aria-hidden
        className="blob-a absolute -left-32 -top-32 -z-10 h-[28rem] w-[28rem] rounded-full bg-accent opacity-25 blur-[120px]"
      />
      <div
        aria-hidden
        className="blob-b absolute -bottom-40 right-0 -z-10 h-[26rem] w-[26rem] rounded-full bg-warm opacity-[0.12] blur-[120px]"
      />
      <HeroPoster />

      <div className="container-content">
        <div className="max-w-3xl">
          <p className="label mb-6">{profile.eyebrow}</p>
          <h1 id="hero-title" className="text-hero font-display font-bold">
            {profile.name}
          </h1>
          <p className="mt-8 max-w-2xl font-display text-2xl font-medium leading-snug tracking-tight md:text-3xl">
            {profile.homepageLine}
          </p>
          <p className="mt-6 max-w-xl text-muted">{profile.intro}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => scrollToId('projects')}
              className="min-h-[44px] rounded-full bg-text px-6 py-3 font-medium text-bg transition-opacity duration-hover hover:opacity-90"
            >
              See my work
            </button>
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="glass inline-flex min-h-[44px] items-center rounded-full px-6 py-3 font-medium"
            >
              Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// Static stand-in for the 3D scene: soft brick-colored gradient, center-right.
function HeroPoster() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute right-[-10%] top-1/2 -z-10 hidden h-[70vmin] w-[70vmin] -translate-y-1/2 rounded-full opacity-60 blur-3xl md:block"
      style={{
        background:
          'conic-gradient(from 210deg, var(--brick-violet), var(--brick-cyan), var(--brick-amber), var(--brick-coral), var(--brick-violet))',
        maskImage: 'radial-gradient(circle, black 20%, transparent 70%)',
        WebkitMaskImage: 'radial-gradient(circle, black 20%, transparent 70%)',
      }}
    />
  );
}
