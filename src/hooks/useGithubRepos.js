import { useEffect, useState } from 'react';
import fallback from '../data/repos.fallback.json';
import { CACHE_KEY, CACHE_TTL_MS, REPOS_URL, filterRepos, sortRepos } from '../lib/github';

const prepare = (list) => sortRepos(filterRepos(list));

function readCache() {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const { at, repos } = JSON.parse(raw);
    const fresh = typeof at === 'number' && Date.now() - at < CACHE_TTL_MS;
    return fresh && Array.isArray(repos) ? repos : null;
  } catch {
    return null;
  }
}

function writeCache(repos) {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), repos }));
  } catch {
    // Storage quota or private mode: caching is best-effort only.
  }
}

// Returns { repos, source, loading } where source is
// 'loading' | 'cache' | 'live' | 'snapshot'.
export function useGithubRepos() {
  const [state, setState] = useState({ repos: [], source: 'loading', loading: true });

  useEffect(() => {
    let cancelled = false;

    const cached = readCache();
    if (cached) {
      setState({ repos: prepare(cached), source: 'cache', loading: false });
      return () => {
        cancelled = true;
      };
    }

    (async () => {
      try {
        const res = await fetch(REPOS_URL, { headers: { Accept: 'application/vnd.github+json' } });
        if (!res.ok) throw new Error(`GitHub API ${res.status}`);
        const data = await res.json();
        if (!Array.isArray(data)) throw new Error('GitHub API returned a non-array payload');
        const repos = prepare(data);
        writeCache(repos);
        if (!cancelled) setState({ repos, source: 'live', loading: false });
      } catch {
        if (!cancelled) setState({ repos: prepare(fallback), source: 'snapshot', loading: false });
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  return state;
}
