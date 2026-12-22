# Portfolio & Resume Starter (Antigravity Multi-Agent + GitHub Pages)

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
