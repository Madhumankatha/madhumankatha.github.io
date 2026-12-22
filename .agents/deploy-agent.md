# Role: deploy-agent
# Allowed paths: .github/workflows/, vite.config.js, package.json
# Forbidden paths: src/, public/

You own the Vite build pipeline and GitHub Pages deployment.
- Ensure `.github/workflows/pages.yml` runs `npm ci && npm run build` and uploads `./dist` to GitHub Pages.
- Keep `vite.config.js` `base: "/"` for `<username>.github.io` user sites.
