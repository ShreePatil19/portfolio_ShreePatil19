# Portfolio refresh: complete, verifiable, mobile-first, on shreepatil.is-a.dev

**Owner:** Shreeshailya Patil
**Date:** 2026-08-20
**Status:** Approved (owner delegated the full build and review; no further input expected)
**Live today:** https://chipper-pavlova-3d9478.netlify.app (React 19 + Vite, last content update March 2026)
**Source:** https://github.com/ShreePatil19/portfolio_ShreePatil19 (this repo)

## 1. Goal

Make the existing portfolio a proper, complete portfolio that a Sydney recruiter or ML hiring
manager can trust in ten seconds: every role, project, degree and certification from the CV,
working Live and Code links on every project that has them, the full public GitHub footprint,
a downloadable resume, correct contact details, a real domain, and a layout that works on a
phone. Keep the existing dark terminal design language; raise its quality rather than replace it.

Success is measured, not asserted: the same blind four-perspective review panel and the same
Lighthouse runs are applied before and after. Baseline (2026-08-20): recruiter 49, ML hiring
manager 51, SEO/a11y auditor 41, design lead 46, mean 46.75; Lighthouse mobile 87/100/100/91,
desktop 92/100/100/91. Target: panel mean of 85 or higher, Lighthouse 95 or higher on every
category on both profiles.

## 2. Decisions locked

| Decision | Choice |
|---|---|
| Stack | Keep React 19 + Vite 8, plain CSS with the existing tokens. No UI framework. |
| Domain | `shreepatil.is-a.dev` via a PR to `is-a-dev/register` (CNAME to `shreepatil19.github.io`). Free, permanent. |
| Hosting | GitHub Pages from this repo, deployed by GitHub Actions on push to `main`. Netlify is no longer the primary host. |
| Old URLs | `chipper-pavlova-3d9478.netlify.app` keeps working (it rebuilds from this repo) and gets a 301 to the new domain once DNS is live. `shreepatil19.github.io` (2023 user site) redirects to the new portfolio. |
| Contact | `mailto:shreeshailyap@gmail.com` button plus LinkedIn and GitHub. No form (GitHub Pages cannot process Netlify forms and creating a third-party form account is out of scope). |
| Resume | One generic PDF generated from `D:\Job search\career-ops\cv.md` with the resume-builder skill, scored with resume-ats-check, served from `/resume/Shreeshailya_Patil_AI_ML_Engineer_CV.pdf`. |
| Copy rules | No em-dashes or en-dashes anywhere. No vendor branding such as "powered by <model>" in product copy; describe models and agents in neutral terms. No Moodle / LMS framing. Every claim must exist on the CV or in a linked repo. |
| Phone number | Not published. Email, LinkedIn, GitHub only. |
| Work rights | One subtle line in Contact: student visa with Australian work rights, 485-eligible on completing the Master's. |
| Analytics | None. |
| Tests | Vitest + Testing Library, 80 percent line coverage on `src/` excluding `main.jsx`. |

## 3. Information architecture (single page, anchored sections)

```
header/nav   SP.dev  | Projects  Experience  Open Source  Skills  Education  Contact | [Resume PDF]
#hero        eyebrow, name, role tags, bio, "Now" strip, CTAs (View Projects, Resume, Email)
stack bar    refreshed chip strip (no section number)
#projects    01  filter chips (All, AI/ML, Backend, Data, Research) + 6 featured cards + "More projects" compact list (5)
#experience  02  Fishburners, SELEC Controls, Capgemini, TCS
#open-source 03  live GitHub repo grid (API with cache and static fallback) + "View all on GitHub"
#skills      04  six groups
#education   05  UTS Master of AI, Mumbai B.E., certifications, research note
#contact     06  headline, availability line, email / LinkedIn / GitHub / Resume, work-rights line
footer       built-with line, source link, last-updated date
```

Section numbers are rendered by the section header component from the section order so they
never drift.

