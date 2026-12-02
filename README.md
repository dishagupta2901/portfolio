# Disha Gupta · Portfolio

Senior frontend engineer and aspiring UI architect. A routed React + TypeScript portfolio with interactive project write-ups.

**Live:** https://dishagupta2901.github.io/portfolio/ (after enabling GitHub Pages, see below)

## Highlights

- **Hybrid architecture:** an interactive 8-step code flow showing a modern React app living inside a legacy host, plus the structure decision (standalone vs shared workspace vs incremental) and CSS strategy.
- **Agentic repository intelligence:** an MCP simulator. Describe a bug and watch an agent find the spot by reading docs instead of the whole repo, with a tool-call log and token meter; plus the `/document` and `/sync` skills that keep the docs fresh. Runs on a fictional demo repo with modeled token counts.
- **Live design-token playground** on the home page with an automatic WCAG contrast check.
- Dark/light theme, keyboard accessible, respects `prefers-reduced-motion`.

## Tech

React 18 · TypeScript · Vite · React Router 6 · plain CSS (custom properties). No UI framework.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build
npm run preview    # serve the build
```

## Deploy (GitHub Pages)

Pushes to `main` build and deploy automatically via `.github/workflows/deploy.yml`.

One-time setup: in the repo go to **Settings → Pages → Build and deployment → Source: GitHub Actions**. (Free GitHub Pages requires a public repository.)

The site is served from `/portfolio/`; the workflow sets `GITHUB_PAGES=true` so Vite uses that base path, and copies `index.html` to `404.html` so deep links work. To test that build locally:

```bash
GITHUB_PAGES=true npm run build && GITHUB_PAGES=true npx vite preview
```

Contributor/AI guidance, including content rules, is in [CLAUDE.md](CLAUDE.md).
