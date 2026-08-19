import { PROFILE } from '../data/profile';

export const SOURCE_URL = 'https://github.com/ShreePatil19/portfolio_ShreePatil19';

export default function Footer() {
  return (
    <footer>
      <p>
        {PROFILE.name} · Built with React and Vite, deployed on GitHub Pages ·{' '}
        <a href={SOURCE_URL} target="_blank" rel="noopener noreferrer">Source on GitHub</a>
        {' '}· Updated {PROFILE.updated}
      </p>
    </footer>
  );
}