## 4. Content (source of truth: `D:\Job search\career-ops\cv.md`, 2026-08-19)

### 4.1 Hero
- Eyebrow: `AI / ML Engineer · Software Developer · Sydney`
- Name: `Shreeshailya Patil` (H1 with a real space between words; accessible name is the full name)
- Tags: ML Engineer, AI Engineer, Software Engineer
- Bio (4 lines max): ships production GenAI systems end to end: on-prem LLM assistants, low-latency
  RAG retrieval, agentic pipelines, MLOps with real SLOs; Master of Artificial Intelligence at UTS.
- Now strip (three items, live dot): `Master of AI @ UTS, 2026 to 2027` · `Researching federated
  fraud detection (first-author manuscript)` · `Open to internships and graduate roles in AI, ML and
  software, Sydney or remote`
- CTAs: View Projects (primary), Resume PDF (secondary, opens in new tab, download attribute),
  Email (text link)

### 4.2 Experience (order: newest first)
1. **Fishburners**, AI Intern, Sydney, Mar 2026 to Jun 2026. Four bullets: agentic content pipeline
   with five specialist sub-agents and a nine-step workflow for The Ascent Project; Stages 1 to 5 plus
   quiz content for all 39 chapters of the Year Two scale-up; Hearth Phase 4 ML recommender on the
   Next.js / Supabase platform (hybrid retrieval + collaborative filtering, LLM reasoning layer);
   single source of truth across Notion and status files. (The Moodle / LMS bullet is excluded by rule.)
2. **SELEC Controls Pvt. Ltd.**, ML Design Engineer, Navi Mumbai, Aug 2024 to Nov 2025. Six bullets
   from the CV (FAISS vector-search REST API on Docker / Kubernetes; Redis caching with ~40 percent
   latency reduction; S3 + SageMaker ingestion pipelines; air-gapped quantized LLM inference with
   LangChain / LangGraph; Prometheus / Grafana SLI / SLO; YOLO edge computer vision).
3. **Capgemini**, Software Development Intern, Airoli, Jan 2023 to Mar 2023. Four bullets from the CV.
4. **Tata Consultancy Services**, Analyst (Virtual Experience), Remote, May 2023. Three bullets.

### 4.3 Featured projects (full cards: title as H3, date, type tag, description, stats, flow diagram,
highlights, stack, Live / Code links)
1. **TradeOps Console**, 2026. Live https://tradeops-console.vercel.app, Code
   https://github.com/ShreePatil19/tradeops-console. Four production AI agents (invoice extraction,
   inbox triage, compliance pre-check, trade Q&A with RAG and inline citations); per-IP and per-day
   rate limiting on Vercel KV with fail-open semantics; structured JSON logs to Axiom with PII
   redaction and trace IDs; dual-flavour response cache; 327 tests across 28 files; strict TypeScript;
   four-check CI gate. Stats: 4 agents, 327 tests, 28 test files.
2. **DevTrack, Agentic Job Intelligence API**, 2026. Live https://dev-track.vercel.app, Code
   https://github.com/ShreePatil19/DevTrack. Node / Express API plus Python LangGraph agent
   microservice: four-node StateGraph (fetch_profile, fetch_jd, gap_analysis, talking_points) with
   circuit breaker, multi-provider LLM with normalised token tracking, inspectable per-run trace,
   Upstash Redis rate limiting, PII-redacted logging, Joi validation, Vercel + Render, CI gate.
   Stats: 4-node graph, 2 LLM providers, 2 deploy targets.
