import { ArrowUpRight } from 'lucide-react';
import { projects } from '../data/projects';
import ProjectLinks from './ProjectLinks';
import ProjectVisual from './ProjectVisual';

export default function Projects() {
  return <section id="projects" className="section projects-section" aria-labelledby="work-title">
    <div className="section-shell">
      <div className="work-heading"><div><span className="section-kicker">Portfolio / Selected work</span><h2 className="editorial-heading" id="work-title">Selected work.</h2></div><p>From the interface down to the data model.</p></div>
      <div className="work-grid">{projects.map((project) => <article className={'work-item work-' + project.visualization} key={project.id}>
        <div className="work-art-link"><ProjectVisual project={project} /></div>
        <div className="work-copy">
          <p className="section-kicker">{project.category}</p>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <ul className="tech-inline" aria-label="Technologies">{project.technologies.slice(0, 4).map(tech => <li key={tech}>{tech}</li>)}</ul>
          <ProjectLinks project={project} />
          <a className="text-action" href={'/work/' + project.id}>View case study <ArrowUpRight size={17} aria-hidden="true" /><span className="sr-only"> for {project.title}</span></a>
        </div>
      </article>)}</div>
    </div>
  </section>;
}
