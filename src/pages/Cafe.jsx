import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import SiteHeader from '../components/SiteHeader.jsx';
import SiteFooter from '../components/SiteFooter.jsx';
import SkipLink from '../components/SkipLink.jsx';
import Sheet from '../cafe/Sheet.jsx';
import Directory from '../cafe/Directory.jsx';
import { JarPanel, MapPanel, MenuPanel, PassportPanel } from '../cafe/panels.jsx';
import { Lockup } from '../cafe/Wordmark.jsx';
import { austinCafes, cities, stats, topRated } from '../cafe/data.js';
import { scrollToId } from '../app/scrollTo.js';
import useReducedMotion from '../hooks/useReducedMotion.js';
import useWebGL from '../hooks/useWebGL.js';
import useRouteTransition from '../hooks/useRouteTransition.js';

const CafeScene = lazy(() => import('../scene/cafe/CafeScene.jsx'));

const menuItems = topRated('Restaurants', 6);

// Objects in the room. Each one is also a plain button over the scene.
const OBJECTS = [
  { id: 'menu', label: 'Menu board', title: 'The menu', subtitle: 'The highest rated, by category', Panel: MenuPanel },
  { id: 'directory', label: 'Table menu' },
  { id: 'passport', label: 'Passport', title: 'Austin café passport', subtitle: `${austinCafes.length} coffee shops, best first`, Panel: PassportPanel },
  { id: 'jar', label: 'Recommendation jar', title: 'From the jar', subtitle: 'Somewhere I would go back to', Panel: JarPanel },
  { id: 'map', label: 'Wall map', title: 'Where I’ve eaten', subtitle: `${stats.cities} cities in ${stats.countries} countries`, Panel: MapPanel },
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
    <div className="cafe-root bg-c-paper text-c-ink">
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

          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[52%] bg-gradient-to-b from-[#e9dfcd] from-30% via-[#e9dfcd]/80 to-transparent" />
          <div className="pointer-events-none relative flex h-full flex-col justify-between pb-6 pt-24">
            <div className="wrap">
              <h1 id="cafe-title">
                <Lockup />
              </h1>
              <p className="serif mt-5 max-w-[22rem] text-[1.35rem] leading-snug text-c-ink">
                Good food, new places, and an ongoing list of favorites.
              </p>
              <p className="mt-2 text-[0.9375rem] text-c-sub">
                {stats.places} places across {stats.cities} cities.
              </p>
            </div>

            <div className="wrap">
              <nav
                aria-labelledby="cafe-objects"
                className="pointer-events-auto relative inline-block max-w-full bg-c-sheet px-6 pb-3 pt-4 shadow-[0_18px_40px_-30px_rgba(43,33,27,0.7)]"
              >
                <span aria-hidden className="pointer-events-none absolute inset-[5px] border border-c-rule" />
                <h2 id="cafe-objects" className="serif text-[1.05rem] font-normal tracking-normal text-c-brown">
                  {webgl ? 'Look around, or pick something' : 'In the café'}
                </h2>
                <ul className="flex flex-wrap items-center gap-x-5 text-c-ink sm:gap-x-1">
                  {OBJECTS.map((o, i) => (
                    <li key={o.id} className="flex items-center">
                      {i > 0 && (
                        <span aria-hidden className="hidden px-1 text-c-sub sm:inline">
                          ·
                        </span>
                      )}
                      <button type="button" onClick={() => select(o.id)} className="link min-h-[44px] font-serif text-[1.2rem]">
                        {o.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
        </section>

        <Directory />
      </main>
      <SiteFooter className="bg-c-paper text-c-sub" />

      <Sheet open={!!active?.Panel} onClose={close} title={active?.title} subtitle={active?.subtitle}>
        {active?.Panel && <active.Panel />}
      </Sheet>
    </div>
  );
}
