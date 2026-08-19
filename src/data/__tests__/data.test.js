import { describe, it, expect } from 'vitest';
import { PROFILE } from '../profile';
import { EXPERIENCE } from '../experience';
import { FEATURED, MORE, TAGS } from '../projects';
import { SKILL_GROUPS, STACK_ITEMS } from '../skills';
import { EDUCATION, CERTIFICATIONS, RESEARCH } from '../education';
import fallback from '../repos.fallback.json';
import { hasBadDashes, walkStrings } from '../../lib/text';

const ALL = { PROFILE, EXPERIENCE, FEATURED, MORE, TAGS, SKILL_GROUPS, STACK_ITEMS, EDUCATION, CERTIFICATIONS, RESEARCH };

const isUrl = (s) => /^https:\/\/[^\s]+$/.test(s) || /^mailto:[^\s@]+@[^\s@]+$/.test(s);

// "Mar 2026 to Jun 2026", "Mar 2026 to present", "2026", "2020 to 2024", "Sep 2024"
const PERIOD = /^([A-Z][a-z]{2} )?\d{4}( to (([A-Z][a-z]{2} )?\d{4}|present))?$/;

describe('copy rules', () => {
  it('contains no em or en dashes anywhere', () => {
    const bad = [];
    walkStrings(ALL, (s, p) => {
      if (hasBadDashes(s)) bad.push(p);
    });
    expect(bad).toEqual([]);
  });

  it('does not contain forbidden framing or vendor branding', () => {
    const bad = [];
    walkStrings(ALL, (s, p) => {
      if (/moodle|\bLMS\b|powered by (claude|gpt|gemini)/i.test(s)) bad.push(p);
    });
    expect(bad).toEqual([]);
  });
});

describe('profile', () => {
  it('has correct identity and links', () => {
    expect(PROFILE.name).toBe('Shreeshailya Patil');
    expect(PROFILE.email).toBe('shreeshailyap@gmail.com');
    expect(PROFILE.links.github).toBe('https://github.com/ShreePatil19');
    expect(PROFILE.links.linkedin).toMatch(/^https:\/\/(www\.)?linkedin\.com\/in\//);
    expect(PROFILE.resume.href).toMatch(/\/resume\/Shreeshailya_Patil_.+_CV\.pdf$/);
    expect(PROFILE.siteUrl).toBe('https://shreepatil.is-a.dev');
    expect(PROFILE.now.length).toBeGreaterThanOrEqual(3);
    expect(PROFILE.bio.length).toBeGreaterThan(0);
  });
});

describe('experience', () => {
  it('lists roles newest first with valid periods and bullets', () => {
    expect(EXPERIENCE[0].company).toMatch(/Fishburners/);
    expect(EXPERIENCE.length).toBe(4);
    for (const e of EXPERIENCE) {
      expect(e.company).toBeTruthy();
      expect(e.role).toBeTruthy();
      expect(e.location).toBeTruthy();
      expect(e.period).toMatch(PERIOD);
      expect(e.bullets.length).toBeGreaterThanOrEqual(2);
    }
  });
});

describe('projects', () => {
  it('has six featured projects with proof links or an explicit private flag', () => {
    expect(FEATURED).toHaveLength(6);
    const titles = new Set();
    for (const p of FEATURED) {
      expect(titles.has(p.title)).toBe(false);
      titles.add(p.title);
      expect(p.id).toMatch(/^[a-z0-9-]+$/);
      expect(p.period).toMatch(PERIOD);
      expect(p.desc.length).toBeGreaterThan(60);
      expect(p.highlights.length).toBeGreaterThanOrEqual(3);
      expect(p.stack.length).toBeGreaterThan(0);
      expect(p.flow.length).toBeGreaterThan(0);
      expect(p.stats.length).toBeGreaterThanOrEqual(1);
      expect(p.stats.length).toBeLessThanOrEqual(3);
      for (const st of p.stats) expect(/\d/.test(st.value)).toBe(true);
      expect(p.tags.length).toBeGreaterThan(0);
      expect(p.tags.every((t) => TAGS.includes(t))).toBe(true);
      expect(p.links.length > 0 || p.private === true).toBe(true);
      for (const l of p.links) {
        expect(l.label).toBeTruthy();
        expect(isUrl(l.href)).toBe(true);
      }
    }
  });

  it('leads with the research and the live work', () => {
    expect(FEATURED[0].title).toMatch(/Fraud Detection/);
    expect(FEATURED[1].title).toMatch(/TradeOps/);
    expect(FEATURED.slice(0, 3).map((p) => p.period).join(' ')).toMatch(/2026/);
  });

  it('never links to third-party deployments as its own', () => {
    walkStrings({ FEATURED, MORE }, (s) => expect(/dev-track\.vercel\.app/i.test(s)).toBe(false));
  });

  it('images carry alt text and dimensions', () => {
    for (const p of FEATURED.filter((x) => x.image)) {
      expect(p.image.alt.length).toBeGreaterThan(20);
      expect(p.image.width).toBeGreaterThan(0);
      expect(p.image.height).toBeGreaterThan(0);
      expect(p.image.src).toMatch(/\/shots\/.+\.(jpg|png)$/);
    }
  });

  it('more projects are compact and valid', () => {
    expect(MORE.length).toBeGreaterThanOrEqual(4);
    for (const p of MORE) {
      expect(p.title).toBeTruthy();
      expect(p.period).toMatch(PERIOD);
      expect(p.desc).toBeTruthy();
      expect(p.stack.length).toBeGreaterThan(0);
      for (const l of p.links) expect(isUrl(l.href)).toBe(true);
    }
  });

  it('never claims third-party projects as its own', () => {
    walkStrings({ FEATURED, MORE }, (s) => expect(/career-ops/i.test(s)).toBe(false));
  });
});

describe('skills and education', () => {
  it('has six skill groups and a stack bar', () => {
    expect(SKILL_GROUPS).toHaveLength(6);
    for (const g of SKILL_GROUPS) {
      expect(g.title).toBeTruthy();
      expect(g.chips.length).toBeGreaterThanOrEqual(4);
    }
    expect(STACK_ITEMS.length).toBeGreaterThanOrEqual(16);
  });

  it('has both degrees, certifications and a research note', () => {
    const degrees = EDUCATION.map((e) => e.degree).join(' ');
    expect(degrees).toMatch(/Master of Artificial Intelligence/);
    expect(degrees).toMatch(/Electronics and Computer Engineering/);
    for (const e of EDUCATION) expect(e.period).toMatch(PERIOD);
    expect(CERTIFICATIONS.length).toBeGreaterThanOrEqual(1);
    expect(RESEARCH.length).toBeGreaterThanOrEqual(1);
    for (const r of RESEARCH) expect(isUrl(r.href)).toBe(true);
  });
});

describe('repo fallback snapshot', () => {
  it('is a non-empty list of public, non-fork repos', () => {
    expect(fallback.length).toBeGreaterThan(5);
    for (const r of fallback) {
      expect(r.name).toBeTruthy();
      expect(r.html_url).toMatch(/^https:\/\/github\.com\/ShreePatil19\//);
      expect(r.pushed_at).toBeTruthy();
      expect(r.fork).toBe(false);
    }
  });
});
