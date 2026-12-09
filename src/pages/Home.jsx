import SiteHeader from '../components/SiteHeader.jsx';
import SiteFooter from '../components/SiteFooter.jsx';
import SkipLink from '../components/SkipLink.jsx';
import Hero from '../sections/Hero.jsx';
import Work from '../sections/Work.jsx';
import Projects from '../sections/Projects.jsx';
import Contact from '../sections/Contact.jsx';
import CafeTeaser from '../sections/CafeTeaser.jsx';

export default function Home() {
  return (
    <>
      <SkipLink />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Work />
        <Projects />
        <Contact />
        <CafeTeaser />
      </main>
      <SiteFooter className="bg-cream text-espresso/70" />
    </>
  );
}