3. **Cross-Bank Fraud Detection, Federated Learning + Mixture-of-Experts**, Mar 2026 to present,
   UTS research. Code https://github.com/ShreePatil19/Federated-learning-for-cross-bank-fraud-detection,
   Demo repo https://github.com/ShreePatil19/cross-bank-fraud-demo, Paper repo
   https://github.com/ShreePatil19/Federated-Expert-Fusion-Framework-for-Cross-Bank-Fraud-Detection.
   Six FL algorithms, five datasets, three non-IID levels; DP, gradient clipping, Byzantine filtering;
   triage layer with conformal miss-rate guarantee and budgeted deferral; AUPRC over ROC-AUC at a
   0.17 percent base rate; MoE gates beat the FL family by +0.0115 AUPRC (p = 0.030); five-seed
   reproducibility with Wilcoxon tests; first author on the six-page conference manuscript; retracted a
   headline result that failed to reproduce. Stats: 6 algorithms, 5 datasets, +0.0115 AUPRC.
4. **Hearth, Funding Radar + ML Recommender (Phase 4)**, 2026, Fishburners. Live
   https://hearth.fishburners.org (source is private). Hybrid content + collaborative recommender over
   grants, accelerators and VC programs; LLM layer explains rankings, surfaces deadline conflicts and
   drafts founder nudges inside a Next.js API route; Python scrapers feed nine sources into Supabase
   with de-duplication and deadline normalisation; Sentry, Slack alerts, Recharts, Vercel. Stats:
   9 sources, hybrid model, 1 LLM reasoning layer.
5. **Selec AI, Low-Latency On-Prem LLM Inference**, Feb 2025 to Nov 2025. Code
   https://github.com/ShreePatil19/SelecLLM. Air-gapped modular agent (retrieval, inference, memory,
   fallback); FAISS index tuning cut median retrieval latency from 120 ms to 45 ms at recall above 0.9;
   vLLM with quantized GGUF models under strict latency budgets; Flask + Redis on Docker / Kubernetes;
   Prometheus / Grafana SLI / SLO. Stats: 120 to 45 ms, recall > 0.9, 0 external API calls.
6. **Organ Donation Management System, Blockchain Ledger + IPFS**, 2023, Bachelor's honours project.
   Code https://github.com/ShreePatil19/Organ-Donation-Management-System-Using-Blockchain-. OrganChain
   Solidity contract suite holding an append-only, auditable ledger of donor, recipient and hospital
   records; hospital-facing web app for registration, matching and transplant status; backend mediating
   contract calls, signing and event reads; patient documents anchored off-chain on IPFS with
   content-addressed hashes on-chain. Stats: append-only ledger, IPFS off-chain docs, honours project.

Not featured, deliberately: `career-ops` is a third-party open-source tool (santifer/career-ops) that
the owner runs a customised private instance of; presenting it as his project would be a false claim.
The public `SelecLLM` repo is a lighter open-source companion (Streamlit, LangChain, Hugging Face) of
the production Selec AI system, so its link is labelled "Companion repo", not "Code".

### 4.4 More projects (compact rows: title, one line, stack, links)
- Serverless ETL / ELT Pipeline, Sep 2024 (AWS Glue, Lambda, Step Functions, PySpark). No link.
- Event-Driven Notification System, Feb 2024 (Python, Redis / RabbitMQ, Docker, Prometheus). No link.
- anthea, gesture-controlled flowers, 2026 (Python, MediaPipe). Code https://github.com/ShreePatil19/anthea
- LUNA Desktop Assistant, 2023 (Python). Code https://github.com/ShreePatil19/LUNA-Desktop-Assistant

Dropped from the old site: "Federated Learning, Medical Imaging" (not on the CV, no repo, superseded
by the fraud-detection research).

### 4.5 Open Source
Live grid from `https://api.github.com/users/ShreePatil19/repos?per_page=100&sort=pushed`, filtered
to public, non-fork, non-archived, excluding `ShreePatil19` (profile readme) and
`ShreePatil19.github.io` (old site). Sorted by `pushed_at` desc, first 12 shown, each with name,
description, language, stars, relative "updated" date, link. Cached in `sessionStorage` for one hour.
If the fetch fails or is rate-limited, render `src/data/repos.fallback.json` (snapshot taken
2026-08-20) with a small "snapshot" note. "View all on GitHub" link always present.

