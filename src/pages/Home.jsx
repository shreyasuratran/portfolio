import SiteHeader from '../components/SiteHeader.jsx';
import SiteFooter from '../components/SiteFooter.jsx';
import Hero from '../sections/Hero.jsx';
import Highlights from '../sections/Highlights.jsx';
import Work from '../sections/Work.jsx';
import Projects from '../sections/Projects.jsx';
import Research from '../sections/Research.jsx';
import Teaching from '../sections/Teaching.jsx';
import Wins from '../sections/Wins.jsx';
import Skills from '../sections/Skills.jsx';
import Thinking from '../sections/Thinking.jsx';
import Outside from '../sections/Outside.jsx';
import Contact from '../sections/Contact.jsx';

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus(); }}>
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Highlights />
        <Work />
        <Projects />
        <Research />
        <Teaching />
        <Wins />
        <Skills />
        <Thinking />
        <Outside />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
