import { useReveal } from '../hooks/useReveal';
import SectionHeader from './SectionHeader';
import { EDUCATION, CERTIFICATIONS, RESEARCH } from '../data/education';

function DegreeCard({ edu }) {
  const ref = useReveal();
  return (
    <article className="edu-card reveal" ref={ref} aria-labelledby={`edu-${edu.id}`}>
      <div className="edu-top">
        <div>
          <h3 id={`edu-${edu.id}`} className="edu-degree">{edu.degree}</h3>
          <p className="edu-school">{edu.school}</p>
          <p className="edu-location">{edu.location}</p>
        </div>
        <div className="edu-side">
          <span className="card-date">{edu.period}</span>
          <span className="edu-status">{edu.status}</span>
        </div>
      </div>
      <ul className="edu-details">
        {edu.details.map((d) => (
          <li key={d}>{d}</li>
        ))}
      </ul>
    </article>
  );
}

export default function Education({ num }) {
  const certRef = useReveal();
  const researchRef = useReveal();
  return (
    <section id="education" aria-labelledby="education-title">
      <SectionHeader id="education" num={num} title="Education" />

      <div className="edu-grid">
        {EDUCATION.map((edu) => (
          <DegreeCard key={edu.id} edu={edu} />
        ))}
      </div>

      <div className="edu-extra">
        <div className="cert-block reveal" ref={certRef}>
          <h3 className="edu-subheading">Certifications</h3>
          <ul className="cert-list">
            {CERTIFICATIONS.map((c) => (
              <li key={c.id}>
                <span className="cert-title">{c.title}</span>
                <span className="cert-meta">{c.issuer}, {c.year}</span>
                <span className="cert-detail">{c.detail}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="research-block reveal" ref={researchRef}>
          <h3 className="edu-subheading">Research</h3>
          <ul className="cert-list">
            {RESEARCH.map((r) => (
              <li key={r.id}>
                <a className="cert-title research-link" href={r.href} target="_blank" rel="noopener noreferrer">
                  {r.title}
                  <span className="card-link-arrow" aria-hidden="true">↗</span>
                </a>
                <span className="cert-meta">{r.venue}</span>
                <span className="cert-detail">{r.summary}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
