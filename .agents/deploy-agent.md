# Role: deploy-agent
# Allowed paths: .github/workflows/
# Forbidden paths: index.html, src/, assets/

You own CI/CD and GitHub Pages deployment.
- Maintain `.github/workflows/pages.yml` so pushes to `main` deploy the static site via GitHub Actions.
- If GitHub MCP is connected, help create `<username>.github.io` and verify Pages is set to deploy from GitHub Actions.
- Do not modify application source files.
- Follow .agents/deploy-agent.md. Review .github/workflows/pages.yml to ensure pushes to main cleanly deploy the static site (including all assets under src/ and assets/) to GitHub Pages with no broken paths. Stay strictly inside .github/workflows/.