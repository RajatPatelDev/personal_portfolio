# Architecture

## High-level structure

The project is a static, browser-rendered front end. HTML defines content and semantic structure, CSS owns presentation and responsive behavior, and JavaScript modules progressively enhance the experience.

```text
index.html
  ├── scripts/validate-site.mjs  (static integrity checks)\n  ├── assets/css/main.css
  │     ├── command-deck.css
  │     ├── tokens.css
  │     ├── base.css
  │     ├── header.css
  │     ├── hero.css
  │     ├── sections.css
  │     ├── cards.css
  │     ├── project-scenes.css
  │     └── responsive.css
  └── assets/js/main.js
        ├── navigation.js
        ├── card-interactions.js
        ├── scroll-effects.js
        ├── hero-scene.js
        ├── project-scenes.js
        ├── command-deck.js
        ├── skills-explorer.js
        └── contact-form.js
```

## Runtime flow

1. The browser parses `index.html` and loads the CSS entry point.
2. The module script loads `main.js`.
3. `main.js` initializes navigation, card interactions, scroll effects, the hero scene and project scenes.
4. Each feature module checks whether its required elements and browser capabilities exist before attaching behavior.
5. CSS keeps the page layout and content present; JavaScript adds progressive enhancements.

## JavaScript responsibilities

### command-deck.js
Adds subtle pointer-driven depth to the CSS command island. It is disabled for reduced-motion and coarse-pointer devices; semantic project links remain ordinary anchors.

### main.js
Application entry point. Imports and starts each independent feature module and updates the footer year.

### skills-explorer.js
Filters the expertise cards by category, updates `aria-pressed`, hides non-matching cards with the native `hidden` attribute and announces the current result count. It does not assign proficiency scores or infer skill levels.

### navigation.js
Controls the mobile menu, closes it after navigation or Escape, and tracks the visible page section to set `aria-current="location"` on the matching navigation link.

### card-interactions.js
Adds pointer-based perspective rotation and pointer-following light to elements marked with `data-tilt`. Uses requestAnimationFrame to avoid applying a style update for every pointer event. The compositor hint is enabled only during an active tilt and cleared on reset. Disabled for reduced-motion preferences and devices without a fine hover pointer.

### scroll-effects.js
Uses IntersectionObserver to reveal content as it enters the viewport. It also updates the header's reading-progress custom property and scrolled state using a requestAnimationFrame-throttled scroll handler.

### hero-scene.js
Dynamically imports Three.js and builds the hero scene: wireframe polyhedra, orbital rings, particles and lighting. Pointer/touch input changes the scene's rotation and camera parallax. A ResizeObserver tracks the canvas container. Rendering pauses when the canvas is off-screen or the document is hidden. Input listeners, observers, geometries, materials and renderer resources are released on page hide. A CSS fallback remains if the module cannot load.

### contact-form.js
Handles contact form validation and asynchronous submission to a hosted Formspree endpoint. The endpoint remains a setup placeholder until the owner creates a Formspree form and inserts its form ID. No email credentials or private API keys are exposed in the static site.

### project-scenes.js
Adds pointer-driven parallax to the decorative visual layers inside project visuals marked with `data-project-scene`. It only changes CSS custom properties on the inner scene layer, uses requestAnimationFrame to coalesce pointer events, and skips initialization for reduced-motion preferences. It does not control project content or links.

## CSS responsibilities

| File | Responsibility |
| --- | --- |
| main.css | Imports the CSS modules in dependency order. |
| command-deck.css | Responsive CSS-only floating command island, project context panels and launcher dock. |
| tokens.css | Central design tokens: colors, typography, spacing, easing and shadows. |
| base.css | Reset, document defaults, shared containers, buttons, tags and focus styles. |
| header.css | Sticky header, brand, navigation, active state and reading progress line. |
| hero.css | Hero layout, canvas layering, typography, actions and scroll cue. |
| sections.css | Section layout, text hierarchy, grids, reveal transitions and layout correction. |
| contact-form.css | Responsive contact inquiry form, field states and submission feedback. |
| cards.css | Skill, project and experience cards, Skills Explorer controls, experience detail layout, 3D depth, lighting and card animations. |
| project-scenes.css | Dedicated layered 3D visuals and motion for LISA and TraceNest. |
| responsive.css | Tablet/mobile layout and reduced-motion overrides. |

## Design and implementation principles

- Keep each module focused on one responsibility.
- Keep decorative scene interactions separate from project content and navigation.
- Prefer CSS for presentation and JavaScript only for interaction/state.
- Use feature detection and graceful fallbacks.
- Respect `prefers-reduced-motion`.
- Keep external dependencies limited; Three.js is dynamically loaded only for the hero enhancement. Project-card scenes use CSS 3D transforms and do not create another WebGL renderer.
- Keep glass styling in a dedicated CSS layer with centralized tokens and a no-blur fallback; preserve native HTML interaction semantics.


## Project environments (Milestone 3)

The Projects section contains two distinct, CSS-rendered environments for LISA and TraceNest. Each visual scene is decorative; the project title, status, description and repository link remain readable in the document flow. A native HTML `details/summary` disclosure reveals the project's current direction and architecture notes without requiring a modal framework or client-side state manager. This preserves keyboard operation and a functional baseline when JavaScript is unavailable.


## Experience and Skills Intelligence (Milestone 4)

The Expertise section uses four evidence-context categories: professional experience, hands-on labs/practice, learning/exploration and personal projects. A small filter module lets visitors show one category or all categories. Filters update native `hidden` state, `aria-pressed` and a polite live result message. The Experience section expands the current infrastructure-support role into practical work areas without adding unverified dates, metrics or seniority claims.


## Quality gate (Milestone 5)

The GitHub Actions quality workflow runs a dependency-free Node.js validation script on the redesign branch and pull requests to `main`. It checks duplicate HTML IDs, local fragment targets, local asset references, CSS imports, relative JavaScript imports and safe `rel` attributes for links opening new tabs. This catches common repository integration errors but does not claim visual, browser, assistive-technology or performance certification.
