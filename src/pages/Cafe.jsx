import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import SiteHeader from '../components/SiteHeader.jsx';
import SiteFooter from '../components/SiteFooter.jsx';
import SkipLink from '../components/SkipLink.jsx';
import Sheet from '../cafe/Sheet.jsx';
import Directory from '../cafe/Directory.jsx';
import { JarPanel, MapPanel, MenuPanel } from '../cafe/panels.jsx';
import { cities, exportedOn, stats, topRated } from '../cafe/data.js';
import { scrollToId } from '../app/scrollTo.js';
import useReducedMotion from '../hooks/useReducedMotion.js';
import useWebGL from '../hooks/useWebGL.js';
import useRouteTransition from '../hooks/useRouteTransition.js';

const CafeScene = lazy(() => import('../scene/cafe/CafeScene.jsx'));

const menuItems = topRated('Restaurants', 6);

// Objects in the room. Each one is also a plain button below the scene.
const OBJECTS = [
  { id: 'menu', label: 'Menu board', title: 'Menu board', kicker: 'Highest rated', Panel: MenuPanel },
  { id: 'directory', label: 'Table menu' },
  { id: 'jar', label: 'Recommendation jar', title: 'Recommendation jar', kicker: 'Something I would go back to', Panel: JarPanel },
  { id: 'map', label: 'Wall map', title: 'Wall map', kicker: `${stats.cities} cities, ${stats.countries} countries`, Panel: MapPanel },
  { id: 'door', label: 'Front door' },
];

export default function Cafe() {
  const reduce = useReducedMotion();
  const webgl = useWebGL();
  const go = useRouteTransition();
  const stage = useRef(null);
  const [focus, setFocus] = useState(null);
  const [panel, setPanel] = useState(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    document.title = "Shreya's Café · Shreya Suratran";
    return () => {
      document.title = 'Shreya Suratran';
    };
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(stage.current);
    return () => io.disconnect();
  }, []);

  const wait = (ms) => new Promise((r) => setTimeout(r, reduce || !webgl ? 0 : ms));

  const select = async (id) => {
    setFocus(id);
    if (id === 'directory') {
      await wait(700);
      scrollToId('directory', { offset: 0 });
      setFocus(null);
    } else if (id === 'door') {
      await wait(650);
      go('/');
    } else {
      setPanel(id);
    }
  };

  const close = () => {
    setPanel(null);
    setFocus(null);
  };

  const active = OBJECTS.find((o) => o.id === panel);

  return (
    <div className="bg-cream text-espresso">
      <SkipLink />
      <SiteHeader tone="cafe" />
      <main id="main" tabIndex={-1} className="outline-none">
        <section ref={stage} aria-labelledby="cafe-title" className={`relative overflow-hidden bg-[#e9dfcd] ${webgl ? 'h-[100svh] min-h-[620px]' : 'min-h-[22rem]'}`}>
          <div aria-hidden className="absolute inset-0">
            {webgl && (
              <Suspense fallback={null}>
                <CafeScene
                  onSelect={select}
                  focus={focus}
                  panelOpen={!!panel}
                  still={reduce}
                  menuItems={menuItems}
                  cities={cities}
                  active={visible}
                />
              </Suspense>
            )}
          </div>

          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[42%] bg-gradient-to-b from-[#e9dfcd] via-[#e9dfcd]/70 to-transparent" />
          <div className="pointer-events-none relative flex h-full flex-col justify-between pb-6 pt-24">
            <div className="wrap">
              <h1 id="cafe-title" className="serif text-[clamp(3rem,7vw,6rem)] leading-[0.95]">
                Shreya&apos;s Café
              </h1>
              <p className="mt-3 max-w-[24rem] text-[15px] text-espresso/80">
                {stats.places} places I have ranked on Beli, across {stats.cities} cities in {stats.countries} countries.
                {webgl && ' Click around the room.'}
              </p>
            </div>

            <div className="wrap">
              <ul aria-label="Things in the café" className="pointer-events-auto flex flex-wrap gap-2">
                {OBJECTS.map((o) => (
                  <li key={o.id}>
                    <button
                      type="button"
                      onClick={() => select(o.id)}
                      className="btn min-h-[44px] bg-cream px-4 py-2 text-sm shadow-[0_1px_0_rgba(43,33,27,0.08),0_10px_30px_-18px_rgba(43,33,27,0.6)] hover:bg-espresso hover:text-cream"
                    >
                      {o.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <Directory />
      </main>
      <p className="wrap bg-paper pb-2 text-sm text-espresso/60">
        Ratings and rankings are mine, exported from Beli on{' '}
        {new Date(`${exportedOn}T12:00:00`).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}.
      </p>
      <SiteFooter className="bg-paper text-espresso/60" />

      <Sheet open={!!active?.Panel} onClose={close} title={active?.title} kicker={active?.kicker}>
        {active?.Panel && <active.Panel />}
      </Sheet>
    </div>
  );
}
