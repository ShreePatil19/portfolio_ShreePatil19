export const GITHUB_USER = 'ShreePatil19';

// Repos that do not belong in the grid: the profile readme repo, the 2023 static site,
// and a third-party hiring take-home.
export const EXCLUDED_REPOS = ['ShreePatil19', 'ShreePatil19.github.io', 'clickedon-challenge'];

export const REPOS_URL = `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=pushed`;
export const CACHE_KEY = 'gh-repos-v1';
export const CACHE_TTL_MS = 60 * 60 * 1000;
export const SNAPSHOT_DATE = '2026-08-20';

export const filterRepos = (repos) =>
  repos.filter((r) => !r.fork && !r.archived && !r.private && !EXCLUDED_REPOS.includes(r.name));

// Featured-project repos come first (in this order), then everything else by last push.
export const PINNED_REPOS = [
  'Federated-learning-for-cross-bank-fraud-detection',
  'tradeops-console',
  'DevTrack',
  'SelecLLM',
  'cross-bank-fraud-demo',
  'Federated-Expert-Fusion-Framework-for-Cross-Bank-Fraud-Detection',
  'anthea',
];

const pinRank = (r) => {
  const i = PINNED_REPOS.indexOf(r.name);
  return i === -1 ? PINNED_REPOS.length : i;
};

export const sortRepos = (repos) =>
  [...repos].sort((a, b) => pinRank(a) - pinRank(b) || new Date(b.pushed_at) - new Date(a.pushed_at));

const plural = (n, unit) => `${n} ${unit}${n === 1 ? '' : 's'} ago`;

export function relativeTime(iso, now = new Date()) {
  const days = Math.floor((now - new Date(iso)) / 86400000);
  if (days <= 0) return 'today';
  if (days < 30) return plural(days, 'day');
  const months = Math.floor(days / 30);
  if (months < 12) return plural(months, 'month');
  return plural(Math.floor(days / 365), 'year');
}

const COLORS = {
  Python: '#3572A5',
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  'Jupyter Notebook': '#DA5B0B',
  'C++': '#f34b7d',
  C: '#555555',
  HTML: '#e34c26',
  CSS: '#663399',
  Solidity: '#AA6746',
  Go: '#00ADD8',
  Shell: '#89e051',
  Java: '#b07219',
};

export const languageColor = (lang) => COLORS[lang] || 'var(--text3)';
