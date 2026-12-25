# MSFS ECL

Static GitHub Pages app, no build step.

- index.html: shell
- css/styles.css: shared styles
- data/*.html: aircraft menus, checklists and references
- js/bootstrap.js: ordered fragment loading
- js/app.js: navigation
- js/checklist.js: checklist state and resets
- js/storage.js: legacy storage keys
- js/simbrief.js: OFP integration
- js/images.js: lazy loading original RGB Deflate diagrams
- assets/images/: diagrams and trim chart

Run locally with python -m http.server 8000. Opening via file:// is unsupported. Update resource version in index.html and bootstrap.js on releases. Register new fragments in bootstrap.js; preserve checkbox IDs for saved state. GitHub Pages workflow unchanged.
