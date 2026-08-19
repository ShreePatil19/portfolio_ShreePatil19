# Portfolio Refresh Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn the March 2026 React portfolio into a complete, verifiable, mobile-correct portfolio served at shreepatil.is-a.dev from GitHub Pages, with a downloadable resume, every CV item, live GitHub repos, and measured before/after quality.

**Architecture:** Single-page React 19 + Vite app. Content lives in `src/data/*` modules (pure data, tested for integrity), presentation in small components, one hook for the GitHub API with cache + snapshot fallback. Plain CSS with the existing design tokens; mobile fixed via overflow clipping, wrapping flow diagrams, and fluid type. Deployed by a GitHub Actions workflow to Pages; domain via is-a.dev CNAME.

**Tech Stack:** React 19, Vite 8, Vitest 3 + @testing-library/react + jsdom, GitHub Actions, GitHub Pages, Playwright (scratchpad only, for captures), Lighthouse (scratchpad only).

Spec: `docs/superpowers/specs/2026-08-20-portfolio-refresh-design.md` (content in section 4, design rules in section 5).

Repo working copy: `D:\Projects\portfolio_ShreePatil19` (branch `main`, remote `origin`).

Copy rules enforced by tests: no U+2014 / U+2013 anywhere in data or JSX text; no "Co-Authored-By" in commits.

---

## File structure

```
vite.config.js                      base './', vitest (jsdom, setup, coverage thresholds 80)
package.json                        scripts: dev, build (vite build), preview, test, test:watch, check-links
index.html                          full head: title, description, canonical, OG/Twitter, JSON-LD, font preloads, skip link target
src/main.jsx                        adds html.js class, renders App
src/App.jsx                         layout: SkipLink, Navbar(header), main sections, Footer
src/index.css                       existing tokens + additions (listed in Task 9)
src/data/profile.js                 PROFILE
src/data/experience.js              EXPERIENCE
src/data/projects.js                FEATURED, MORE, TAGS
src/data/skills.js                  SKILL_GROUPS, STACK_ITEMS
src/data/education.js               EDUCATION, CERTIFICATIONS, RESEARCH
src/data/repos.fallback.json        snapshot of public repos
src/lib/github.js                   filterRepos, sortRepos, relativeTime, languageColor, GITHUB_USER, EXCLUDED_REPOS
src/lib/text.js                     hasBadDashes(str), walkStrings(obj, fn)  (used by tests and check-links)
src/hooks/useReveal.js              existing + reduced motion + safety timer
src/hooks/useActiveSection.js       existing (unchanged)
src/hooks/useGithubRepos.js         { repos, source, loading }
src/components/SkipLink.jsx
src/components/Navbar.jsx
src/components/Hero.jsx
src/components/StackBar.jsx
src/components/SectionHeader.jsx    { id, num, title }
src/components/FlowDiagram.jsx      { rows }
src/components/ProjectCard.jsx
src/components/Projects.jsx         filters + featured + more
src/components/Experience.jsx
src/components/OpenSource.jsx
src/components/Skills.jsx
src/components/Education.jsx
src/components/Contact.jsx
src/components/Footer.jsx
src/test/setup.js                   jest-dom matchers, IntersectionObserver + matchMedia stubs
src/data/__tests__/data.test.js
src/lib/__tests__/github.test.js
src/lib/__tests__/text.test.js
src/hooks/__tests__/useGithubRepos.test.jsx
src/__tests__/App.test.jsx
scripts/check-links.mjs
scripts/finalize-domain.sh
public/resume/Shreeshailya_Patil_AI_ML_Engineer_CV.pdf
public/fonts/*.woff2
public/og-image.png, public/favicon.svg (existing), public/robots.txt, public/sitemap.xml, public/404.html
.github/workflows/deploy.yml
README.md
```

Removed: `src/main.ts`, `src/counter.ts`, `src/style.css`, `src/assets/*`, `tsconfig.json`, `public/icons.svg`.

---

### Task 1: Tooling and cleanup

**Files:**
- Modify: `package.json`
- Create: `vite.config.js`, `src/test/setup.js`
- Delete: `src/main.ts`, `src/counter.ts`, `src/style.css`, `src/assets/`, `tsconfig.json`, `public/icons.svg`

- [ ] **Step 1: Remove template leftovers**

```bash
cd /d/Projects/portfolio_ShreePatil19
git rm -q src/main.ts src/counter.ts src/style.css tsconfig.json public/icons.svg
git rm -rq src/assets
```

- [ ] **Step 2: Install test tooling**

```bash
npm install -D vitest@^3 @vitest/coverage-v8@^3 jsdom @testing-library/react @testing-library/jest-dom @testing-library/user-event
```

- [ ] **Step 3: package.json scripts**

```json
"scripts": {
  "dev": "vite",
  "build": "vite build",
  "preview": "vite preview",
  "test": "vitest run --coverage",
  "test:watch": "vitest",
  "check-links": "node scripts/check-links.mjs"
}
```

