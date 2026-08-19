import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { useGithubRepos } from '../useGithubRepos';
import { CACHE_KEY } from '../../lib/github';

const api = [
  { name: 'zeta', html_url: 'https://github.com/ShreePatil19/zeta', fork: false, archived: false, private: false, pushed_at: '2026-02-01T00:00:00Z', language: 'Python', stargazers_count: 1, description: 'z' },
  { name: 'forked', html_url: 'https://github.com/ShreePatil19/forked', fork: true, archived: false, private: false, pushed_at: '2026-03-01T00:00:00Z' },
  { name: 'alpha', html_url: 'https://github.com/ShreePatil19/alpha', fork: false, archived: false, private: false, pushed_at: '2026-05-01T00:00:00Z', language: 'TypeScript', stargazers_count: 0, description: 'a' },
];

beforeEach(() => {
  sessionStorage.clear();
  vi.restoreAllMocks();
});

describe('useGithubRepos', () => {
  it('fetches, filters forks, sorts by push date and caches', async () => {
    const spy = vi.spyOn(globalThis, 'fetch').mockResolvedValue({ ok: true, json: async () => api });
    const { result } = renderHook(() => useGithubRepos());
    expect(result.current.loading).toBe(true);
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(spy).toHaveBeenCalledTimes(1);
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
    expect(result.current.repos).toHaveLength(1);
  });

  it('ignores an expired cache', async () => {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now() - 2 * 60 * 60 * 1000, repos: [api[2]] }));
    const spy = vi.spyOn(globalThis, 'fetch').mockResolvedValue({ ok: true, json: async () => api });
    const { result } = renderHook(() => useGithubRepos());
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(spy).toHaveBeenCalledTimes(1);
    expect(result.current.source).toBe('live');
  });

  it('falls back to the snapshot on a non-ok response', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({ ok: false, status: 403, json: async () => ({}) });
    const { result } = renderHook(() => useGithubRepos());
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.source).toBe('snapshot');
    expect(result.current.repos.length).toBeGreaterThan(0);
    expect(result.current.repos.some((r) => r.name === 'ShreePatil19.github.io')).toBe(false);
  });

  it('falls back to the snapshot on a network error', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('offline'));
    const { result } = renderHook(() => useGithubRepos());
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.source).toBe('snapshot');
  });

  it('survives a corrupt cache entry', async () => {
    sessionStorage.setItem(CACHE_KEY, '{not json');
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({ ok: true, json: async () => api });
    const { result } = renderHook(() => useGithubRepos());
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.source).toBe('live');
  });
});
