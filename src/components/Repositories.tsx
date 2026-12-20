import { ArrowUpRight, GitBranch } from 'lucide-react';
import { projects } from '../data/projects';
import type { ProjectScreenshot } from '../types/portfolio';
import { ScreenshotFrame } from './ProjectVisual';

interface RepositoryEntry {
  title: string;
  github?: string;
  technologies: string[];
  description: string;
  architecture?: string[];
  screenshot?: ProjectScreenshot;
  platform?: string;
}

const completeEntries: RepositoryEntry[] = [
  {
    title: 'GigaAgent',
    github: 'https://github.com/ayushdwivedi230/gigaagent',
    technologies: ['Electron', 'React', 'TypeScript'],
    platform: 'Windows desktop',
    description: 'A desktop copilot for mock interviews, study sessions, and meetings where assistance is permitted. It brings speech transcription, draft answers, and a local session library into one workspace.',
    architecture: ['React renderer', 'Typed preload IPC', 'Electron main process', 'Session services and local storage'],
    screenshot: {
      src: '/assets/projects/gigaagent-workspace.webp',
      smallSrc: '/assets/projects/gigaagent-workspace-720.webp',
      width: 1240,
      height: 780,
      alt: 'GigaAgent expanded transcription and answer workspace using sample data',
      caption: 'Expanded desktop workspace · repository capture with sample data',
    },
  },
  {
    title: 'LocalFood AI',
    github: 'https://github.com/ayushdwivedi230/local-food-recommender',
    technologies: ['React', 'Express', 'Python'],
    platform: 'Web application',
    description: 'A restaurant recommender that remembers session preferences, filters a local dataset for dietary requirements and dislikes, and explains why the remaining options rank where they do.',
    architecture: ['React frontend', 'Express API', 'Python agent', 'Restaurant tools and local JSON dataset'],
    screenshot: {
      src: '/assets/projects/localfood-workspace.webp',
      smallSrc: '/assets/projects/localfood-workspace-720.webp',
      width: 1440,
      height: 1080,
      alt: 'LocalFood AI showing a vegetarian Punjabi food request and ranked restaurant recommendations',
      caption: 'Recommendation workspace · local run with repository data',
    },
  },
];

const repositories: RepositoryEntry[] = [...projects, ...completeEntries];

export default function Repositories() {
  return <section className="section" aria-labelledby="repository-title">
    <div className="section-shell">
      <span className="section-kicker">Engineering activity</span>
      <h2 className="editorial-heading" id="repository-title">In the repositories.</h2>
      <ul className="repo-list">{repositories.map(repository => <li key={repository.title}>
        <a className="repo-link" href={repository.github} aria-label={repository.title + " on GitHub (opens in a new tab)"} target="_blank" rel="noreferrer">
          <GitBranch size={18} aria-hidden="true" />
          <strong>{repository.title}</strong>
          <span className="repo-tech">{repository.technologies.slice(0, 3).join(' / ')}</span>
          <ArrowUpRight size={17} aria-hidden="true" />
        </a>
        {repository.architecture && repository.platform && <details className="repo-details">
          <summary>{repository.platform} details<span className="sr-only"> for {repository.title}</span></summary>
          <p>{repository.description}</p>
          <ol aria-label={repository.title + ' architecture'}>{repository.architecture.map(layer => <li key={layer}>{layer}</li>)}</ol>
          {repository.screenshot && <ScreenshotFrame shot={repository.screenshot} title={repository.title} theme="repository" sizes="(max-width: 780px) 88vw, 720px" />}
        </details>}
      </li>)}</ul>
    </div>
  </section>;
}