- [ ] **Step 4: vite.config.js**

```js
import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  esbuild: { jsx: 'automatic' },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.js'],
    include: ['src/**/*.test.{js,jsx}'],
    coverage: {
      provider: 'v8',
      include: ['src/**/*.{js,jsx}'],
      exclude: ['src/main.jsx', 'src/test/**', 'src/**/__tests__/**'],
      thresholds: { lines: 80, functions: 80, statements: 80, branches: 70 },
    },
  },
});
```

- [ ] **Step 5: src/test/setup.js**

```js
import '@testing-library/jest-dom/vitest';

class IO {
  constructor(cb) { this.cb = cb; IO.instances.push(this); }
  observe(el) { this.el = el; }
  unobserve() {}
  disconnect() {}
  trigger() { this.cb([{ isIntersecting: true, target: this.el }], this); }
}
IO.instances = [];
globalThis.IntersectionObserver = IO;

if (!window.matchMedia) {
  window.matchMedia = (q) => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {} });
}
if (!window.scrollTo) window.scrollTo = () => {};
```

- [ ] **Step 6: Verify the build still works**

Run: `npm run build`
Expected: `dist/index.html` produced, no errors.

- [ ] **Step 7: Commit**

```bash
git add -A && git commit -m "chore: remove vite template leftovers, add vitest tooling, relative base"
```

---

### Task 2: Text helpers and data integrity test (RED first)

**Files:**
- Create: `src/lib/text.js`, `src/lib/__tests__/text.test.js`, `src/data/__tests__/data.test.js`

- [ ] **Step 1: text.test.js**

```js
import { describe, it, expect } from 'vitest';
import { hasBadDashes, walkStrings } from '../text';

describe('hasBadDashes', () => {
  it('flags em and en dashes', () => {
    expect(hasBadDashes('a \u2014 b')).toBe(true);
    expect(hasBadDashes('2020\u20132024')).toBe(true);
  });
  it('accepts hyphens and words', () => {
    expect(hasBadDashes('air-gapped, 2020 to 2024')).toBe(false);
  });
});

describe('walkStrings', () => {
  it('visits every string in nested data', () => {
    const seen = [];
    walkStrings({ a: 'x', b: ['y', { c: 'z', n: 1 }] }, (s) => seen.push(s));
    expect(seen).toEqual(['x', 'y', 'z']);
  });
});
```

- [ ] **Step 2: text.js**

```js
export const BAD_DASH = /[\u2014\u2013]/;
export const hasBadDashes = (s) => BAD_DASH.test(s);

export function walkStrings(value, fn, path = '$') {
  if (typeof value === 'string') return fn(value, path);
  if (Array.isArray(value)) return value.forEach((v, i) => walkStrings(v, fn, `${path}[${i}]`));
  if (value && typeof value === 'object') {
    Object.entries(value).forEach(([k, v]) => walkStrings(v, fn, `${path}.${k}`));
  }
}
```

- [ ] **Step 3: data.test.js (will fail until Task 3 data exists)**

