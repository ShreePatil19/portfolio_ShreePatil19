# Shreeshailya Patil, portfolio

Personal portfolio of Shreeshailya Patil, AI / ML engineer and software developer in Sydney.

- Live: https://shreepatil.is-a.dev (GitHub Pages; legacy URL https://chipper-pavlova-3d9478.netlify.app redirects)
- Stack: React 19, Vite 8, plain CSS, Vitest + Testing Library
- Content is data, not markup: edit `src/data/*` and the page updates

## Run it

```bash
npm install
npm run dev          # local dev server
npm test             # unit + component tests with coverage (80 percent threshold)
npm run check-links  # every external URL in the content layer must return < 400
npm run build        # production build to dist/
npm run preview      # serve dist/
```

## Where things live

| Path | What |
|---|---|
| `src/data/profile.js` | name, tagline, email, links, resume path, "now" strip, work-rights line |
| `src/data/experience.js` | roles, newest first |
| `src/data/projects.js` | `FEATURED` (full cards with stats, flow diagram, links) and `MORE` (compact rows) |
| `src/data/skills.js` | skill groups and the stack bar |
| `src/data/education.js` | degrees, certifications, research |
| `src/data/repos.fallback.json` | snapshot of public repos, used when the GitHub API is unavailable |
| `src/hooks/useGithubRepos.js` | live repo grid: GitHub API, one-hour session cache, snapshot fallback |
| `public/resume/` | the downloadable resume PDF (generated from the CV source with the resume-builder skill) |
| `public/fonts/` | self-hosted Syne and JetBrains Mono (variable, latin subset) |
| `scripts/check-links.mjs` | link checker used locally and in CI |
| `scripts/finalize-domain.sh` | one-shot script to attach the custom domain once the is-a.dev PR is merged |
| `docs/superpowers/` | design spec and implementation plan for the August 2026 refresh |

## Content rules

- No em-dashes or en-dashes anywhere (tests enforce this on the data layer).
- Every claim must exist on the CV or in a linked repository. Work projects without public code say so on the card.
- Dates use "Mar 2026 to Jun 2026", never "Present" for a role that has ended.

## Deploy

Every push to `main` runs tests, builds, and deploys to GitHub Pages through `.github/workflows/deploy.yml`.
The Vite `base` is `./`, so the same build works at the project path and at the custom domain root.

## Domain

`shreepatil.is-a.dev` is registered through [is-a.dev](https://github.com/is-a-dev/register) (PR merged
2026-08-20) and points at `shreepatil19.github.io`. It is attached to GitHub Pages as the custom domain with
HTTPS enforced; the legacy Netlify URL and the old `shreepatil19.github.io` user page both redirect here.
