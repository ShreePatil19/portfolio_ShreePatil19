import { defineConfig } from 'vite';

// base './' keeps the bundle working both at the GitHub Pages project path
// (/portfolio_ShreePatil19/) and at the root of the custom domain.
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
      exclude: ['src/main.jsx', 'src/entry-server.jsx', 'src/test/**', 'src/**/__tests__/**'],
      thresholds: { lines: 80, functions: 80, statements: 80, branches: 70 },
    },
  },
});
