import { useReveal } from '../hooks/useReveal';
import { PROFILE } from '../data/profile';

export default function Contact({ num }) {
  const titleRef = useReveal();
  const subRef = useReveal();
  const linksRef = useReveal();
  const rightsRef = useReveal();

  return (
    <section id="contact" aria-labelledby="contact-title">
      <p className="section-num contact-num" aria-hidden="true">{num}</p>
      <h2 id="contact-title" className="contact-title reveal" ref={titleRef}>
        Let&apos;s build<br />{' '}something.
      </h2>
      <p className="contact-sub reveal" ref={subRef}>{PROFILE.availability}</p>
      <div className="contact-links reveal" ref={linksRef}>
        <a href={`mailto:${PROFILE.email}`} className="btn btn-primary">{PROFILE.email}</a>
        <a href={PROFILE.links.linkedin} className="btn btn-secondary" target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
        <a href={PROFILE.links.github} className="btn btn-secondary" target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <a
          href={PROFILE.resume.href}
          className="btn btn-secondary"
          download={PROFILE.resume.filename}
          target="_blank"
          rel="noopener noreferrer"
        >
          {PROFILE.resume.label}
        </a>
      </div>
      <p className="work-rights reveal" ref={rightsRef}>{PROFILE.workRights}</p>
    </section>
  );
}