```js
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
const PERIOD = /^[A-Z][a-z]{2} \d{4} to ([A-Z][a-z]{2} \d{4}|present)$|^\d{4}( to \d{4})?$|^[A-Z][a-z]{2} \d{4}$/;

describe('copy rules', () => {
  it('contains no em or en dashes anywhere', () => {
    const bad = [];
    walkStrings(ALL, (s, p) => { if (hasBadDashes(s)) bad.push(p); });
    expect(bad).toEqual([]);
  });
  it('does not contain forbidden framing', () => {
    const bad = [];
    walkStrings(ALL, (s, p) => { if (/moodle|\bLMS\b|powered by claude/i.test(s)) bad.push(p); });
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
  });
});

describe('experience', () => {
  it('lists roles newest first with valid periods and bullets', () => {
    expect(EXPERIENCE[0].company).toMatch(/Fishburners/);
    for (const e of EXPERIENCE) {
      expect(e.company && e.role && e.location).toBeTruthy();
      expect(e.period).toMatch(PERIOD);
      expect(e.bullets.length).toBeGreaterThanOrEqual(2);
    }
  });
});

describe('projects', () => {
  it('has six featured projects with proof or an explicit private flag', () => {
    expect(FEATURED).toHaveLength(6);
    const titles = new Set();
    for (const p of FEATURED) {
      expect(titles.has(p.title)).toBe(false); titles.add(p.title);
      expect(p.period).toMatch(PERIOD);
      expect(p.desc.length).toBeGreaterThan(60);
      expect(p.highlights.length).toBeGreaterThanOrEqual(3);
      expect(p.stack.length).toBeGreaterThan(0);
      expect(p.flow.length).toBeGreaterThan(0);
      expect(p.tags.every((t) => TAGS.includes(t))).toBe(true);
      expect(p.links.length > 0 || p.private === true).toBe(true);
      for (const l of p.links) { expect(l.label).toBeTruthy(); expect(isUrl(l.href)).toBe(true); }
    }
  });
  it('more projects are compact and valid', () => {
    expect(MORE.length).toBeGreaterThanOrEqual(4);
    for (const p of MORE) {
      expect(p.title && p.period && p.desc).toBeTruthy();
      expect(p.stack.length).toBeGreaterThan(0);
      for (const l of p.links) expect(isUrl(l.href)).toBe(true);
    }
  });
  it('never claims third-party projects', () => {
    walkStrings({ FEATURED, MORE }, (s) => expect(/career-ops/i.test(s)).toBe(false));
  });
});

describe('skills and education', () => {
  it('has six skill groups and a stack bar', () => {
    expect(SKILL_GROUPS).toHaveLength(6);
    expect(STACK_ITEMS.length).toBeGreaterThanOrEqual(16);
  });
  it('has both degrees and certifications', () => {
    expect(EDUCATION.map((e) => e.degree).join(' ')).toMatch(/Master of Artificial Intelligence/);
    expect(EDUCATION.map((e) => e.degree).join(' ')).toMatch(/Electronics and Computer Engineering/);
    expect(CERTIFICATIONS.length).toBeGreaterThanOrEqual(1);
    expect(RESEARCH.length).toBeGreaterThanOrEqual(1);
  });
});

describe('repo fallback snapshot', () => {
  it('is a non-empty list of public, non-fork repos', () => {
    expect(fallback.length).toBeGreaterThan(5);
    for (const r of fallback) {
      expect(r.name && r.html_url && r.pushed_at).toBeTruthy();
      expect(r.fork).toBe(false);
    }
  });
});
```

- [ ] **Step 4: Run, expect text tests PASS and data tests FAIL (modules missing)**

Run: `npx vitest run src/lib src/data`

- [ ] **Step 5: Commit the helpers and failing test**

```bash
git add src/lib src/data && git commit -m "test: add copy-rule helpers and data integrity tests"
```

---

### Task 3: Content layer (GREEN)

**Files:** `src/data/profile.js`, `src/data/experience.js`, `src/data/projects.js`, `src/data/skills.js`, `src/data/education.js`, `src/data/repos.fallback.json`

- [ ] **Step 1: profile.js**

```js
export const PROFILE = {
  name: 'Shreeshailya Patil',
  fullName: 'Shreeshailya Vishwasrao Patil',
  tagline: 'AI / ML Engineer and Software Developer',
  eyebrow: 'AI / ML Engineer · Software Developer · Sydney',
  location: 'Sydney, NSW, Australia',
  email: 'shreeshailyap@gmail.com',
  siteUrl: 'https://shreepatil.is-a.dev',
  links: {
    github: 'https://github.com/ShreePatil19',
    linkedin: 'https://linkedin.com/in/shreeshailya-patil-353985211',
  },
  resume: {
    href: '/resume/Shreeshailya_Patil_AI_ML_Engineer_CV.pdf',
    label: 'Resume (PDF)',
    filename: 'Shreeshailya_Patil_AI_ML_Engineer_CV.pdf',
  },
  tags: ['ML Engineer', 'AI Engineer', 'Software Engineer'],
  bio: [ /* array of { text, strong } fragments, see spec 4.1 */ ],
  now: [
    'Master of Artificial Intelligence at UTS, 2026 to 2027',
    'Researching federated fraud detection, first author on a conference manuscript',
    'Open to internships and graduate roles in AI, ML and software, Sydney or remote',
  ],
  availability: 'Open to internships and graduate roles in AI, ML and software engineering, Sydney or remote',
  workRights: 'Student visa with Australian work rights. Eligible for the 485 Temporary Graduate visa on completing the Master of AI (2027).',
};
```

- [ ] **Step 2: experience.js, projects.js, skills.js, education.js**: transcribe spec section 4 exactly. Project shape:

```js
{
  id: 'tradeops',
  title: 'TradeOps Console',
  period: '2026',
  type: 'AI Agents · RAG',
  tags: ['AI/ML', 'Backend'],
  accent: 'var(--accent3)',
  desc: '...',
  stats: [{ value: '4', label: 'Production agents' }, ...],
  flow: [
    [{ n: 'Supplier PDF / inbox / query' }, { n: 'Agent router' }, { n: 'Gemini 2.5 Flash', l: 'AI SDK, streaming' }],
    [{ n: 'Trade Q&A' }, { n: 'RAG over in-repo corpus' }, { n: 'Inline citations' }],
    [{ n: 'Vercel KV', l: 'per-IP / per-day limits, fail-open' }, { n: 'Axiom logs', l: 'PII redaction, trace IDs' }],
  ],
  highlights: ['...'],
  stack: ['Next.js 16', 'TypeScript', 'AI SDK v6', 'Gemini 2.5 Flash', 'Vercel KV', 'Axiom', 'Vitest'],
  links: [{ label: 'Live', href: 'https://tradeops-console.vercel.app' }, { label: 'Code', href: 'https://github.com/ShreePatil19/tradeops-console' }],
}
```

