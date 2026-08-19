import { describe, it, expect } from 'vitest';
import { filterRepos, sortRepos, relativeTime, languageColor, EXCLUDED_REPOS, PINNED_REPOS } from '../github';

const mk = (o) => ({ fork: false, archived: false, private: false, pushed_at: '2026-01-01T00:00:00Z', ...o });

describe('filterRepos', () => {
  it('drops forks, archived, private and excluded names', () => {
    const repos = [
      mk({ name: 'a' }),
      mk({ name: 'b', fork: true }),
      mk({ name: 'c', archived: true }),
      mk({ name: 'd', private: true }),
      mk({ name: EXCLUDED_REPOS[0] }),
      mk({ name: EXCLUDED_REPOS[1] }),
    ];
    expect(filterRepos(repos).map((r) => r.name)).toEqual(['a']);
  });
});

describe('sortRepos', () => {
  it('sorts by pushed_at descending without mutating input', () => {
    const input = [
      mk({ name: 'old', pushed_at: '2025-01-01T00:00:00Z' }),
      mk({ name: 'new', pushed_at: '2026-06-01T00:00:00Z' }),
      mk({ name: 'mid', pushed_at: '2026-01-01T00:00:00Z' }),
    ];
    const out = sortRepos(input);
    expect(out.map((r) => r.name)).toEqual(['new', 'mid', 'old']);
    expect(input[0].name).toBe('old');
  });
});

describe('sortRepos pinning', () => {
  it('puts pinned repos first in pinned order, then the rest by push date', () => {
    const input = [
      mk({ name: 'zzz-new', pushed_at: '2026-08-01T00:00:00Z' }),
      mk({ name: PINNED_REPOS[1], pushed_at: '2025-01-01T00:00:00Z' }),
      mk({ name: 'aaa-old', pushed_at: '2024-01-01T00:00:00Z' }),
      mk({ name: PINNED_REPOS[0], pushed_at: '2023-01-01T00:00:00Z' }),
    ];
    expect(sortRepos(input).map((r) => r.name)).toEqual([PINNED_REPOS[0], PINNED_REPOS[1], 'zzz-new', 'aaa-old']);
  });
});

describe('relativeTime', () => {
  const now = new Date('2026-08-20T00:00:00Z');
  it('formats today, days, months and years', () => {
    expect(relativeTime('2026-08-20T00:00:00Z', now)).toBe('today');
    expect(relativeTime('2026-08-19T00:00:00Z', now)).toBe('1 day ago');
    expect(relativeTime('2026-08-10T00:00:00Z', now)).toBe('10 days ago');
    expect(relativeTime('2026-07-19T00:00:00Z', now)).toBe('1 month ago');
    expect(relativeTime('2026-06-20T00:00:00Z', now)).toBe('2 months ago');
    expect(relativeTime('2025-08-01T00:00:00Z', now)).toBe('1 year ago');
    expect(relativeTime('2023-07-16T00:00:00Z', now)).toBe('3 years ago');
  });
});

describe('languageColor', () => {
  it('maps known languages and falls back', () => {
    expect(languageColor('Python')).toMatch(/^#/);
    expect(languageColor('TypeScript')).toMatch(/^#/);
    expect(languageColor('Klingon')).toBe('var(--text3)');
    expect(languageColor(null)).toBe('var(--text3)');
  });
});
