import { PROFILE } from '../data/profile';

export default function Hero() {
  return (
    <section id="hero" aria-label="Introduction">
      <p className="hero-eyebrow">{PROFILE.eyebrow}</p>

      <h1 className="hero-name">
        <span className="line1">{PROFILE.firstName}</span>{' '}
        <span className="line2">{PROFILE.lastName}</span>
      </h1>

      <ul className="hero-tags" aria-label="Roles">
        {PROFILE.tags.map((t) => (
          <li key={t.label} className={`tag ${t.tone}`}>{t.label}</li>
        ))}
      </ul>

      <div className="hero-body">
      <p className="hero-bio">
        {PROFILE.bio.map((frag, i) => (frag.strong ? <span key={i}>{frag.text}</span> : frag.text))}
      </p>

      <ul className="now-strip" aria-label="Now">
        {PROFILE.now.map((line) => (
          <li key={line}>
            <span className="now-dot" aria-hidden="true" />
            {line}
          </li>
        ))}
      </ul>
      </div>

      <div className="hero-cta">
        <a href="#projects" className="btn btn-primary">View Projects</a>
        <a
          href={PROFILE.resume.href}
          className="btn btn-secondary"
          download={PROFILE.resume.filename}
          target="_blank"
          rel="noopener noreferrer"
        >
          {PROFILE.resume.label}
        </a>
        <a href={`mailto:${PROFILE.email}`} className="btn btn-ghost">{PROFILE.email}</a>
      </div>
    </section>
  );
}
