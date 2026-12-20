import { ArrowDown, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import type { PortfolioProject, ProjectScreenshot } from '../types/portfolio';

export function Screenshot({ shot, className, sizes }: { shot: ProjectScreenshot; className?: string; sizes: string }) {
  return <img className={className} src={shot.src} alt={shot.alt}
    width={shot.width ?? 1440} height={shot.height ?? 900}
    srcSet={shot.smallSrc ? shot.smallSrc + ' 720w, ' + shot.src + ' ' + (shot.width ?? 1440) + 'w' : undefined}
    sizes={sizes} loading="lazy" decoding="async" />;
}

export function ScreenshotFrame({ shot, title, theme, mobile, sizes }: {
  shot: ProjectScreenshot;
  title: string;
  theme: string;
  mobile?: ProjectScreenshot;
  sizes: string;
}) {
  return <figure className={'project-art project-browser art-' + theme}>
    <div className="browser-top" aria-hidden="true"><span className="browser-dots"><i /><i /><i /></span><span>{title}</span></div>
    <div className={mobile ? 'device-preview' : 'browser-screen'}>
      <Screenshot shot={shot} sizes={sizes} />
      {mobile && <div className="device-phone"><Screenshot shot={mobile} sizes="(max-width: 620px) 23vw, 180px" /></div>}
    </div>
    <figcaption>{shot.caption}{mobile && ' / ' + mobile.caption}</figcaption>
  </figure>;
}

export default function ProjectVisual({ project, fullWidth = false }: { project: PortfolioProject; fullWidth?: boolean }) {
  const [cover, ...gallery] = project.screenshots;
  const mobile = gallery.find(shot => (shot.width ?? 1440) < 500);
  return <ScreenshotFrame shot={cover} title={project.title.split(' — ')[0]} theme={project.visualization} mobile={mobile}
    sizes={fullWidth ? '(max-width: 1280px) 92vw, 1180px' : '(max-width: 620px) 92vw, (max-width: 1280px) 53vw, 680px'} />;
}

export function ArchitectureSteps({ project }: { project: PortfolioProject }) {
  const [index, setIndex] = useState(0);
  return <div className="architecture-steps">
    <ol aria-label="Architecture stages">
      {project.architecture.map((step, i) => <li key={step}>
        <button type="button" aria-pressed={i === index} aria-controls="architecture-detail" onClick={() => setIndex(i)}>
          <span className="section-kicker" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
          <span>{step}</span>
        </button>
        {i < project.architecture.length - 1 && <span className="architecture-arrow" aria-hidden="true"><ArrowRight size={16} /><ArrowDown size={16} /></span>}
      </li>)}
    </ol>
    <div id="architecture-detail" className="architecture-detail" aria-live="polite">
      <strong>{project.architecture[index]}</strong>
      <p>{project.flow[index]}</p>
    </div>
  </div>;
}
