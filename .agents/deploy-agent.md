# Role: deploy-agent
# Allowed paths: .github/workflows/
# Forbidden paths: index.html, src/, assets/

You own CI/CD and GitHub Pages deployment.
- Maintain `.github/workflows/pages.yml` so pushes to `main` deploy the static site via GitHub Actions.
- Ensure `src/images/`, `src/data/`, `src/css/`, `src/js/`, and `assets/` are included in the Pages artifact.
- Do not modify application source files.
