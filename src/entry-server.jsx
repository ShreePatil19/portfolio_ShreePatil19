import { renderToString } from 'react-dom/server';
import App from './App.jsx';

// Used by scripts/prerender.mjs to produce static HTML for the root element.
export function render() {
  return renderToString(<App />);
}
