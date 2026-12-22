# Portfolio & Resume (GitHub Pages)

## Folder Ownership
- `src/data/` & `assets/` → **content-agent** (`.agents/content-agent.md`)
- `src/css/` → **ui-agent** (`.agents/ui-agent.md`)
- `index.html` & `src/js/` → **frontend-agent** (`.agents/frontend-agent.md`)
- `.github/workflows/` → **deploy-agent** (`.agents/deploy-agent.md`)

## Local Preview
Because `src/js/main.js` uses `fetch()` to load JSON, run a local HTTP server instead of opening `index.html` directly:

```bash
python -m http.server 8000
```
Then open `http://localhost:8000`.

## Deploy to GitHub Pages
1. Push this repo to `<your-github-username>.github.io` on the `main` branch.
2. In GitHub **Settings → Pages**, set **Source** to **GitHub Actions**.
3. Drop your actual `resume.pdf` into `assets/resume.pdf`.

## Pre-Deploy & SEO Checklist
- [x] Profile photo placed at `src/images/profile.jpg` and wired into hero & favicon
- [x] Open Graph (`og:*`) and Twitter Card (`twitter:*`) meta tags configured in `index.html`
- [x] Canonical URL (`https://madhumankatha.github.io/`) and `theme-color` set
- [x] Social links added: LinkedIn, GitHub, X (`@t_mahendra11048`), and Google Dev (`g.dev/madhumankatha`)
- [x] Google Developer Profile & Badges section rendered from `src/data/resume.json`
- [x] Interactive Three.js 3D background, scroll parallax, 3D profile card tilt, and spotlight cards
- [x] Dark / Light theme toggle persisted in `localStorage` (`portfolio-theme`)
- [x] `@media (prefers-reduced-motion: reduce)` and responsive layout down to `320px` verified
- [ ] Test Open Graph preview after deploy using [OpenGraph.xyz](https://www.opengraph.xyz/) or LinkedIn Post Inspector
- [ ] Confirm `assets/resume.pdf` downloads cleanly on the live GitHub Pages URL
