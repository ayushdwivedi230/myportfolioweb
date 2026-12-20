import EngineeringDiagram from './EngineeringDiagram';
import { Code2, Cloud, Database, Server } from 'lucide-react';

const focus = [
  { icon: Code2, title: 'Full-stack applications', detail: 'React and TypeScript interfaces connected to REST APIs and real application workflows.' },
  { icon: Server, title: 'Backend systems', detail: 'Authentication, persistent data, validation, and service integration.' },
  { icon: Database, title: 'Data and algorithms', detail: 'Relational and document databases, problem solving, and computer science fundamentals.' },
  { icon: Cloud, title: 'Cloud computing', detail: 'Building practical experience with AWS, Azure, containers, and deployment.' },
];

export default function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="section-shell">
        <div className="section-heading">
          <span className="section-kicker">About me</span>
          <h2 id="about-title">Software with a <span>systems mindset</span></h2>
          <p>I’m Ayush, a Computer Science engineering student focused on full-stack development and cloud computing.</p>
        </div>
        <div className="about-layout">
          <div><p className="about-narrative">I enjoy building useful web applications and understanding the systems behind them: how an interface connects to an API, how data stays consistent, and how an application can be deployed and maintained. My projects span ticket booking, order workflows, and real-time messaging. Alongside product development, I keep strengthening my programming and problem-solving fundamentals.</p><EngineeringDiagram kind="architecture" /></div>
          <div className="focus-grid">{focus.map(({ icon: Icon, title, detail }) => <article className="focus-card" key={title}><Icon size={20} aria-hidden="true" /><h3>{title}</h3><p>{detail}</p></article>)}</div>
        </div>
      </div>
    </section>
  );
}
