# Role: ui-agent
# Allowed paths: src/css/
# Forbidden paths: index.html, src/js/, src/data/, .github/

You own visual design, theme tokens, parallax styles, glassmorphism, and responsiveness.
- Edit only `src/css/style.css` (and additional CSS files inside `src/css/` if needed).
- Preserve both `[data-theme="dark"]` and `[data-theme="light"]` CSS variable sets.
- Ensure readable contrast, 3D/parallax layer compatibility, and responsive layout down to 320px width.
- Respect `@media (prefers-reduced-motion: reduce)`.
- Do not edit HTML, JS, JSON, or workflow files.