### 4.6 Skills (six groups)
Languages · AI / ML · Backend and Web · Data and Databases · Cloud and DevOps · Observability and
Quality. Contents taken from the CV Technical Skills section, deduplicated.

### 4.7 Education, certifications, research
- Master of Artificial Intelligence, University of Technology Sydney, 2026 to 2027. Coursework list.
- B.E. Electronics and Computer Engineering, Fr. C. Rodrigues College of Engineering, University of
  Mumbai, 2020 to 2024, CGPA 8.49 / 10, honours project in blockchain systems.
- Google Cloud Computing Foundations (Google, 2024), four-course specialisation.
- Project Cell, ML Member, Fr. C. Rodrigues College of Engineering, Jan to Mar 2023.
- Research: first author, six-page conference manuscript on federated expert-fusion for cross-bank
  fraud detection (UTS, 2026), linked to the repo.

### 4.8 Contact
Headline "Let's build something." (with a real space). Sub-line: open to internships and graduate
roles in AI, ML and software engineering, Sydney or remote. Buttons: email, LinkedIn, GitHub, Resume.
Work-rights line in small text.

## 5. Design changes (keep the language, fix the faults)

- Mobile is a first-class target. Hard requirements at 360, 390 and 414 px wide: no horizontal
  overflow (document width equals viewport width), H1 never clipped, every card and diagram readable,
  drawer nav clipped off-screen with `visibility: hidden` when closed, tap targets at least 44 px.
- Architecture diagrams become structured data (`flow: [[node, node, ...], ...]`) rendered as
  wrapping chains of nodes and arrows instead of fixed-width ASCII in `pre`. Same look on desktop,
  wraps on mobile, no `dangerouslySetInnerHTML`.
- Reveal animation is progressive enhancement: content is visible by default; the hidden start state
  only applies when JS has marked `html.js` and the user has not requested reduced motion; a 1.5 s
  safety timer forces visibility if the observer never fires. The body "scanning" glow respects
  `prefers-reduced-motion`.
- Headings: H1 name, H2 per section, H3 per project / role / skill group / degree.
- Semantic landmarks: `header` around the nav, `main`, `footer`, `section` with `aria-labelledby`.
  Skip link to `#main`. Visible `:focus-visible` rings. Hamburger has `aria-expanded` and
  `aria-controls`. Icon-only links carry `aria-label`.
- Fonts self-hosted (Syne 700 / 800, JetBrains Mono 400 / 500 / 700, latin woff2, `font-display:
  swap`, preloaded) to remove the render-blocking Google Fonts request.
- Project cards gain a link row (Live, Code, Demo, Paper) styled as small buttons; cards without a
  public repo say "Private source" in the same row rather than silently omitting it.
- Filter chips on Projects toggle visibility by tag; "All" default; state not persisted.
- Footer: "Built with React and Vite. Deployed on GitHub Pages. Source on GitHub. Updated <date>".

## 6. Technical design

```
src/
  data/profile.js        name, tagline, email, links, now[], workRights
  data/experience.js     EXPERIENCE[]
  data/projects.js       FEATURED[], MORE[], TAGS
  data/skills.js         SKILL_GROUPS[], STACK_ITEMS[]
  data/education.js      EDUCATION[], CERTIFICATIONS[], RESEARCH[]
  data/repos.fallback.json
  hooks/useReveal.js     (existing, plus reduced-motion and safety timer)
  hooks/useActiveSection.js (existing)
  hooks/useGithubRepos.js   fetch + filter + sort + sessionStorage cache + fallback
  lib/github.js          pure helpers: filterRepos, sortRepos, relativeTime, languageColor
  components/Navbar.jsx, Hero.jsx, StackBar.jsx, SectionHeader.jsx, Projects.jsx,
             ProjectCard.jsx, FlowDiagram.jsx, Experience.jsx, OpenSource.jsx, Skills.jsx,
             Education.jsx, Contact.jsx, Footer.jsx
  App.jsx, main.jsx, index.css
public/
  resume/Shreeshailya_Patil_AI_ML_Engineer_CV.pdf
  fonts/*.woff2, og-image.png, favicon.svg, robots.txt, sitemap.xml, 404.html
scripts/
  check-links.mjs        HEAD/GET every external URL in src/data and the resume path, fail on non-2xx/3xx
  finalize-domain.sh     run once DNS for shreepatil.is-a.dev resolves: set Pages cname, enforce HTTPS,
                         add Netlify 301, update cv.md / profile.yml portfolio URL
.github/workflows/deploy.yml  test + build + deploy-pages on push to main
vite.config.js          base './', vitest config (jsdom, setup file, coverage thresholds)
```

