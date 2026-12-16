# Rajat Patel — 3D-inspired Portfolio

A responsive, single-page portfolio with a centered hero, restrained Three.js background, charcoal-and-champagne visual system, and project showcase.

## Preview branch

This redesign is being developed on `redesign/3d-portfolio`. The `main` branch is not changed.

## Features

- Centered hero with a subtle, progressively enhanced Three.js scene.
- CSS fallback if WebGL or the Three.js CDN is unavailable.
- Sticky navigation and accessible mobile menu.
- About, technical expertise, projects, experience and contact sections.
- Responsive layout and reduced-motion support.
- Project links open in a new tab with safe rel attributes.

## Project links

- **LISA:** links to the source repository. A live demo is not advertised because one is not currently configured.
- **TraceNest:** shown as a product concept; a public repository or live URL can be added when available.

Update the project cards in `index.html` when verified public demo or source URLs are ready.

## GitHub Pages

The existing Pages workflow deploys from `main`. This feature branch is for review and testing. To preview it publicly without replacing the production site, configure a separate Pages preview workflow or deploy the branch to a dedicated preview environment. Merge to `main` only after review.

## Local preview

Open `index.html` through a local static server (for example, VS Code Live Server). The Three.js enhancement loads from jsDelivr, while the rest of the page remains usable if that dependency is unavailable.
