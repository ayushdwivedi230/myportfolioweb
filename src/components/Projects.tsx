import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Github, X } from 'lucide-react';
import { projects } from '../data/projects';
import type { PortfolioProject } from '../types/portfolio';

const diagramTitles: Record<PortfolioProject['visualization'], string> = {
  booking: 'BOOKING FLOW · SYSTEM OVERVIEW',
  orchestration: 'ORDER PIPELINE · ARCHITECTURE VIEW',
  chat: 'MESSAGE FLOW · SYSTEM OVERVIEW',
  metro: 'ROUTE GRAPH · CONCEPTUAL VIEW'
};

function ArchitectureVisual({ project }: { project: PortfolioProject }) {
  return <div className={`project-visual visual-${project.visualization}`} role="img" aria-label={`Conceptual architecture visualization for ${project.title}`}>
    <div className="visual-topline"><span>{diagramTitles[project.visualization]}</span><span className="visual-status"><i /> SYSTEM MAP</span></div>
    <div className="visual-flow" aria-hidden="true">
      {project.architecture.slice(0, 4).map((step, index) => <React.Fragment key={step}>
        <div className="flow-node"><small>0{index + 1}</small><span>{step}</span></div>
        {index < Math.min(project.architecture.length, 4) - 1 && <span className="flow-arrow">→</span>}
      </React.Fragment>)}
    </div>
    <div className="visual-foot"><span>{project.technologies.slice(0, 3).join('  /  ')}</span><span>CONCEPTUAL ARCHITECTURE VISUAL</span></div>
  </div>;
}

function CaseStudy({ project, onClose }: { project: PortfolioProject; onClose: () => void }) {
  const closeButton = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLElement>(null);
  useEffect(() => {
    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButton.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'Tab' && panel.current) {
        const focusable: HTMLElement[] = Array.from(panel.current.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'));
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [onClose]);

  return <motion.div className="case-study-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <motion.section ref={panel} className="case-study" role="dialog" aria-modal="true" aria-labelledby="case-study-title" initial={{ opacity: 0, y: 18, scale: 0.99 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12 }}>
      <button ref={closeButton} className="case-close" onClick={onClose} aria-label="Close case study"><X size={19} /></button>
      <span className="section-kicker">PROJECT CASE STUDY</span>
      <p className="project-category">{project.category}</p>
      <h2 id="case-study-title">{project.title}</h2>
      <p className="case-overview">{project.overview}</p>
      <ArchitectureVisual project={project} />
      <div className="case-columns">
        <div><h3>System architecture</h3><ul>{project.architecture.map((item) => <li key={item}>{item}</li>)}</ul></div>
        <div><h3>Implementation notes</h3><ul>{project.engineering.map((item) => <li key={item}>{item}</li>)}</ul></div>
      </div>
      <div className="case-actions">
        {project.github && <a className="button button-secondary" href={project.github} target="_blank" rel="noreferrer"><Github size={16} /> Source code <ArrowUpRight size={15} /></a>}
        {project.demo && <a className="button button-primary" href={project.demo} target="_blank" rel="noreferrer">Open deployment <ArrowUpRight size={15} /></a>}
      </div>
    </motion.section>
  </motion.div>;
}

const ProjectCard: React.FC<{ project: PortfolioProject; index: number; onOpen: (project: PortfolioProject) => void }> = ({ project, index, onOpen }) => {
  return <motion.article className={`project-card ${index === 0 ? 'project-featured' : ''}`} initial={false} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ delay: index * 0.08, duration: 0.45 }}>
    <ArchitectureVisual project={project} />
    <div className="project-card-content">
      <div className="project-category">{project.category}</div>
      <h3>{project.title}</h3>
      <p className="project-description">{project.description}</p>
      <ul className="project-highlights">{project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
      <div className="project-tags">{project.technologies.map((tag) => <span key={tag}>{tag}</span>)}</div>
      <div className="project-actions">
        {project.github ? <a href={project.github} target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a> : <span className="source-pending">Repository unverified</span>}
        {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Demo URL <ArrowUpRight size={15} /></a>}
        <button onClick={() => onOpen(project)}>View case study <ArrowUpRight size={15} /></button>
      </div>
      {project.demoLabel && <p className="demo-note">{project.demoLabel}</p>}
    </div>
  </motion.article>;
};

export default function Projects() {
  const [selected, setSelected] = useState<PortfolioProject | null>(null);
  const closeStudy = useCallback(() => setSelected(null), []);
  return <section id="projects" className="section projects-section">
    <div className="section-shell">
      <div className="section-heading">
        <span className="section-kicker">SELECTED WORK · 2023—2026</span>
        <h2>Projects built to <span>solve real problems.</span></h2>
        <p>Full-stack products, workflow systems and algorithmic problem solving.</p>
      </div>
      <div className="projects-grid">{projects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} onOpen={setSelected} />)}</div>
    </div>
    <AnimatePresence>{selected && <CaseStudy project={selected} onClose={closeStudy} />}</AnimatePresence>
  </section>;
}
