import { useReveal } from '../hooks/useReveal';
import SectionHeader from './SectionHeader';
import { EXPERIENCE } from '../data/experience';

function ExperienceCard({ exp }) {
  const ref = useReveal();
  return (
    <article className="exp-card reveal" ref={ref} aria-labelledby={`exp-${exp.id}`}>
      <div className="exp-meta">
        <h3 id={`exp-${exp.id}`} className="exp-company">{exp.company}</h3>
        <p className="exp-role">{exp.role}</p>
        <p className="exp-period">{exp.period}</p>
        <p className="exp-location">{exp.location}</p>
      </div>
      <div className="exp-content">
        <ul className="exp-bullets">
          {exp.bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export default function Experience({ num }) {
  return (
    <section id="experience" aria-labelledby="experience-title">
      <SectionHeader id="experience" num={num} title="Experience" />
      <div className="exp-list">
        {EXPERIENCE.map((exp) => (
          <ExperienceCard key={exp.id} exp={exp} />
        ))}
      </div>
    </section>
  );
}
