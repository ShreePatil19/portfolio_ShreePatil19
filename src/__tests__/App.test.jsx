import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';
import { PROFILE } from '../data/profile';
import { FEATURED, MORE } from '../data/projects';
import { EXPERIENCE } from '../data/experience';

beforeEach(() => {
  sessionStorage.clear();
  vi.restoreAllMocks();
  vi.spyOn(globalThis, 'fetch').mockResolvedValue({ ok: false, status: 403, json: async () => ({}) });
});

async function renderApp() {
  const utils = render(<App />);
  await screen.findByText(/snapshot/i);
  return utils;
}

const escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const featuredArticles = () =>
  screen.getAllByRole('article', { hidden: true }).filter((a) => a.dataset.featured === 'true');

describe('App structure and accessibility', () => {
  it('renders landmarks and a skip link first in the document', async () => {
    await renderApp();
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('main')).toHaveAttribute('id', 'main');
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    const skip = screen.getByRole('link', { name: /skip to content/i });
    expect(skip).toHaveAttribute('href', '#main');
    expect(document.body.querySelector('a')).toBe(skip);
  });

  it('has one H1 with the full name and an H2 per section', async () => {
    await renderApp();
    expect(screen.getByRole('heading', { level: 1 })).toHaveAccessibleName('Shreeshailya Patil');
    const h2s = screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent);
    expect(h2s).toEqual(expect.arrayContaining(['Projects', 'Experience', 'Open Source', 'Skills', 'Education', "Let's build something."]));
  });

  it('every primary nav link targets an existing section', async () => {
    await renderApp();
    const nav = screen.getByRole('navigation', { name: /primary/i });
    const anchors = within(nav).getAllByRole('link').filter((a) => a.getAttribute('href').startsWith('#'));
    expect(anchors.length).toBeGreaterThanOrEqual(6);
    anchors.forEach((a) => {
      expect(document.getElementById(a.getAttribute('href').slice(1))).not.toBeNull();
    });
  });

  it('hamburger toggles the drawer with aria state', async () => {
    const user = userEvent.setup();
    await renderApp();
    const button = screen.getByRole('button', { name: /menu/i });
    expect(button).toHaveAttribute('aria-expanded', 'false');
    await user.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'true');
    expect(document.getElementById(button.getAttribute('aria-controls'))).toHaveClass('open');
    await user.click(within(screen.getByRole('navigation', { name: /primary/i })).getByRole('link', { name: 'Skills' }));
    expect(button).toHaveAttribute('aria-expanded', 'false');
  });
});

describe('App content', () => {
  it('exposes the resume (nav, hero, contact) and the correct email', async () => {
    await renderApp();
    const resumes = screen.getAllByRole('link', { name: /resume/i });
    expect(resumes.length).toBeGreaterThanOrEqual(3);
    resumes.forEach((a) => {
      expect(a.getAttribute('href')).toMatch(/\.pdf$/);
      expect(a).toHaveAttribute('download');
    });
    const mails = screen.getAllByRole('link', { name: new RegExp(PROFILE.email) });
    mails.forEach((a) => expect(a).toHaveAttribute('href', `mailto:${PROFILE.email}`));
    expect(mails.length).toBeGreaterThanOrEqual(1);
  });

  it('shows the now strip and the work-rights line', async () => {
    await renderApp();
    for (const line of PROFILE.now) expect(screen.getByText(line)).toBeInTheDocument();
    expect(screen.getByText(PROFILE.workRights)).toBeInTheDocument();
  });

  it('renders every featured project as an h3 article with its links', async () => {
    await renderApp();
    for (const p of FEATURED) {
      const h = screen.getByRole('heading', { level: 3, name: p.title });
      const card = h.closest('article');
      expect(card).not.toBeNull();
      for (const l of p.links) {
        const a = within(card).getByRole('link', { name: new RegExp(`^${escapeRegExp(l.label)}`) });
        expect(a).toHaveAttribute('href', l.href);
        expect(a).toHaveAttribute('target', '_blank');
        expect(a.getAttribute('rel')).toMatch(/noopener/);
      }
      if (p.private) expect(within(card).getByText(p.privateLabel || /private source/i)).toBeInTheDocument();
      for (const s of p.stats) expect(within(card).getByText(s.label)).toBeInTheDocument();
    }
  });

  it('renders the compact "more projects" list', async () => {
    await renderApp();
    for (const p of MORE) expect(screen.getByRole('heading', { level: 3, name: p.title })).toBeInTheDocument();
  });

  it('filter chips narrow the featured list and All restores it', async () => {
    const user = userEvent.setup();
    await renderApp();
    expect(featuredArticles().filter((a) => !a.hidden)).toHaveLength(FEATURED.length);
    await user.click(screen.getByRole('button', { name: 'Research' }));
    expect(screen.getByRole('button', { name: 'Research' })).toHaveAttribute('aria-pressed', 'true');
    const expected = FEATURED.filter((p) => p.tags.includes('Research')).length;
    expect(featuredArticles().filter((a) => !a.hidden)).toHaveLength(expected);
    await user.click(screen.getByRole('button', { name: 'All' }));
    expect(featuredArticles().filter((a) => !a.hidden)).toHaveLength(FEATURED.length);
  });

  it('renders every role with an h3 and bullets', async () => {
    await renderApp();
    for (const e of EXPERIENCE) {
      const h = screen.getByRole('heading', { level: 3, name: e.company });
      const card = h.closest('article');
      expect(within(card).getAllByRole('listitem')).toHaveLength(e.bullets.length);
    }
  });

  it('shows the open source grid from the snapshot when the API fails', async () => {
    await renderApp();
    expect(screen.getByText(/snapshot/i)).toBeInTheDocument();
    const grid = screen.getByRole('list', { name: /repositories/i });
    expect(within(grid).getAllByRole('listitem').length).toBeGreaterThan(5);
    expect(screen.getByRole('link', { name: /view all on github/i })).toHaveAttribute('href', PROFILE.links.github);
  });

  it('shows education, certifications and research', async () => {
    await renderApp();
    expect(screen.getByRole('heading', { level: 3, name: /Master of Artificial Intelligence/ })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: /Electronics and Computer Engineering/ })).toBeInTheDocument();
    const education = within(document.getElementById('education'));
    expect(education.getByText(/Google Cloud Computing Foundations/)).toBeInTheDocument();
    expect(education.getByRole('link', { name: /Federated Expert-Fusion/ })).toBeInTheDocument();
  });

  it('footer links to the source repo', async () => {
    await renderApp();
    const footer = screen.getByRole('contentinfo');
    expect(within(footer).getByRole('link', { name: /source/i })).toHaveAttribute('href', 'https://github.com/ShreePatil19/portfolio_ShreePatil19');
  });
});
