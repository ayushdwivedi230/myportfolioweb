import { ArrowRight, Braces, Database, GitBranch, Server, Workflow } from 'lucide-react';

const diagrams = {
  architecture: [
    { icon: Braces, label: 'Interface', detail: 'User actions' },
    { icon: Server, label: 'API', detail: 'Validation and rules' },
    { icon: Database, label: 'Storage', detail: 'Persistent records' },
  ],
  technologies: [
    { icon: Braces, label: 'React + TypeScript', detail: 'UI and requests' },
    { icon: Server, label: 'Express / FastAPI', detail: 'HTTP services' },
    { icon: Database, label: 'PostgreSQL', detail: 'Relational data' },
    { icon: GitBranch, label: 'GitHub Actions', detail: 'Builds and tests', separate: true },
  ],
};

export default function EngineeringDiagram({ kind }: { kind: keyof typeof diagrams }) {
  const stages = diagrams[kind];
  return <figure className="engineering-diagram">
    <figcaption><Workflow size={17} aria-hidden="true" />{kind === 'architecture' ? 'Request lifecycle' : 'Application stack & CI'}</figcaption>
    <ol>{stages.map(({ icon: Icon, label, detail, ...stage }, i) => <li key={label}>
      {i > 0 && !('separate' in stage) && <ArrowRight className="diagram-connector" size={15} aria-hidden="true" />}
      <Icon size={20} aria-hidden="true" />
      <strong>{label}</strong>
      <span>{detail}</span>
    </li>)}</ol>
  </figure>;
}
