# Rajat Patel — Interactive Portfolio

A responsive, single-page portfolio with a centered cinematic hero, subtle interactive Three.js scene, dimensional cards and a modular front-end structure.

## Design system

- Deep charcoal surfaces with restrained champagne and warm-metal accents.
- Centered hero with pointer- and touch-responsive 3D geometry.
- Consistent full-width section layouts and responsive content grids.
- Perspective tilt interactions with pointer-following light on skill, project and experience cards.
- Scroll-triggered reveals and active navigation state as sections enter the viewport.
- Reduced-motion support and a CSS-first fallback if WebGL or the Three.js CDN is unavailable.

## Project structure

```text
personal_portfolio/
├── assets/
│   ├── css/
│   │   ├── main.css
│   │   ├── tokens.css
│   │   ├── base.css
│   │   ├── header.css
│   │   ├── hero.css
│   │   ├── sections.css
│   │   ├── cards.css
│   │   └── responsive.css
│   └── js/
│       ├── main.js
│       ├── navigation.js
│       ├── card-interactions.js
│       └── hero-scene.js
├── index.html
└── README.md
```

## JavaScript modules

- `main.js`: application entry point and module initialization.
- `navigation.js`: accessible mobile navigation and keyboard dismissal.
- `card-interactions.js`: pointer-based 3D tilt and pointer-following light for cards on fine-pointer devices.
- `scroll-effects.js`: section/card reveal animations and a lightweight page-reading progress indicator.
- `hero-scene.js`: Three.js scene, pointer/touch parallax, responsive rendering and visibility-aware animation.

## CSS modules

- `tokens.css`: color, typography, spacing and motion tokens.
- `base.css`: resets, shared utilities and global foundations.
- `header.css`: sticky header and navigation.
- `hero.css`: centered hero and canvas layering.
- `sections.css`: section grids, spacing and content hierarchy.
- `cards.css`: dimensional cards and project visuals.
- `responsive.css`: tablet, mobile and reduced-motion behavior.
- `main.css`: stylesheet entry point importing the modules above.

## Run locally

Use VS Code Live Server or any static HTTP server and open `index.html`. The Three.js module is loaded from jsDelivr; if it cannot load, the CSS hero treatment remains visible.

## Projects

- **LISA** links to its source repository. No live browser demo is advertised.
- **TraceNest** is presented as a product concept. Add a verified public repository and demo URL when available.

## Deployment

Development happens on `redesign/3d-portfolio`. Keep the production `main` branch unchanged until the redesign has been reviewed and the preview deployment is verified.
