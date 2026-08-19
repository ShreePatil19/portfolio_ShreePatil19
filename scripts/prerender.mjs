// Prerenders the app into dist/index.html so crawlers, scrapers and no-JS
// readers get the full content, and the browser paints text before React loads.
// Runs after `vite build`: builds a server bundle, renders <App />, injects the
// markup into the root element, then removes the server bundle.
import { build } from 'vite';
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const ssrOutDir = 'dist-ssr';

await build({
  configFile: 'vite.config.js',
  logLevel: 'warn',
  base: './',
  // Keep asset URLs relative in the server bundle too, so hydration sees identical attributes.
  define: { 'import.meta.env.BASE_URL': JSON.stringify('./') },
  build: {
    ssr: 'src/entry-server.jsx',
    outDir: ssrOutDir,
    emptyOutDir: true,
    rollupOptions: { output: { entryFileNames: 'entry-server.js' } },
  },
});

const { render } = await import(pathToFileURL(`${ssrOutDir}/entry-server.js`).href);
const markup = render();
if (/(src|href)="\/(shots|resume)\//.test(markup)) {
  throw new Error('prerendered markup contains root-absolute asset paths; BASE_URL must be ./');
}

const indexPath = 'dist/index.html';
let html = readFileSync(indexPath, 'utf8');
if (!html.includes('<div id="root"></div>')) {
  throw new Error('dist/index.html has no empty #root to fill');
}
html = html
  .replace('<div id="root"></div>', `<div id="root">${markup}</div>`)
  .replace('<html lang="en">', '<html lang="en" class="prerendered">');
writeFileSync(indexPath, html);
rmSync(ssrOutDir, { recursive: true, force: true });

console.log(`[prerender] injected ${markup.length} chars of static markup into ${indexPath}`);
