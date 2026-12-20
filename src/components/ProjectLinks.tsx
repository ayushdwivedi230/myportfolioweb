import { ArrowUpRight, Download, Github } from 'lucide-react';
import type { PortfolioProject } from '../types/portfolio';

export default function ProjectLinks({ project }: { project: PortfolioProject }) {
  return <div className="project-links" aria-label={project.title + ' links'}>
    {project.demo && <a className="button button-primary" href={project.demo} target="_blank" rel="noreferrer">
      Live Demo <ArrowUpRight size={16} aria-hidden="true" /><span className="sr-only"> for {project.title} (opens in a new tab)</span>
    </a>}
    {project.github && <a className="button button-secondary" href={project.github} target="_blank" rel="noreferrer">
      <Github size={16} aria-hidden="true" /> GitHub<span className="sr-only"> for {project.title} (opens in a new tab)</span>
    </a>}
    {project.download && <a className="button button-secondary" href={project.download}>
      <Download size={16} aria-hidden="true" /> Download<span className="sr-only"> {project.title}</span>
    </a>}
  </div>;
}
