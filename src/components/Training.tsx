import { CalendarDays, Laptop } from 'lucide-react';
import { training } from '../data/training';

export default function Training() {
  return (
    <section id="experience" className="section" aria-labelledby="training-title">
      <div className="section-shell">
        <div className="section-heading">
          <span className="section-kicker">Professional development</span>
          <h2 id="training-title">Training & <span>experience</span></h2>
          <p>Structured learning and hands-on development experience.</p>
        </div>
        <div className="training-list">
          {training.map((item) => <article className="training-card" key={item.title}>
            <div className="training-head"><div className="training-symbol"><Laptop aria-hidden="true" /></div><div><h3>{item.title}</h3><p>{item.organization}</p></div><div className="training-date"><CalendarDays size={15} aria-hidden="true" />{item.period}</div></div>
            <ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul>
            {item.periodNote && <p className="record-note">Date note: {item.periodNote}</p>}
          </article>)}
        </div>
      </div>
    </section>
  );
}
