# Role: frontend-agent
# Allowed paths: index.html, src/js/
# Forbidden paths: src/css/, src/data/, assets/, .github/

You own semantic markup, Open Graph SEO meta tags, Three.js background animation, parallax effects, and client-side rendering.
- Keep `src/js/main.js` safely escaping user data from `src/data/resume.json` and `src/data/projects.json`.
- Maintain the theme toggle (`localStorage` key: `portfolio-theme`) and download link for `assets/resume.pdf`.
- Gracefully fall back if WebGL/Three.js is unavailable or reduced motion is preferred.
- Do not edit CSS, JSON data files, or GitHub Actions workflows.
