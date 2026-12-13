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
import { projects } from './data/projects';

const CaseStudy = lazy(() => import('./components/CaseStudy'));
const Playground = lazy(() => import('./components/Playground'));

function Home() {
  return <>
    <Hero />
    <Projects />
    <section id="playground" className="section lab-preview"><div className="section-shell lab-layout">
      <div><span className="section-kicker">Engineering playground</span><h2>Find the<br />shortest path.</h2></div>
      <div><p>Pick two stations on a sample network and watch Dijkstra’s algorithm find the cheapest route, one step at a time.</p><a className="button button-primary" href="/playground">Open the playground</a></div>
    </div></section>
    <About />
    <Skills />
    <div id="journey"><Education /><Training /><Certificates /><Achievements /></div>
    <section className="section" aria-labelledby="repository-title"><div className="section-shell">
      <span className="section-kicker">Engineering activity</span><h2 className="editorial-heading" id="repository-title">In the repositories.</h2>
      <ul className="repo-list">{projects.filter(project => project.github).map(project => <li key={project.id}><a href={project.github} target="_blank" rel="noreferrer"><strong>{project.title}</strong><span>{project.technologies.slice(0, 3).join(' / ')}</span><span aria-hidden="true">↗</span></a></li>)}</ul>
    </div></section>
    <Contact />
  </>;
}

export default function App() {
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  const project = projects.find(item => pathname === '/work/' + item.id);
  const playground = pathname === '/playground';
  useEffect(() => {
    if (pathname !== '/') document.title = (project?.title ?? (playground ? 'Engineering Playground' : 'Page not found')) + ' | Ayush Dwivedi';
    if (window.location.hash) document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
  }, [pathname, project, playground]);

  return <MotionConfig reducedMotion="user">
    <a className="skip-link" href="#main-content">Skip to content</a>
    <Navbar isHome={pathname === '/'} />
    <main id="main-content" tabIndex={-1}><Suspense fallback={<p className="section" role="status">Loading…</p>}>
      {project ? <CaseStudy project={project} /> : playground ? <Playground /> : pathname === '/' ? <Home /> :
        <section className="section"><div className="section-shell"><h1>Page not found</h1><a className="button button-primary" href="/#projects">See selected work</a></div></section>}
    </Suspense></main>
    <Footer />
  </MotionConfig>;
}