`TAGS = ['AI/ML', 'Backend', 'Data', 'Research']`. Featured order: TradeOps, DevTrack, Fraud FL+MoE, Hearth (`private: true`, Live link), Selec AI (link label "Companion repo"), Organ Donation Blockchain. MORE: Serverless ETL (no links), Event-Driven Notification System (no links), anthea, LUNA Desktop Assistant.

- [ ] **Step 3: repos.fallback.json**: `gh api "users/ShreePatil19/repos?per_page=100&sort=pushed" --jq '[.[] | select(.fork==false and .archived==false and .private==false) | {name, html_url, description, language, stargazers_count, pushed_at, fork, archived, homepage}]' > src/data/repos.fallback.json`

- [ ] **Step 4: Run data tests, expect PASS.** `npx vitest run src/data`

- [ ] **Step 5: Commit** `git commit -am "feat: content layer from CV (experience, projects, skills, education, profile)"`

---

### Task 4: GitHub helpers and hook (TDD)

**Files:** `src/lib/github.js`, `src/lib/__tests__/github.test.js`, `src/hooks/useGithubRepos.js`, `src/hooks/__tests__/useGithubRepos.test.jsx`

- [ ] **Step 1: github.test.js**

```js
import { describe, it, expect } from 'vitest';
import { filterRepos, sortRepos, relativeTime, languageColor, EXCLUDED_REPOS } from '../github';

const mk = (o) => ({ fork: false, archived: false, private: false, pushed_at: '2026-01-01T00:00:00Z', ...o });

describe('filterRepos', () => {
  it('drops forks, archived, private and excluded names', () => {
    const repos = [mk({ name: 'a' }), mk({ name: 'b', fork: true }), mk({ name: 'c', archived: true }),
      mk({ name: 'd', private: true }), mk({ name: EXCLUDED_REPOS[0] })];
    expect(filterRepos(repos).map((r) => r.name)).toEqual(['a']);
  });
});

describe('sortRepos', () => {
  it('sorts by pushed_at descending without mutating input', () => {
    const input = [mk({ name: 'old', pushed_at: '2025-01-01T00:00:00Z' }), mk({ name: 'new', pushed_at: '2026-06-01T00:00:00Z' })];
    const out = sortRepos(input);
    expect(out.map((r) => r.name)).toEqual(['new', 'old']);
    expect(input[0].name).toBe('old');
  });
});

describe('relativeTime', () => {
  const now = new Date('2026-08-20T00:00:00Z');
  it('formats days, months and years', () => {
    expect(relativeTime('2026-08-19T00:00:00Z', now)).toBe('1 day ago');
    expect(relativeTime('2026-06-20T00:00:00Z', now)).toBe('2 months ago');
    expect(relativeTime('2023-07-16T00:00:00Z', now)).toBe('3 years ago');
    expect(relativeTime('2026-08-20T00:00:00Z', now)).toBe('today');
  });
});

describe('languageColor', () => {
  it('maps known languages and falls back', () => {
    expect(languageColor('Python')).toMatch(/^#/);
    expect(languageColor('Klingon')).toBe('var(--text3)');
  });
});
```

- [ ] **Step 2: github.js**

```js
export const GITHUB_USER = 'ShreePatil19';
export const EXCLUDED_REPOS = ['ShreePatil19', 'ShreePatil19.github.io'];
export const REPOS_URL = `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=pushed`;
export const CACHE_KEY = 'gh-repos-v1';
export const CACHE_TTL_MS = 60 * 60 * 1000;

export const filterRepos = (repos) => repos.filter((r) => !r.fork && !r.archived && !r.private && !EXCLUDED_REPOS.includes(r.name));
export const sortRepos = (repos) => [...repos].sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at));

export function relativeTime(iso, now = new Date()) {
  const days = Math.floor((now - new Date(iso)) / 86400000);
  if (days <= 0) return 'today';
  if (days < 30) return `${days} day${days === 1 ? '' : 's'} ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months} month${months === 1 ? '' : 's'} ago`;
  const years = Math.floor(days / 365);
  return `${years} year${years === 1 ? '' : 's'} ago`;
}

const COLORS = { Python: '#3572A5', TypeScript: '#3178c6', JavaScript: '#f1e05a', 'Jupyter Notebook': '#DA5B0B', 'C++': '#f34b7d', HTML: '#e34c26', CSS: '#663399', Solidity: '#AA6746', Go: '#00ADD8', Shell: '#89e051' };
export const languageColor = (lang) => COLORS[lang] || 'var(--text3)';
```

