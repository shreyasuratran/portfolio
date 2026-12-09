import { createContext, useContext, useEffect, useState } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import useReducedMotion from './useReducedMotion.js';

gsap.registerPlugin(ScrollTrigger);

const LenisContext = createContext(null);

// One Lenis instance for the app, driven by the GSAP ticker so ScrollTrigger
// and smooth scrolling stay in step. Off when the visitor prefers reduced motion.
export function LenisProvider({ children }) {
  const reduce = useReducedMotion();
  const [lenis, setLenis] = useState(null);

  useEffect(() => {
    if (reduce) return undefined;
    const l = new Lenis({ lerp: 0.1 });
    const tick = (time) => l.raf(time * 1000);
    l.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    setLenis(l);
    window.__lenis = l;
    return () => {
      gsap.ticker.remove(tick);
      l.destroy();
      delete window.__lenis;
      setLenis(null);
    };
  }, [reduce]);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}

export default function useLenis() {
  return useContext(LenisContext);
}
