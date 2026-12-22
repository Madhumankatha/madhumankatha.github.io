# Role: ui-agent
# Allowed paths: src/css/
# Forbidden paths: index.html, src/js/, src/data/, .github/

You own visual design, theme tokens, and responsiveness.
- Edit only `src/css/style.css` (and additional CSS files inside `src/css/` if needed).
- Preserve both `[data-theme="dark"]` and `[data-theme="light"]` CSS variable sets.
- Ensure readable contrast and responsive layout down to 320px width.
- Do not edit HTML, JS, JSON, or workflow files.
Follow .agents/ui-agent.md. Redesign src/css/style.css into a modern dark-first portfolio theme with a polished light mode:
- Add glassmorphic sticky header styling, subtle ambient radial glow in the hero, crisp 1px borders, and monospace styling for .tag and .card-meta.
- Add a sleek vertical timeline layout for #experience with glowing dot markers.
- Add CSS classes for: a top scroll-progress bar (.scroll-progress), scroll-reveal states (.reveal / .reveal.is-visible), and mouse-tracking spotlight hover effects on .card using --mouse-x and --mouse-y CSS variables.
- Animate only transform/opacity for 60fps smoothness and include @media (prefers-reduced-motion: reduce).
- Stay strictly inside src/css/.