- [ ] **Step 3: useGithubRepos.test.jsx**

```jsx
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { useGithubRepos } from '../useGithubRepos';
import { CACHE_KEY } from '../../lib/github';

const api = [
  { name: 'zeta', html_url: 'https://github.com/ShreePatil19/zeta', fork: false, archived: false, private: false, pushed_at: '2026-02-01T00:00:00Z', language: 'Python', stargazers_count: 1, description: 'z' },
  { name: 'forked', html_url: 'https://github.com/ShreePatil19/forked', fork: true, archived: false, private: false, pushed_at: '2026-03-01T00:00:00Z' },
  { name: 'alpha', html_url: 'https://github.com/ShreePatil19/alpha', fork: false, archived: false, private: false, pushed_at: '2026-05-01T00:00:00Z', language: 'TypeScript', stargazers_count: 0, description: 'a' },
];

beforeEach(() => { sessionStorage.clear(); vi.restoreAllMocks(); });

describe('useGithubRepos', () => {
  it('fetches, filters forks, sorts by push date and caches', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({ ok: true, json: async () => api });
    const { result } = renderHook(() => useGithubRepos());
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.source).toBe('live');
    expect(result.current.repos.map((r) => r.name)).toEqual(['alpha', 'zeta']);
    expect(JSON.parse(sessionStorage.getItem(CACHE_KEY)).repos).toHaveLength(2);
  });
  it('uses the session cache without fetching', async () => {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), repos: [api[2]] }));
    const spy = vi.spyOn(globalThis, 'fetch');
    const { result } = renderHook(() => useGithubRepos());
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(spy).not.toHaveBeenCalled();
    expect(result.current.source).toBe('cache');
  });
  it('falls back to the snapshot on a non-ok response', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({ ok: false, status: 403, json: async () => ({}) });
    const { result } = renderHook(() => useGithubRepos());
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.source).toBe('snapshot');
    expect(result.current.repos.length).toBeGreaterThan(0);
  });
  it('falls back to the snapshot on a network error', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('offline'));
    const { result } = renderHook(() => useGithubRepos());
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.source).toBe('snapshot');
  });
});
```

- [ ] **Step 4: useGithubRepos.js**

```js
import { useEffect, useState } from 'react';
import fallback from '../data/repos.fallback.json';
import { CACHE_KEY, CACHE_TTL_MS, REPOS_URL, filterRepos, sortRepos } from '../lib/github';

const prepare = (list) => sortRepos(filterRepos(list));

function readCache() {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const { at, repos } = JSON.parse(raw);
    return Date.now() - at < CACHE_TTL_MS && Array.isArray(repos) ? repos : null;
  } catch { return null; }
}

function writeCache(repos) {
  try { sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), repos })); } catch { /* quota or private mode */ }
}

export function useGithubRepos() {
  const [state, setState] = useState({ repos: [], source: 'loading', loading: true });

  useEffect(() => {
    let cancelled = false;
    const cached = readCache();
    if (cached) { setState({ repos: prepare(cached), source: 'cache', loading: false }); return () => { cancelled = true; }; }
    (async () => {
      try {
        const res = await fetch(REPOS_URL, { headers: { Accept: 'application/vnd.github+json' } });
        if (!res.ok) throw new Error(`GitHub API ${res.status}`);
        const data = await res.json();
        const repos = prepare(data);
        writeCache(repos);
        if (!cancelled) setState({ repos, source: 'live', loading: false });
      } catch {
        if (!cancelled) setState({ repos: prepare(fallback), source: 'snapshot', loading: false });
      }
    })();
    return () => { cancelled = true; };
  }, []);

  return state;
}
```

- [ ] **Step 5: Run** `npx vitest run src/lib src/hooks` expect PASS. **Commit** `git commit -am "feat: GitHub repos hook with cache and snapshot fallback"`.

---

### Task 5: Reveal hook hardening

**Files:** `src/hooks/useReveal.js`, `src/main.jsx`

- [ ] **Step 1: useReveal.js**

```js
import { useEffect, useRef } from 'react';

export const REVEAL_SAFETY_MS = 1500;

export function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce || typeof IntersectionObserver === 'undefined') { el.classList.add('visible'); return undefined; }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } });
    }, { threshold: 0.1, rootMargin: '0px 0px -5% 0px' });
    observer.observe(el);
    const safety = setTimeout(() => el.classList.add('visible'), REVEAL_SAFETY_MS);
    return () => { observer.disconnect(); clearTimeout(safety); };
  }, []);
  return ref;
}
```

- [ ] **Step 2: main.jsx** adds `document.documentElement.classList.add('js')` before render. CSS (Task 9) scopes the hidden start state to `html.js .reveal:not(.visible)`.

- [ ] **Step 3: Commit** `git commit -am "fix: reveal is progressive enhancement with reduced-motion and safety timer"`.

