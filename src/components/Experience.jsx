import { useReveal } from '../hooks/useReveal';

const EXPERIENCES = [
  {
    company: 'SELEC Controls',
    period: 'Aug 2024 – Nov 2025',
    role: 'ML Design Engineer',
    bullets: [
      'Shipped production REST API (Flask + PostgreSQL + FAISS) containerised with Docker, orchestrated via Kubernetes — zero-downtime production deployments',
      'Redis caching layer reduced API response time ~40% under concurrent load',
      'Built CI/CD pipelines (Concourse CI + AWS) with integration test gates automating full build-test-deploy lifecycle',
      'Architected air-gapped LLM assistant using LangChain, LangGraph, RAG, vLLM — fully regulatory compliant',
      'Prometheus/Grafana observability with SLI/SLO thresholds and AWS Well-Architected compliance',
    ],
  },
  {
    company: 'Capgemini',
    period: 'Jan 2023 – Mar 2023',
    role: 'Software Dev Intern',
    bullets: [
      'Full-stack web app (Angular.js + Node.js/Express) with 5+ REST endpoints, validation middleware, regression test coverage',
      'Optimised MySQL schema with parameterised queries and connection pooling; PingID MFA boosted security compliance 50%',
      'Apache server tuning — reduced outages 40%, page load times 20%',
    ],
  },
  {
    company: 'TCS',
    period: 'May 2023',
    role: 'Analyst (Virtual)',
    bullets: [
      'Automated Power BI dashboards with geospatial visualisations — 35% reduction in stakeholder data retrieval time',
      'Multi-region revenue trend analysis informing strategic growth decisions across business units',
    ],
  },
];

function ExperienceCard({ exp }) {
  const ref = useReveal();

  return (
    <div className="exp-card reveal" ref={ref}>
      <div className="exp-meta">
        <div className="exp-company">{exp.company}</div>
        <div className="exp-period">{exp.period}</div>
        <div className="exp-role">{exp.role}</div>
      </div>
      <div className="exp-content">
        <ul className="exp-bullets">
          {exp.bullets.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Experience() {
  const headerRef = useReveal();

  return (
    <section id="experience">
      <div className="section-header reveal" ref={headerRef}>
        <span className="section-num">02</span>
        <h2 className="section-title">Experience</h2>
        <div className="section-line" />
      </div>

      <div className="exp-list">
        {EXPERIENCES.map((exp) => (
          <ExperienceCard key={exp.company} exp={exp} />
        ))}
      </div>
    </section>
  );
}
