import { useState, useMemo, useEffect } from 'react';
import { useActiveSection } from '../hooks/useActiveSection';
import { PROFILE } from '../data/profile';

export const NAV_ITEMS = [
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'open-source', label: 'Open Source' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const sectionIds = useMemo(() => NAV_ITEMS.map((n) => n.id), []);
  const active = useActiveSection(sectionIds);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const close = () => setMenuOpen(false);

  return (
    <header>
      <nav aria-label="Primary">
        <a className="nav-logo" href="#hero" aria-label="SP.dev, back to top">
          SP<span className="nav-logo-dot">.</span>dev
        </a>

        <button
          type="button"
          className={`nav-hamburger${menuOpen ? ' open' : ''}`}
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="nav-links"
        >
          <span /><span /><span />
        </button>

        <ul id="nav-links" className={`nav-links${menuOpen ? ' open' : ''}`}>
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={active === item.id ? 'active' : ''}
                aria-current={active === item.id ? 'true' : undefined}
                onClick={close}
              >
                {item.label}
              </a>
            </li>
          ))}
          <li className="nav-resume-item">
            <a
              className="btn btn-primary btn-sm nav-resume"
              href={PROFILE.resume.href}
              download={PROFILE.resume.filename}
              target="_blank"
              rel="noopener noreferrer"
              onClick={close}
            >
              Resume
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
