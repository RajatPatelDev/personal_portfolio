# Development Log

This document records meaningful design and implementation changes on the `redesign/3d-portfolio` branch.

## Phase 1 — 3D redesign foundation

### Goals
- Replace the older portfolio presentation with a cleaner, premium visual direction.
- Establish a centered hero and clear content sections.
- Add an interactive 3D background and perspective card interactions.
- Separate front-end responsibilities into modules.

### Changes
- Created a dark charcoal and champagne visual system.
- Built the hero with Three.js geometry, orbital rings, particles and pointer/touch parallax.
- Split JavaScript into navigation, card interactions, hero scene and application entry point modules.
- Split CSS into tokens, base, header, hero, sections, cards and responsive modules.
- Added mobile navigation and reduced-motion behavior.
- Added the first version of project and experience cards.

### Layout correction
- Fixed the Expertise and Experience sections after nested section shells were constrained by the outer grid.
- Moved the two-column label/content grid onto the inner section shell for those sections.
- Added responsive behavior to collapse the layout on narrow screens.

## Phase 2 — Advanced interactions

### Goals
- Make section transitions more polished.
- Improve navigation feedback.
- Add richer depth and lighting to cards.
- Keep animations efficient and accessible.

### Changes
- Added `scroll-effects.js` for scroll-triggered reveal effects.
- Added a scroll progress indicator to the sticky header.
- Added active section state to navigation using IntersectionObserver.
- Improved card tilt updates with requestAnimationFrame scheduling.
- Added pointer-following light coordinates to 3D cards.
- Added orbital motion, breathing rings and floating project symbols to LISA and TraceNest visuals.
- Added reduced-motion overrides for decorative animations.

## Documentation standard

For each future phase:
1. Record the objective and user-visible changes here.
2. Update the architecture and code guide if responsibilities or file structure change.
3. Add section comments to code files when new logical blocks are introduced.
4. Update the README when setup, structure or deployment behavior changes.
5. Record known limitations and deployment status accurately.

## Known limitations / follow-up

- The GitHub Pages preview workflow has previously reported failures. A successful deployment must be confirmed in Actions before calling the preview live.
- Three.js is loaded from jsDelivr, so the interactive hero requires network access to that CDN.
- Verify keyboard navigation, touch behavior, mobile layout, WebGL fallback and reduced-motion behavior during browser testing.
- The future personal 3D model integration point has not yet been implemented.
