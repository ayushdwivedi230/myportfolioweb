import { lazy, Suspense, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Training from './components/Training';
import Certificates from './components/Certificates';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Repositories from './components/Repositories';
import { projects } from './data/projects';

const CaseStudy = lazy(() => import('./components/CaseStudy'));

function Home() {
  return <>
    <Hero />
    <Projects />
    <About />
    <Skills />
    <div id="journey"><Education /><Training /><Certificates /><Achievements /></div>
    <Repositories />
    <Contact />
  </>;
}

export default function App() {
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  const project = projects.find(item => pathname === '/work/' + item.id);
  useEffect(() => {
    if (pathname !== '/') document.title = (project?.title ?? 'Page not found') + ' | Ayush Dwivedi';
    if (window.location.hash) document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
  }, [pathname, project]);

  return <MotionConfig reducedMotion="user">
    <a className="skip-link" href="#main-content">Skip to content</a>
    <Navbar isHome={pathname === '/'} />
    <main id="main-content" tabIndex={-1}><Suspense fallback={<p className="section" role="status">Loading…</p>}>
      {project ? <CaseStudy project={project} /> : pathname === '/' ? <Home /> :
        <section className="section"><div className="section-shell"><h1>Page not found</h1><a className="button button-primary" href="/#projects">See selected work</a></div></section>}
    </Suspense></main>
    <Footer />
  </MotionConfig>;
}
