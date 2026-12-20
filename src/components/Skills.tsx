import EngineeringDiagram from './EngineeringDiagram';
import { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import type { IconType } from 'react-icons';
import { SiC, SiCplusplus, SiOpenjdk, SiPython, SiJavascript, SiTypescript, SiReact, SiHtml5, SiCss, SiTailwindcss, SiNodedotjs, SiExpress, SiFastapi, SiPostgresql, SiMysql, SiMongodb, SiDocker, SiRender, SiGit, SiGithub } from 'react-icons/si';
import { technologies } from '../data/skills';

const capabilities = [
  ['Frontend development', 'React and TypeScript interfaces', 'bookmytix'],
  ['Backend development', 'Order validation and workflow state', 'fulfillment'],
  ['Databases', 'PostgreSQL and persistent chat history', 'talko-chat'],
  ['Cloud and DevOps', 'Docker, AWS and Azure coursework', null],
  ['Developer tools', 'Git and GitHub Actions', 'bookmytix'],
] as const;

const rows = [technologies.slice(0, 13), technologies.slice(13)];
const brandIcons: Record<string, IconType> = {
  C: SiC, 'C++': SiCplusplus, Java: SiOpenjdk, Python: SiPython, JavaScript: SiJavascript, TypeScript: SiTypescript,
  React: SiReact, HTML5: SiHtml5, CSS3: SiCss, 'Tailwind CSS': SiTailwindcss, 'Node.js': SiNodedotjs,
  'Express.js': SiExpress, FastAPI: SiFastapi, PostgreSQL: SiPostgresql, MySQL: SiMysql, MongoDB: SiMongodb,
  Docker: SiDocker, Render: SiRender, Git: SiGit, GitHub: SiGithub,
};

export default function Skills() {
  const [paused, setPaused] = useState(false);
  return (
    <section id="skills" className="section skills-section" aria-labelledby="skills-title">
      <div className="section-shell">
        <div className="section-heading">
          <span className="section-kicker">Tools I build with</span>
          <h2 id="skills-title">Technology <span>stack</span></h2>
          <p>A practical toolkit shaped by my projects, coursework, and current CV.</p>
        </div>
        <EngineeringDiagram kind="technologies" />
        <div className={`tech-marquee${paused ? ' is-paused' : ''}`} tabIndex={0} aria-label="Continuously moving technology list. Focus this area to pause animation.">
          {rows.map((row, rowIndex) => (
            <div className={`tech-track track-${rowIndex + 1}`} key={rowIndex}>
              {[0, 1].map((copy) => (
                <div className="tech-group" key={copy} aria-hidden={copy === 1}>
                  {row.map((tech) => (
                    <div className="tech-card" key={tech.name} title={tech.name + ' · ' + tech.category}>
                      <span className="tech-icon" style={{ color: tech.color }} aria-hidden="true">{brandIcons[tech.name] ? (() => { const Icon = brandIcons[tech.name]; return <Icon size={19} />; })() : tech.icon}</span>
                      <span>{tech.name}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          ))}
        </div>
        <div className="marquee-controls">
          <p>Core focus: full-stack applications, APIs, data, and cloud fundamentals.</p>
          <button className="button button-secondary marquee-toggle" type="button" aria-pressed={paused} onClick={() => setPaused((value) => !value)}>
            {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
            {paused ? 'Play motion' : 'Pause motion'}
          </button>
        </div>
        <dl className="capabilities">{capabilities.map(([label, detail, project]) => <div key={label}>
          <dt>{label}</dt><dd>{project ? <a href={'/work/' + project}>{detail}</a> : detail}</dd>
        </div>)}</dl>
      </div>
    </section>
  );
}
