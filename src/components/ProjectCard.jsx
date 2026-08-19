import { useReveal } from '../hooks/useReveal';
import FlowDiagram from './FlowDiagram';

function CardLinks({ links, isPrivate, privateLabel, title }) {
  return (
    <div className="card-links">
      {links.map((l) => (
        <a
          key={l.href}
          className="card-link"
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${l.label}: ${title}`}
        >
          {l.label}
          <span className="card-link-arrow" aria-hidden="true">↗</span>
        </a>
      ))}
      {isPrivate && <span className="card-link muted">{privateLabel || 'Private source'}</span>}
    </div>
  );
}

export default function ProjectCard({ project, visible = true }) {
  const ref = useReveal();
  const { accent } = project;

  return (
    <article
      className="project-card reveal"
      ref={ref}
      data-featured="true"
      hidden={!visible}
      aria-labelledby={`project-${project.id}`}
      style={{ '--card-accent': accent.hex }}
    >
      <div className="card-top">
        <div className="card-heading">
          <h3 id={`project-${project.id}`} className="card-title">{project.title}</h3>
          <p className="card-date">{project.period}</p>
        </div>
        <span className="card-type" style={{ color: accent.color, borderColor: accent.border }}>
          {project.type}
        </span>
      </div>

      <p className="card-desc">{project.desc}</p>

      {project.image && (
        <figure className={`card-media${project.image.light ? ' light' : ''}`}>
          <a href={project.image.src} target="_blank" rel="noopener noreferrer" aria-label={`Open full-size image: ${project.image.caption || project.title}`}>
            <img
              src={project.image.src}
              alt={project.image.alt}
              width={project.image.width}
              height={project.image.height}
              loading="lazy"
              decoding="async"
            />
          </a>
          {project.image.caption && <figcaption>{project.image.caption}</figcaption>}
        </figure>
      )}

      <dl className="stats-row">
        {project.stats.map((s) => (
          <div className="stat" key={s.label}>
            <dt className="stat-label">{s.label}</dt>
            <dd className="stat-value">{s.value}</dd>
          </div>
        ))}
      </dl>

      <FlowDiagram rows={project.flow} />

      <ul className="card-highlights">
        {project.highlights.map((h) => (
          <li className="highlight" key={h}>{h}</li>
        ))}
      </ul>

      <ul className="card-stack" aria-label="Stack">
        {project.stack.map((s) => (
          <li className="stack-badge" key={s}>{s}</li>
        ))}
      </ul>

      <CardLinks links={project.links} isPrivate={project.private} privateLabel={project.privateLabel} title={project.title} />
    </article>
  );
}
