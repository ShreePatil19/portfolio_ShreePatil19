import { useReveal } from '../hooks/useReveal';
import SectionHeader from './SectionHeader';
import { useGithubRepos } from '../hooks/useGithubRepos';
import { languageColor, relativeTime, SNAPSHOT_DATE } from '../lib/github';
import { PROFILE } from '../data/profile';

const MAX_REPOS = 9;

const STATUS = {
  loading: 'Loading repositories from GitHub',
  live: 'Live from the GitHub API',
  cache: 'From the GitHub API (cached this session)',
  snapshot: `Showing a snapshot from ${SNAPSHOT_DATE} (GitHub API unavailable or rate-limited)`,
};

function RepoCard({ repo }) {
  return (
    <li className="repo-card">
      <a
        href={repo.html_url}
        target="_blank"
        rel="noopener noreferrer"
        className="repo-link"
        aria-label={`${repo.name}. ${repo.description || 'No description yet'}. ${repo.language ? `${repo.language}, ` : ''}updated ${relativeTime(repo.pushed_at)}`}
      >
        <span className="repo-name">{repo.name}</span>
        <span className="repo-desc">{repo.description || 'No description yet.'}</span>
        <span className="repo-meta">
          {repo.language && (
            <span className="repo-lang">
              <span className="lang-dot" style={{ background: languageColor(repo.language) }} aria-hidden="true" />
              {repo.language}
            </span>
          )}
          {repo.stargazers_count > 0 && <span className="repo-stars">★ {repo.stargazers_count}</span>}
          <span className="repo-updated">Updated {relativeTime(repo.pushed_at)}</span>
        </span>
      </a>
    </li>
  );
}

export default function OpenSource({ num }) {
  const { repos, source, loading } = useGithubRepos();
  const gridRef = useReveal();
  const shown = repos.slice(0, MAX_REPOS);

  return (
    <section id="open-source" aria-labelledby="open-source-title">
      <SectionHeader id="open-source" num={num} title="Open Source" />
      <div className="repo-intro reveal" ref={gridRef}>
        <p className="repo-lede">
          Public repositories, newest push first. Research code, agent systems, undergraduate hardware
          projects and this site.
        </p>
        <p className="repo-status" aria-live="polite">{STATUS[source]}</p>
      </div>

      {loading ? (
        <p className="repo-loading">Fetching repositories...</p>
      ) : (
        <ul className="repo-grid" aria-label="GitHub repositories">
          {shown.map((repo) => (
            <RepoCard key={repo.name} repo={repo} />
          ))}
        </ul>
      )}

      <div className="repo-more">
        <a className="btn btn-secondary" href={PROFILE.links.github} target="_blank" rel="noopener noreferrer">
          View all on GitHub
        </a>
      </div>
    </section>
  );
}
