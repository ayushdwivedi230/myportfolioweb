import { useState } from 'react';
import OrderFlowArtwork from './OrderFlowArtwork';
import type { PortfolioProject } from '../types/portfolio';

const illustrations = {
  booking: <><rect x="65" y="40" width="430" height="230" rx="15" /><path d="M65 78h430M115 126q165-38 330 0" /><circle cx="87" cy="60" r="4" /><circle cx="104" cy="60" r="4" /><circle cx="121" cy="60" r="4" />
    {Array.from({ length: 24 }, (_, i) => <rect key={i} className={i === 11 || i === 12 ? 'visual-fill' : ''} x={143 + i % 8 * 36} y={147 + Math.floor(i / 8) * 32} width="24" height="19" rx="4" />)}</>,
  chat: <><rect x="91" y="48" width="320" height="214" rx="15" /><path d="M91 84h320M173 84v178" /><rect x="197" y="112" width="125" height="24" rx="8" /><rect className="visual-fill" x="250" y="151" width="125" height="24" rx="8" /><rect x="197" y="190" width="112" height="24" rx="8" /><rect className="visual-paper" x="365" y="95" width="113" height="193" rx="15" /><path d="M395 111h53M384 152h60m-45 31h60m-75 31h60" /></>,
};

export default function ProjectVisual({ project }: { project: PortfolioProject }) {
  const screenshot = project.screenshots?.[0];
  const mobile = project.screenshots?.find(shot => shot.width && shot.width < 500);
  if (screenshot) return <figure className={'project-art project-browser art-' + project.visualization}>
    <div className="browser-top" aria-hidden="true"><span>● ● ●</span><span>{project.demo ? new URL(project.demo).hostname : project.title}</span></div>
    <div className={mobile ? 'device-preview' : undefined}>
      <img src={screenshot.src} srcSet={screenshot.smallSrc ? screenshot.smallSrc + ' 720w, ' + screenshot.src + ' 1440w' : undefined} sizes="(max-width: 620px) 90vw, 70vw" alt={screenshot.alt} width={screenshot.width ?? 1440} height={screenshot.height ?? 900} loading="lazy" decoding="async" />
      {mobile && <img className="device-phone" src={mobile.src} alt={mobile.alt} width={mobile.width} height={mobile.height} loading="lazy" decoding="async" />}
    </div>
    <figcaption>Application screenshot / {screenshot.caption}</figcaption>
  </figure>;
  if (project.visualization === 'orchestration') return <OrderFlowArtwork />;
  if (project.visualization === 'agent') return <AgentIllustration />;
  if (project.visualization === 'desktop') return null;
  return <figure className={'project-art art-' + project.visualization}>
    <svg viewBox="0 0 560 310" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">{illustrations[project.visualization]}</svg>
    <figcaption>{'Engineering illustration · ' + ({ booking: 'Seat selection', chat: 'Message delivery' }[project.visualization])}</figcaption>
  </figure>;
}

function AgentIllustration() {
  return <figure className="project-art art-agent">
    <div className="agent-illustration">
      <div className="agent-input"><span>Request</span><strong>Vegetarian · Punjabi · ₹400</strong></div>
      <div className="agent-flow"><span>Plan</span><span>Search tools</span><span>Observe</span><span>Guardrails</span><span>Rank</span></div>
      <div className="agent-output"><span>Response</span><strong>Explainable recommendations</strong><small>Diet and budget checked before ranking</small></div>
    </div>
    <figcaption>Architecture illustration · recommendation workflow</figcaption>
  </figure>;
}

export function ArchitectureSteps({ project }: { project: PortfolioProject }) {
  const [index, setIndex] = useState(0);
  return <div className="architecture-steps">
    <ol aria-label="Architecture stages">{project.architecture.map((step, i) => <li key={step}><button type="button" aria-pressed={i === index} onClick={() => setIndex(i)}>{String(i + 1).padStart(2, '0')}<span>{step}</span></button></li>)}</ol>
    <p aria-live="polite">{project.flow[index]}</p>
  </div>;
}
