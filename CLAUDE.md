# CLAUDE.md

Guidance for Claude Code (and humans) working in this repo.

## What this is

Disha Gupta's personal portfolio: a routed React + TypeScript single-page app, deployed to GitHub Pages. Audience: hiring managers for senior frontend / UI architect remote roles. Tone: confident, specific, honest.

## Commands

```bash
npm install          # install deps
npm run dev          # Vite dev server (http://localhost:5173)
npm run build        # tsc -b && vite build  (must pass before every push)
npm run preview      # serve the production build
GITHUB_PAGES=true npm run build   # production build with the /portfolio/ base path
```

Node 20+ (CI uses 20). There is no test suite or linter yet; `tsc` strictness (`noUnusedLocals`, `noUnusedParameters`) is the main guard.

## Stack

React 18, TypeScript, Vite 5, React Router 6 (`BrowserRouter`, lazy-loaded pages). Plain CSS in `src/styles.css` with CSS custom properties; no UI framework. No runtime dependencies beyond React and React Router.

## Structure

```
src/
  App.tsx              routes (lazy pages), basename from Vite BASE_URL
  pages/               one file per route; thin wrappers + usePageTitle
  components/          Nav (Projects submenu), Hero, UIPlayground, Outcomes,
                       HybridFlow + Architecture (tabbed), InvestigateSim, SkillSim, ...
  sim/                 data.ts + engine.ts for the MCP simulator (fictional demo repo)
  data.ts              profile, experience, skills, architecture steps/options
  data.projects.ts     Projects menu + /projects cards
  hooks.ts             usePageTitle, useReveal, prefersReducedMotion
  styles.css           all styling; theme tokens on :root / [data-theme='light']
.github/workflows/deploy.yml   builds and deploys to GitHub Pages on push to main
```

Routes: `/`, `/about`, `/projects`, `/projects/architecture`, `/projects/agentic-ai`, `/experience`, `/skills`, `/contact`. Old `/architecture` and `/agentic-ai` redirect to the project routes.

## Deployment (GitHub Pages)

- Live at https://dishagupta2901.github.io/portfolio/ once Pages is enabled: repo **Settings → Pages → Source: GitHub Actions**. (Free Pages needs a public repo.)
- `vite.config.ts` sets `base: '/portfolio/'` only when `GITHUB_PAGES` is set; the workflow sets it. Locally the base is `/`.
- `App.tsx` derives the router `basename` from `import.meta.env.BASE_URL`. Never hard-code `/portfolio` in links; use React Router `Link`/`NavLink` with absolute in-app paths.
- The workflow copies `dist/index.html` to `dist/404.html` so deep links work on Pages (SPA fallback).
- `vercel.json` is kept for an optional Vercel deploy (rewrites all routes to `index.html`).
- Remote uses SSH (`git@github.com:dishagupta2901/portfolio.git`); commits are authored as Disha Gupta.

## Content rules (important)

- **No client or confidential names.** Never use the client project name from the architecture notes or its real module names. The hybrid-architecture and MCP content is anonymised and generic. Source material for it lives outside the repo.
- **No phone number** anywhere in the site or repo. Contact is email, LinkedIn and GitHub only. No résumé PDF download (it contains the phone number).
- **Don't foreground ASP.NET on the home page.** It is not her strongest skill; the Architecture project page may use it, the home page should say "legacy host".
- **Experience years:** the résumé says "7+ years"; do not claim 10+.
- **No fabricated metrics.** Résumé numbers only: 3 AngularJS apps, ~50% faster investigation (an *estimate*, always label it), AI-assisted Azure Boards tickets finishing 50–60% below estimates (e.g. ~8h vs 20h; always say it is against estimates, not a controlled experiment), 60% reusability, 20% faster loads, 10+ workflow buckets, 4 engineers mentored. Simulator token counts are modeled and must stay labelled "simulated".
- The MCP simulator runs on a **fictional demo repository**; file paths there are invented.

## Parked work

The personal "Beyond code · Shoonyata" section is intentionally **not in the build**. Draft files are in a git-ignored `_later/shoonyata/` folder on the author's machine (page, mandala, breathing widget, copy). To bring it back: move the files into `src/`, re-add the `shoonyata` lazy route in `App.tsx`, a nav link and a home banner. Replace the draft Journeys/Programs copy with the author's real details first, and keep the foundation as vision only (no donation asks).

## Conventions

- Accessibility is a feature: keyboard-operable controls, `aria-pressed`/`aria-expanded` on toggles, visible focus (`:focus-visible`), one `h1` per page, WCAG AA contrast, `prefers-reduced-motion` respected (animations must degrade to static).
- Simulators start only on an explicit user action (Investigate / Run); example chips only fill the input.
- Keep pages lazy-loaded; keep components small and data in `data*.ts` files.
- Run `npm run build` before committing. Commit messages: imperative, concise.