---

### Task 6: App test (RED) and components

**Files:** `src/__tests__/App.test.jsx`, all `src/components/*.jsx`, `src/App.jsx`

- [ ] **Step 1: App.test.jsx**

```jsx
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';
import { PROFILE } from '../data/profile';
import { FEATURED } from '../data/projects';

beforeEach(() => {
  sessionStorage.clear();
  vi.spyOn(globalThis, 'fetch').mockResolvedValue({ ok: false, status: 403, json: async () => ({}) });
});

describe('App', () => {
  it('renders landmarks and a skip link first', () => {
    render(<App />);
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    const skip = screen.getByRole('link', { name: /skip to content/i });
    expect(skip).toHaveAttribute('href', '#main');
    expect(document.body.querySelector('a')).toBe(skip);
  });
  it('H1 is the full name with a space', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveAccessibleName('Shreeshailya Patil');
  });
  it('every nav link targets an existing section', () => {
    render(<App />);
    const nav = screen.getByRole('navigation', { name: /primary/i });
    within(nav).getAllByRole('link').filter((a) => a.getAttribute('href').startsWith('#')).forEach((a) => {
      expect(document.getElementById(a.getAttribute('href').slice(1))).not.toBeNull();
    });
  });
  it('exposes the resume and correct email', () => {
    render(<App />);
    const resumes = screen.getAllByRole('link', { name: /resume/i });
    expect(resumes.length).toBeGreaterThanOrEqual(2);
    resumes.forEach((a) => expect(a.getAttribute('href')).toMatch(/\.pdf$/));
    expect(screen.getAllByRole('link', { name: new RegExp(PROFILE.email) })[0]).toHaveAttribute('href', `mailto:${PROFILE.email}`);
  });
  it('renders every featured project as an h3 with its links', () => {
    render(<App />);
    for (const p of FEATURED) {
      const h = screen.getByRole('heading', { level: 3, name: p.title });
      const card = h.closest('article');
      for (const l of p.links) expect(within(card).getByRole('link', { name: new RegExp(l.label) })).toHaveAttribute('href', l.href);
    }
  });
  it('filter chips narrow the featured list', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: 'Research' }));
    const visible = screen.getAllByRole('article').filter((a) => a.dataset.featured === 'true' && !a.hidden);
    expect(visible.length).toBe(FEATURED.filter((p) => p.tags.includes('Research')).length);
    await user.click(screen.getByRole('button', { name: 'All' }));
    expect(screen.getAllByRole('article').filter((a) => a.dataset.featured === 'true' && !a.hidden).length).toBe(FEATURED.length);
  });
  it('shows the open source grid from the snapshot when the API fails', async () => {
    render(<App />);
    expect(await screen.findByText(/snapshot/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /view all on github/i })).toHaveAttribute('href', PROFILE.links.github);
  });
});
```

- [ ] **Step 2: Components.** Implement per spec section 3 to 5. Key contracts used by tests:
  - `SkipLink`: `<a className="skip-link" href="#main">Skip to content</a>` rendered first in `App`.
  - `Navbar`: `<header><nav aria-label="Primary"> ... <a className="btn btn-primary btn-sm nav-resume" href={PROFILE.resume.href} download target="_blank" rel="noopener">Resume</a>`; hamburger `aria-expanded`, `aria-controls="nav-links"`; drawer `ul#nav-links`.
  - `main` has `id="main"` and `tabIndex={-1}`.
  - `SectionHeader({ id, num, title })` renders `<div className="section-header reveal"><span className="section-num">{num}</span><h2 id={`${id}-title`} className="section-title">{title}</h2><div className="section-line" /></div>`; each `<section id={id} aria-labelledby={`${id}-title`}>`.
  - `ProjectCard`: `<article className="project-card reveal" data-featured="true" hidden={!visible}>` with `<h3 className="card-title">`, `FlowDiagram rows={p.flow}`, `.card-links` with `<a className="card-link" target="_blank" rel="noopener noreferrer">` per link, or `<span className="card-link muted">Private source</span>`.
  - `Projects`: filter buttons `<button type="button" className={`filter-chip${active ? ' active' : ''}`} aria-pressed={active}>`; "More projects" list uses `<article className="more-card" data-featured="false">` with `<h3>`.
  - `FlowDiagram({ rows })`: `<div className="flow" role="img" aria-label={rows.map(r => r.map(t => t.n).join(' to ')).join('; ')}>` each row `<div className="flow-row">` tokens `<span className="flow-node">{t.n}</span>` + optional `<span className="flow-label">{t.l}</span>` and `<span className="flow-arrow" aria-hidden="true">→</span>` between nodes.
  - `OpenSource`: heading, grid of `<a className="repo-card" href={r.html_url}>` with name, description, language dot (`languageColor`), stars, `relativeTime(r.pushed_at)`; status line: "Live from GitHub" / "Cached" / "Showing snapshot from 2026-08-20 (GitHub API unavailable)"; "View all on GitHub" link.
  - `Experience`: each role `<article className="exp-card reveal">` with `<h3 className="exp-company">`.
  - `Skills`: each group `<h3 className="skill-group-title">`.
  - `Education`: two degree cards (`<h3>`), certification list, research note with repo link.
  - `Contact`: `<h2>` "Let's build something." (text "Let's build" + `<br />` + "something." inside one h2 with a space preserved via `{' '}`), buttons: mailto (text = email), LinkedIn, GitHub, Resume; `<p className="work-rights">`.
  - `Footer`: `<footer>` with build line, source link, "Updated August 2026".

