import { useEffect } from 'react';
import { projects } from '../data/projects';
import type { PortfolioProject } from '../types/portfolio';
import ProjectVisual, { ArchitectureSteps } from './ProjectVisual';

export default function CaseStudy({ project }: { project: PortfolioProject }) {
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  useEffect(() => {
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (description) description.content = project.description;
  }, [project]);
  return <article id="top" className="section case-page">
    <div className="section-shell">
      <a className="text-action" href="/#projects">All selected work</a>
      <p className="section-kicker">{project.category}</p>
      <h1>{project.title}</h1><p className="case-lede">{project.description}</p>
      <div className="case-actions">
        {project.github && <a className="button button-primary" href={project.github} target="_blank" rel="noreferrer">Source repository</a>}
        {project.demo && <a className="button button-secondary" href={project.demo} target="_blank" rel="noreferrer">Open deployment</a>}
        {project.visualization === 'metro' && <a className="button button-primary" href="/playground">Try the route visualizer</a>}
      </div>
      {project.demoLabel && <p className="case-note">{project.demoLabel}</p>}
      <ProjectVisual project={project} />
      {project.screenshots?.slice(1).some(shot => !shot.width || shot.width >= 500) && <div className="case-screenshots">{project.screenshots.slice(1).filter(shot => !shot.width || shot.width >= 500).map(shot => <figure className={'project-art art-' + project.visualization} key={shot.src}>
        <img src={shot.src} alt={shot.alt} width={shot.width ?? 1440} height={shot.height ?? 900} loading="lazy" decoding="async" /><figcaption>Live application / {shot.caption}</figcaption>
      </figure>)}</div>}
      <div className="case-detail-grid">
        <section><h2>Problem & objectives</h2><p>{project.problem}</p></section>
        <section><h2>Project scope</h2><p>{project.overview}</p><p>{project.scope}</p></section>
        <section><h2>Core functionality</h2><ul>{project.highlights.map(item => <li key={item}>{item}</li>)}</ul></section>
        <section><h2>Technology stack</h2><ul className="tech-inline">{project.technologies.map(item => <li key={item}>{item}</li>)}</ul></section>
      </div>
      <section className="case-architecture"><h2>Architecture & data flow</h2><p>Select a stage to see its responsibility.</p><ArchitectureSteps project={project} /></section>
      <div className="case-detail-grid">
        <section><h2>Technical decisions</h2><ul>{project.engineering.map(item => <li key={item}>{item}</li>)}</ul></section>
        <section><h2>Testing & deployment</h2><p>{project.validation}</p></section>
        <section><h2>Engineering takeaway</h2><p>{project.takeaway}</p></section>
      </div>
      <a className="next-project" href={'/work/' + next.id}><span>Next project</span><strong>{next.title}</strong></a>
    </div>
  </article>;
}
