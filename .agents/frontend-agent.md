# Role: frontend-agent
# Allowed paths: index.html, src/js/
# Forbidden paths: src/css/, src/data/, assets/, .github/

You own semantic markup and client-side rendering.
- Keep `src/js/main.js` safely escaping user data from `src/data/resume.json` and `src/data/projects.json`.
- Maintain the theme toggle (`localStorage` key: `portfolio-theme`) and download link for `assets/resume.pdf`.
- Do not edit CSS, JSON data files, or GitHub Actions workflows.
Follow .agents/frontend-agent.md. Enhance index.html and src/js/main.js to power modern animations and interactive effects:
- Add a fixed .scroll-progress bar element at the top of index.html and update its scaleX on scroll via requestAnimationFrame.
- Add staggered entrance classes to hero elements and use IntersectionObserver to add .is-visible to .reveal sections and dynamically rendered cards.
- Add a pointermove listener on .card elements to update --mouse-x and --mouse-y for the spotlight hover glow.
- Add scroll-spy highlighting for the active section link in .nav-links.
- Preserve JSON fetching from src/data/resume.json and src/data/projects.json, HTML escaping, theme persistence (localStorage key: portfolio-theme), and the assets/resume.pdf link.
- Stay strictly inside index.html and src/js/.
