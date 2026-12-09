import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { profile } from '../data/profile.js';
import { scrollToId } from '../app/scrollTo.js';
import useReducedMotion from '../hooks/useReducedMotion.js';
import useWebGL from '../hooks/useWebGL.js';
import ModelPoster from '../components/ModelPoster.jsx';

gsap.registerPlugin(ScrollTrigger);

// three.js and the model load after first paint, in their own chunk.
const HeroScene = lazy(() => import('../scene/HeroScene.jsx'));

// Hero and the first scroll transition. The stage is sticky for the height of
// the section; scroll progress (0..1) drives the camera, roof and copy.
export default function Hero() {
  const reduce = useReducedMotion();
  const webgl = useWebGL();
  const section = useRef(null);
  const copy = useRef(null);
  const caption = useRef(null);
  const cue = useRef(null);
  const progress = useRef(0);
  const [visible, setVisible] = useState(true);
  const [ready, setReady] = useState(false);

  // Mount the scene after first paint so text renders first.
  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  // Stop rendering when the hero is off screen.
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: '100px' });
    io.observe(section.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduce) return undefined;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: section.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
          onUpdate: (st) => {
            progress.current = st.progress;
          },
        },
      });
      tl.to(cue.current, { autoAlpha: 0, duration: 0.05 }, 0)
        .to(copy.current, { yPercent: -18, autoAlpha: 0, duration: 0.3, ease: 'power1.in' }, 0.02)
        .fromTo(caption.current, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.15 }, 0.78)
        .to({}, { duration: 0.07 });
    }, section);
    return () => ctx.revert();
  }, [reduce]);

  const animated = !reduce && webgl;

  return (
    <section
      id="hero"
      ref={section}
      aria-labelledby="hero-title"
      className="relative"
      style={{ height: animated ? '300svh' : 'auto' }}
    >
      <div className={`${animated ? 'sticky top-0 h-[100svh]' : 'relative min-h-[100svh]'} overflow-hidden`}>
        <div aria-hidden className="absolute inset-0">
          {webgl ? (
            ready && (
              <Suspense fallback={<ModelPoster />}>
                <HeroScene progress={progress} active={visible} still={reduce} />
              </Suspense>
            )
          ) : (
            <ModelPoster />
          )}
        </div>

        <div ref={copy} className="pointer-events-none relative flex h-full items-end pb-[12svh] md:items-center md:pb-0">
          <div className="wrap">
            <div className="pointer-events-auto max-w-[40rem]">
              <p className="kicker mb-6">{profile.eyebrow}</p>
              <h1 id="hero-title" className="text-hero font-display">
                Shreya
                <br />
                Suratran
              </h1>
              <p className="mt-8 max-w-[34rem] font-display text-[clamp(1.35rem,2.2vw,1.85rem)] font-medium leading-[1.2] tracking-[-0.02em]">
                {profile.homepageLine}
              </p>
              <p className="mt-5 max-w-[32rem] text-graphite">{profile.intro}</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <button type="button" className="btn btn-solid" onClick={() => scrollToId('work')}>
                  See my work
                </button>
                <a className="btn btn-line" href={profile.resume} target="_blank" rel="noopener noreferrer">
                  Resume
                </a>
              </div>
            </div>
          </div>
        </div>

        {animated && (
          <>
            <p
              ref={cue}
              aria-hidden
              className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 text-xs font-medium uppercase tracking-[0.16em] text-muted"
            >
              Scroll to look inside
            </p>
            <p
              ref={caption}
              aria-hidden
              className="pointer-events-none invisible absolute left-1/2 top-20 -translate-x-1/2 whitespace-nowrap text-sm text-graphite"
            >
              <span className="serif text-base text-charcoal">Floor plan</span>, not to scale. Pick a room.
            </p>
          </>
        )}
      </div>
    </section>
  );
}