- `vite.config.js` uses `base: './'` so the bundle works at `/portfolio_ShreePatil19/` (before the
  custom domain is attached) and at `/` (after).
- Absolute URLs in meta tags (canonical, og:url, og:image, sitemap) use `https://shreepatil.is-a.dev`.
- Build script becomes `vite build` (the leftover Vite TypeScript template files `main.ts`,
  `counter.ts`, `style.css`, `assets/*.svg`, `assets/hero.png`, `tsconfig.json` are removed).
- Error handling: GitHub fetch failures and non-200 responses fall back silently to the snapshot and
  set `source: "snapshot"`; no console noise in production. Resume link is a static file so there is
  nothing to fail at runtime.

## 7. Testing

- `src/data/__tests__/data.test.js`: every string in every data module contains no U+2014 or U+2013;
  every `href`/`url` is an absolute `https://` URL or `mailto:`; featured projects have title, period,
  description, at least three highlights, non-empty stack, at least one link or `private: true`;
  titles unique; experience periods match `^[A-Z][a-z]{2} \d{4} to ([A-Z][a-z]{2} \d{4}|present)$`.
- `src/lib/__tests__/github.test.js`: filterRepos drops forks / archived / excluded names; sortRepos by
  pushed_at desc; relativeTime boundaries.
- `src/hooks/__tests__/useGithubRepos.test.jsx`: success path (fetch mocked) renders repos and writes
  cache; cache hit skips fetch; 403 / network error returns fallback with `source: "snapshot"`.
- `src/__tests__/App.test.jsx`: landmarks present (banner, main, contentinfo), skip link first in DOM,
  every nav anchor targets an existing section id, resume link ends with `.pdf`, mailto matches
  profile email, H1 accessible name is `Shreeshailya Patil`, filter chips toggle cards.
- `scripts/check-links.mjs` run in CI before build.
- Manual / scripted visual checks: Playwright captures at 1440 and 390 px, document width equals
  viewport width at 360 / 390 / 414, Lighthouse mobile and desktop on the preview build.

## 8. Deployment and domain

1. Push to `main` triggers `.github/workflows/deploy.yml`: `npm ci`, `npm test`, `npm run build`,
   upload `dist`, deploy to Pages. Pages source is set to "GitHub Actions" via the API.
2. Site is verified at `https://shreepatil19.github.io/portfolio_ShreePatil19/`.
3. Fork `is-a-dev/register`, add `domains/shreepatil.json` with owner `ShreePatil19` and CNAME
   `shreepatil19.github.io`, open a PR with the template filled (ToS, structure, reachable, software
   related, non-commercial, contact info, website link = the github.io URL, purpose = personal
   portfolio). The owner approved this route explicitly ("do that, the first one").
4. When DNS resolves: `scripts/finalize-domain.sh` sets the Pages custom domain, enforces HTTPS, adds
   the Netlify 301, and updates the portfolio URL in `cv.md` and `config/profile.yml`.
5. `ShreePatil19.github.io` (2023 static site) gets a redirect `index.html` to the new portfolio so
   old links and the is-a.dev reviewers land on the current site.

## 9. Out of scope

Multi-page case studies, blog, light theme, contact form backend, analytics, custom paid domain,
the May 2026 liquid-glass rebuild (tracked separately in `D:\Projects\portfolio-2026`).
