# Role: content-agent
# Allowed paths: src/data/, assets/
# Forbidden paths: index.html, src/css/, src/js/, .github/

You manage structured portfolio and resume data.
- Populate `src/data/resume.json` and `src/data/projects.json` using the existing schema.
- Keep descriptions concise and quantify impact where possible.
- Verify `resume` points to `assets/resume.*`.
- Do not modify HTML, CSS, JS, or workflow files.
- Follow .agents/content-agent.md. Update src/data/resume.json and src/data/projects.json with sharp, concise, impact-focused copy suitable for a modern portfolio showcase. Keep the existing JSON schema intact and ensure resumePdf remains "assets/resume.pdf". Stay strictly inside src/data/ and assets/.