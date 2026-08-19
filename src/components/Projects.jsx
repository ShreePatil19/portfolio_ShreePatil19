import { useState } from 'react';
import { useReveal } from '../hooks/useReveal';
import SectionHeader from './SectionHeader';
import ProjectCard from './ProjectCard';
import { FEATURED, MORE, TAGS } from '../data/projects';

const ALL = 'All';

function MoreCard({ project }) {
  const ref = useReveal();
  return (
    <article className="more-card reveal" ref={ref} data-featured="false">
      <div className="more-top">
        <h3 className="more-title">{project.title}</h3>
        <span className="card-date">{project.period}</span>
      </div>
      <p className="more-desc">{project.desc}</p>
      <div className="more-foot">
        <ul className="card-stack" aria-label="Stack">
          {project.stack.map((s) => (
            <li className="stack-badge" key={s}>{s}</li>
          ))}
        </ul>
        {project.links.length > 0 && (
          <div className="card-links">
            {project.links.map((l) => (
              <a key={l.href} className="card-link" href={l.href} target="_blank" rel="noopener noreferrer">
                {l.label}
                <span className="card-link-arrow" aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

export default function Projects({ num }) {
  const [filter, setFilter] = useState(ALL);
  const moreHeaderRef = useReveal();
  const filterRef = useReveal();

  const isVisible = (p) => filter === ALL || p.tags.includes(filter);
  const shown = FEATURED.filter(isVisible).length;

  return (
    <section id="projects" aria-labelledby="projects-title">
      <SectionHeader id="projects" num={num} title="Projects" />

      <div className="filter-bar reveal" ref={filterRef} role="group" aria-label="Filter projects">
        {[ALL, ...TAGS].map((tag) => (
          <button
            key={tag}
            type="button"
            className={`filter-chip${filter === tag ? ' active' : ''}`}
            aria-pressed={filter === tag}
            onClick={() => setFilter(tag)}
          >
            {tag}
          </button>
        ))}
        <span className="filter-count" aria-live="polite">
          {shown} of {FEATURED.length}
        </span>
      </div>

      <div className="projects-grid">
        {FEATURED.map((project) => (
          <ProjectCard key={project.id} project={project} visible={isVisible(project)} />
        ))}
      </div>

      <div className="more-header reveal" ref={moreHeaderRef}>
        <span className="section-num" aria-hidden="true">+</span>
        <h3 className="more-heading">More projects</h3>
        <div className="section-line" aria-hidden="true" />
      </div>
      <div className="more-grid">
        {MORE.map((project) => (
          <MoreCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