- [ ] **Step 3: Run** `npx vitest run` expect all PASS with coverage >= 80 percent. **Commit** `git commit -am "feat: rebuild sections with proof links, open source grid, education, contact, a11y landmarks"`.

---

### Task 7: Resume PDF

- [ ] Read `C:\Users\Admin\.claude\skills\resume-builder\SKILL.md` and `resume-ats-check` skill, generate the generic CV from `D:\Job search\career-ops\cv.md` with role label `AI_ML_Engineer`, no JD; verify 2 pages max; copy to `public/resume/Shreeshailya_Patil_AI_ML_Engineer_CV.pdf`; record ATS score for the report. Commit `feat: add downloadable resume PDF`.

---

### Task 8: SEO, fonts, static files

**Files:** `index.html`, `public/fonts/*`, `public/og-image.png`, `public/robots.txt`, `public/sitemap.xml`, `public/404.html`

- [ ] **Step 1: Self-host fonts.** From the scratchpad, fetch Google Fonts CSS with a Chrome UA for `Syne:wght@700;800` and `JetBrains+Mono:wght@400;500;700`, download the latin woff2 files into `public/fonts/`, and write `@font-face` rules into `src/index.css` replacing the `@import`. Preload the two primary files in `index.html`.
- [ ] **Step 2: index.html head**: title `Shreeshailya Patil | AI / ML Engineer and Software Developer, Sydney`; description; `<link rel="canonical" href="https://shreepatil.is-a.dev/">`; OG (type website, url, title, description, image `https://shreepatil.is-a.dev/og-image.png`, image:width 1200, image:height 630, site_name); Twitter `summary_large_image`; `theme-color #080c10`; JSON-LD `Person` (name, url, sameAs github + linkedin, jobTitle, alumniOf UTS, address Sydney); favicon `./favicon.svg`.
- [ ] **Step 3: og-image.png** generated with the scratchpad Playwright script from an HTML card (dark background, name, tagline, domain), 1200x630.
- [ ] **Step 4: robots.txt, sitemap.xml (single URL, lastmod 2026-08-20), 404.html (brand, link to /).**
- [ ] **Step 5: Commit** `feat: seo metadata, self-hosted fonts, og image, robots and sitemap`.

---

### Task 9: CSS for new pieces and mobile fixes

**Files:** `src/index.css`

- [ ] Add: `html, body { overflow-x: clip; }`, `.skip-link` (visually hidden until focus), `:focus-visible` ring, `html.js .reveal:not(.visible)` hidden state (remove bare `.reveal` hidden rule), `@media (prefers-reduced-motion: reduce)` disabling transitions and the scanning glow, `.now-strip` with pulsing dot, `.btn-sm`, `.nav-resume`, `.card-links / .card-link`, `.filter-bar / .filter-chip`, `.flow / .flow-row / .flow-node / .flow-arrow / .flow-label` (flex, wrap, gap 6px 8px, mono 12px), `.more-grid / .more-card`, `.repo-grid / .repo-card / .lang-dot / .repo-meta / .repo-status`, `.edu-grid / .edu-card / .cert-list / .research-note`, `.work-rights`, footer styles, `.project-card { min-width: 0 }`, `.card-top` wraps on mobile (title above type tag), `.hero-name { overflow-wrap: anywhere; letter-spacing: -0.02em }` with mobile clamp `clamp(40px, 11vw, 56px)`, drawer nav `visibility: hidden` when closed and `right: 0; max-width: 80vw`, `.stack-badge` contrast raised to `--text2`, `.skills-grid` 3 columns on wide screens and 2 on medium (six groups fill evenly), `.stats-row` 3 columns on desktop, 1 column stacked on mobile.
- [ ] Commit `style: mobile overflow fixes, flow diagrams, new sections, focus states`.

---

### Task 10: Link checker, workflow, README, finalize script

**Files:** `scripts/check-links.mjs`, `.github/workflows/deploy.yml`, `README.md`, `scripts/finalize-domain.sh`

- [ ] **check-links.mjs**

