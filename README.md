# Rajat Patel — Interactive Portfolio

A responsive, single-page portfolio for IT infrastructure, cloud, technology interests and selected software projects. The interface uses a restrained charcoal-and-champagne visual system, modular front-end code and optional 3D interactions.

## Current development status

- **Phase 1 — 3D redesign foundation:** complete on this development branch.
- **Layout correction:** Expertise and Experience section grid issue corrected.
- **Phase 2 — Advanced interactions:** implemented in source, including scroll reveals, active navigation, pointer-lit 3D cards and animated project visuals.
- **Phase 3 — Interactive 3D project environments:** added distinct LISA and TraceNest visual scenes with pointer-responsive parallax, CSS 3D depth and reduced-motion support.
- **Phase 4 — Performance and lifecycle polish:** removed persistent compositor hints from inactive cards, added container-based hero resizing, improved reduced-motion fallback and cleaned up event listeners, observers and WebGL resources.
- **Contact inquiry form:** added accessible name, email, topic and message fields with a Formspree integration placeholder. Email delivery remains inactive until the owner configures a Formspree endpoint.
- **Documentation pass:** project overview, development log, architecture, code guide and UI/UX guide added. Source files now include section-level explanatory comments.
- **Preview deployment:** do not treat as live until the GitHub Actions preview workflow succeeds and the resulting URL is verified.

## Design system

- Deep charcoal / green-black surfaces with champagne and warm-metal accents.
- Manrope for interface typography and DM Mono for technical labels.
- Centered hero with pointer/touch-responsive Three.js geometry.
- Consistent section labels, content grids and responsive card layouts.
- Subtle card tilt, pointer-following light and scroll-triggered reveals.
- Reduced-motion support and CSS-first fallbacks where applicable.

## Repository structure

```text
personal_portfolio/
├── docs/
│   ├── PROJECT_OVERVIEW.md
│   ├── DEVELOPMENT_LOG.md
│   ├── ARCHITECTURE.md
│   ├── CODE_GUIDE.md
│   └── UI_UX_GUIDE.md
├── assets/
│   ├── css/
│   │   ├── main.css
│   │   ├── tokens.css\n│   │   │   ├── glass.css
│   │   ├── base.css
│   │   ├── header.css
│   │   ├── hero.css
│   │   ├── sections.css
│   │   ├── contact-form.css
│   │   ├── cards.css
│   │   └── responsive.css
│   └── js/
│       ├── main.js
│       ├── navigation.js
│       ├── card-interactions.js
│       ├── scroll-effects.js
│       └── hero-scene.js
├── index.html
└── README.md
```

## Documentation

Start here when exploring the project:

| Document | What it explains |
| --- | --- |
| [Project Overview](docs/PROJECT_OVERVIEW.md) | Purpose, design goals, page sections and scope. |
| [Development Log](docs/DEVELOPMENT_LOG.md) | What changed in each development phase and why. |
| [Architecture](docs/ARCHITECTURE.md) | Runtime flow and responsibilities of each module. |
| [Code Guide](docs/CODE_GUIDE.md) | What each HTML, CSS and JavaScript section does. |
| [UI/UX Guide](docs/UI_UX_GUIDE.md) | Visual rules, responsive behavior, motion and accessibility. |\n| [Portfolio OS v3.0 Blueprint](docs/PORTFOLIO_OS_V3_BLUEPRINT.md) | Approved product vision, homepage layout, Liquid Glass system, architecture, implementation phases and acceptance criteria. |

## JavaScript modules

- `main.js`: application entry point and feature initialization.
- `navigation.js`: accessible mobile navigation and active-section highlighting.
- `card-interactions.js`: pointer-based 3D tilt and local pointer lighting.
- `scroll-effects.js`: reveal animations and header reading-progress indicator.
- `hero-scene.js`: Three.js geometry, particles, lighting, pointer/touch parallax, render lifecycle and fallback.
- `project-scenes.js`: lightweight pointer parallax for the LISA and TraceNest project visual layers.
- `contact-form.js`: validates and submits visitor inquiries to the configured Formspree endpoint; replace `FORM_ID_PENDING` after creating the form.

## CSS modules

- `tokens.css`: global design tokens.
- `base.css`: reset, document defaults and shared utilities.
- `header.css`: sticky header, navigation and reading progress.
- `hero.css`: hero layout, canvas layers and hero typography.
- `sections.css`: section grids, headings, spacing and reveal transitions.
- `cards.css`: skill, project and experience cards, 3D lighting and card animations.
- `project-scenes.css`: layered 3D visual environments for LISA and TraceNest.
- `contact-form.css`: responsive contact form layout and field styling.
- `responsive.css`: tablet/mobile layout and reduced-motion overrides.
- `main.css`: imports all CSS modules in cascade order.

## Code commenting convention

Each source file includes a short responsibility header or section comments. Comments describe logical blocks and non-obvious behavior rather than restating every property or line. When adding a feature, update the relevant code comments and the documentation in `docs/`.

## Run locally

1. Clone the repository and switch to the development branch:
   ```bash
   git clone https://github.com/RajatPatelDev/personal_portfolio.git
   cd personal_portfolio
   git switch redesign/3d-portfolio
   ```
2. Open the folder in VS Code.
3. Run `index.html` using the Live Server extension or another local static HTTP server.
4. The Three.js hero enhancement loads from jsDelivr. Internet access is required for that module; the rest of the static page should remain available if the module cannot load.

## Project links and status

- **LISA:** links to its source repository. No live browser demo is currently advertised.
- **TraceNest:** presented as a product concept. Add a verified public repository and demo URL when available.

## Branch and deployment

Active development is on `redesign/3d-portfolio`. Keep the production `main` branch unchanged until the redesign has been reviewed and preview deployment is verified. A successful source commit is not proof that GitHub Pages deployment succeeded.
