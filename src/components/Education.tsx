import { education } from '../data/education';

export default function Education() {
  return (
    <section id="education" className="section" aria-labelledby="education-title">
      <div className="section-shell">
        <div className="section-heading">
          <span className="section-kicker">Academic background</span>
          <h2 id="education-title">Education <span>timeline</span></h2>
        </div>
        <ol className="education-timeline">
          {education.map((item) => <li key={item.degree} className="education-entry">
            <span className="timeline-dot" aria-hidden="true" />
            <article className="education-card">
              <div className="education-topline"><span>{item.period}</span><span>{item.location}</span></div>
              <h3>{item.degree}</h3>
              <p>{item.institution}</p>
              <strong>{item.detail}</strong>
            </article>
          </li>)}
        </ol>
      </div>
    </section>
  );
}