```js
import { readFileSync, existsSync } from 'node:fs';
import { PROFILE } from '../src/data/profile.js';
import { FEATURED, MORE } from '../src/data/projects.js';
import { EDUCATION, RESEARCH } from '../src/data/education.js';
import { walkStrings } from '../src/lib/text.js';

const urls = new Set();
walkStrings({ PROFILE, FEATURED, MORE, EDUCATION, RESEARCH }, (s) => { if (/^https:\/\//.test(s)) urls.add(s); });
const resume = `public${PROFILE.resume.href}`;
if (!existsSync(resume)) { console.error(`missing ${resume}`); process.exit(1); }
let failed = 0;
for (const u of urls) {
  try {
    const res = await fetch(u, { method: 'GET', redirect: 'follow', headers: { 'User-Agent': 'portfolio-link-check' } });
    const ok = res.status < 400;
    console.log(`${ok ? 'ok ' : 'FAIL'} ${res.status} ${u}`);
    if (!ok) failed++;
  } catch (e) { console.log(`FAIL err ${u} ${e.message}`); failed++; }
}
process.exit(failed ? 1 : 0);
```

- [ ] **deploy.yml**

```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
  workflow_dispatch:
permissions:
  contents: read
  pages: write
  id-token: write
concurrency:
  group: pages
  cancel-in-progress: true
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22, cache: npm }
      - run: npm ci
      - run: npm test
      - run: npm run build
      - uses: actions/configure-pages@v5
      - uses: actions/upload-pages-artifact@v3
        with: { path: dist }
  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

- [ ] **finalize-domain.sh**: checks `nslookup -type=CNAME shreepatil.is-a.dev` (or `dig`) resolves; `gh api -X PUT repos/ShreePatil19/portfolio_ShreePatil19/pages -f cname=shreepatil.is-a.dev`; polls `gh api repos/.../pages --jq .https_enforced` and PUTs `https_enforced=true` once the cert is ready; appends the Netlify 301 to `netlify.toml`; `sed` the portfolio URL in `D:\Job search\career-ops\cv.md` and `config/profile.yml`; commits and pushes.
- [ ] **README.md**: what, stack, scripts, deploy, domain, content-edit guide (edit `src/data/*`).
- [ ] Commit `ci: pages deploy workflow, link checker, finalize-domain script, readme`.

---

### Task 11: Verify locally

- [ ] `npm test` (coverage >= 80), `npm run check-links`, `npm run build`, `npm run preview` on a port, scratchpad `capture.mjs` at 1440 and 390 (document width == viewport at 360/390/414), `lh.sh` on the preview URL, fix anything under target, eyeball desktop + mobile screenshots.

### Task 12: Deploy and domain

- [ ] Push `main`; `gh api -X POST repos/ShreePatil19/portfolio_ShreePatil19/pages -f build_type=workflow` (or PUT if exists); watch `gh run watch`; curl the github.io URL; capture + Lighthouse on the live URL.
- [ ] Fork `is-a-dev/register` (`gh repo fork is-a-dev/register --clone=false`), create branch `shreepatil`, add `domains/shreepatil.json`:

```json
{
    "owner": {
        "username": "ShreePatil19",
        "email": "shreeshailyap@gmail.com"
    },
    "records": {
        "CNAME": "shreepatil19.github.io"
    }
}
```

  Open the PR with the template filled (all seven boxes `[x]`, website preview = `https://shreepatil19.github.io/portfolio_ShreePatil19/`, purpose = personal portfolio).
- [ ] Push a redirect `index.html` to `ShreePatil19/ShreePatil19.github.io` pointing to the portfolio URL.
- [ ] If DNS already resolves: run `scripts/finalize-domain.sh`. Otherwise leave instructions in the report.

### Task 13: After-score and report

- [ ] Capture live site (same script), Lighthouse (same script), dispatch the same four blind reviewers with the same rubric and after-files; aggregate; write `docs/REPORT-2026-08-20.md` in the repo and a report artifact with before/after table, evidence, remaining gaps, user actions.

---

## Self-review

- Spec coverage: 3 (IA) -> Tasks 6, 9; 4.1 to 4.8 -> Tasks 3, 6, 7; 5 (design/mobile/a11y/fonts) -> Tasks 5, 8, 9; 6 (technical) -> Tasks 1, 4, 10; 7 (testing) -> Tasks 2, 4, 6, 11; 8 (deploy/domain) -> Tasks 10, 12; report -> Task 13. No gaps.
- Placeholder scan: Task 3 step 2 points at the spec for copy (the spec carries the full content); everything else is concrete.
- Type consistency: `useGithubRepos` returns `{ repos, source, loading }` with `source` in `live | cache | snapshot | loading` (Tasks 4, 6); `FlowDiagram` takes `rows` of `{ n, l? }` (Tasks 3, 6); project links are `{ label, href }` (Tasks 2, 3, 6, 10); `PROFILE.resume.href` used by Navbar, Hero, Contact, check-links.
