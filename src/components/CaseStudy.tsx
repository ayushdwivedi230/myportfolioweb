import { useEffect } from 'react';
import { projects } from '../data/projects';
import type { PortfolioProject } from '../types/portfolio';
import ProjectLinks from './ProjectLinks';
import ProjectVisual, { ArchitectureSteps, ScreenshotFrame } from './ProjectVisual';

export default function CaseStudy({ project }: { project: PortfolioProject }) {
  const gallery = project.screenshots.slice(1).filter(shot => (shot.width ?? 1440) >= 500);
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
      <ProjectLinks project={project} />
      <ProjectVisual project={project} fullWidth />
      {gallery.length > 0 && <div className="case-screenshots">
        {gallery.map(shot => <div key={shot.src}><ScreenshotFrame shot={shot} title={project.title.split(' — ')[0]}
          theme={project.visualization} sizes="(max-width: 860px) 92vw, 570px" /></div>)}
      </div>}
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
