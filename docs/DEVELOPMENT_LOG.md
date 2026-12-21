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

## Phase 3 — Interactive 3D project environments

### Goals
- Give LISA and TraceNest distinct visual identities inside the Projects section.
- Add pointer-responsive depth without adding another WebGL renderer or heavy 3D dependency.
- Keep project descriptions and source/demo links readable and independent of the decorative scenes.

### Changes
- Replaced the simple LISA orbit graphic with a layered AI-system map: central core, orbital paths, labeled memory/reasoning/tools nodes and connectors.
- Replaced the TraceNest symbol with a digital asset-passport scene: dimensional QR-inspired cube, orbital data paths, status labels and data points.
- Added `project-scenes.js` to apply subtle pointer parallax to each scene using requestAnimationFrame.
- Added `project-scenes.css` for scene layers, depth, ambient lighting and low-amplitude animations.
- Registered the new JavaScript and CSS modules in their entry points.
- Added reduced-motion overrides and kept all project information and links outside the decorative scene layer.

### Implementation note
These are illustrative interface visualizations, not functional representations of the internal LISA or TraceNest architecture. They do not claim that the concepts shown are deployed features.

## Phase 4 — Performance and lifecycle polish

### Goals
- Reduce unnecessary compositor work on inactive cards.
- Make the hero canvas respond to its own container size.
- Ensure event listeners, observers and GPU resources are released when the page is left.
- Keep a visible CSS fallback when reduced motion is enabled.

### Changes
- Removed persistent `will-change: transform` from every card; enable it only while a card is actively tilted and clear it on pointer exit.
- Replaced the hero's global window resize handler with a `ResizeObserver` watching the canvas container.
- Added explicit reduced-motion fallback activation for the hero canvas.
- Added cleanup for visibility, pointer and touch listeners, resize/intersection observers, and all scene geometries/materials during page-hide cleanup.

### Verification still required
- Test on real desktop and mobile browsers, including touch interaction and reduced-motion settings.
- Confirm the GitHub Pages preview workflow with a successful Actions run; source commits alone do not confirm deployment.
- Inspect browser console and performance while scrolling and interacting with the hero and project cards.

## Contact form — inquiry capture

### Goals
- Let visitors send a structured work or collaboration inquiry from the portfolio.
- Keep the static GitHub Pages architecture and avoid exposing email credentials.
- Provide accessible validation and submission feedback.

### Changes
- Replaced the GitHub-only contact call to action with name, email, topic and message fields.
- Added a hidden honeypot field as a basic spam deterrent.
- Added responsive styling in `assets/css/contact-form.css`.
- Added `assets/js/contact-form.js` to submit asynchronously to Formspree and announce success/failure.
- Registered the new modules in the CSS and JavaScript entry points.

### Setup still required
- The Formspree endpoint is intentionally a placeholder (`FORM_ID_PENDING`). Create a Formspree form, verify the destination email, then replace the placeholder in `assets/js/contact-form.js` with the issued form endpoint.
- Until the endpoint is configured, the form displays a clear not-connected message and does not transmit visitor data.
- Test a real submission and confirm the notification arrives before advertising the form as live.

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


## Portfolio OS v3.0 — Milestone 1: Liquid Glass foundation

### Goals
- Establish the new obsidian, electric-turquoise and champagne design language.
- Create reusable glass surface and control primitives.
- Apply the foundation to existing navigation and primary actions without changing the page's semantic HTML or JavaScript contracts.
- Preserve fallbacks, responsive behavior and reduced-motion support.

### Changes
- Expanded `tokens.css` with semantic accent, glass surface, edge, highlight, blur, shadow, radius and focus tokens.
- Added `assets/css/glass.css` with reusable `.glass-panel`, `.glass-card`, `.glass-dock`, `.glass-chip` and `.glass-button` primitives.
- Applied the Liquid Glass treatment to the existing site header, mobile navigation, brand mark, navigation contact link and hero buttons.
- Added a backdrop-filter fallback and a reduced-transparency fallback.
- Kept native anchors and buttons as the interaction layer; no new JavaScript dependency was introduced.
- Registered the new stylesheet after responsive styles so the new design layer can intentionally override the previous visual foundation.

### Verification
- Source files and the new stylesheet were fetched back from the development branch after commit.
- Reviewed stylesheet import order and selector integration against the existing header and responsive rules.
- Browser visual, keyboard, touch and reduced-transparency testing remains required on a local browser; GitHub source verification alone is not a visual QA pass.


## Portfolio OS v3.0 — Milestone 2: Command Deck

### Goals
- Recompose the first viewport as a command deck rather than a centered text-only hero.
- Introduce a central floating 3D-inspired island, project context panels and a clear project launcher.
- Preserve the existing Three.js hero canvas as the atmospheric enhancement and keep the new island CSS-only.
- Keep the command deck responsive, keyboard accessible and useful when motion or WebGL is unavailable.

### Changes
- Added a layered CSS command island with orbital rings, floating platform, identity core and ambient lighting.
- Added concise current-focus, LISA and TraceNest context panels with project status language that does not imply unfinished work is shipped.
- Added an accessible project-launcher anchor that navigates to the existing Projects section.
- Added pointer-local parallax in `command-deck.js`, skipped for reduced-motion and coarse-pointer devices.
- Rebalanced the hero layout for a left-aligned introduction and right-side command island on wide screens; mobile uses a simplified static composition.
- Kept the visual island independent of Three.js so it remains visible when WebGL is unavailable.

### Verification
- Source-level checks: validate HTML landmark placement, JavaScript module registration, CSS import order and responsive/reduced-motion rules.
- Browser visual, keyboard, touch and WebGL-failure checks remain required before production merge.


## Portfolio OS v3.0 — Milestone 3: Project Environments

### Goals
- Give LISA and TraceNest distinct, explorable product spaces within the Projects section.
- Explain each project's purpose and product direction without presenting planned capabilities as shipped features.
- Keep the interaction accessible and lightweight within the static-site architecture.

### Changes
- Added native expandable detail panels to both project environments.
- LISA's panel describes the modular assistant direction across conversation, memory, agent and local-first storage layers.
- TraceNest's panel describes its QR asset identity, profile, maintenance timeline and status concepts.
- Added a shared visual treatment for disclosures, structured capability rows, focus states and reduced-motion behavior.
- Updated architecture and code documentation to describe the project environment interaction.

### Verification
- Source-level checks should confirm both disclosures are nested inside their respective project cards, each summary has meaningful text, and no JavaScript dependency is required for expansion.
- Browser keyboard, narrow-screen and visual checks remain required.


## Portfolio OS v3.0 — Milestone 4: Experience & Skills Intelligence

### Goals
- Make the expertise section explorable by skill domain.
- Distinguish professional experience, hands-on practice, active learning and personal-project work.
- Present the current infrastructure-support role with concrete areas of work while avoiding invented metrics, dates or proficiency scores.

### Changes
- Added a Skills Explorer with filters for all areas, infrastructure, networking/Linux, cloud/DevOps and development/AI.
- Added explicit evidence-context labels and short notes to each skill group.
- Added `skills-explorer.js` to filter cards, synchronize `aria-pressed`, and announce visible results accessibly.
- Expanded the Wipro experience card with endpoint lifecycle, device management, Windows security and IT operations focus areas.
- Added responsive styling and reduced-motion-safe filter transitions.
- Updated architecture and code documentation.

### Verification
- Source-level checks: verify all five filter controls map to four cards, default state shows all cards, and filter logic uses native hidden state plus accessible button state.
- Check that no percentage-based or unsupported proficiency scores are introduced.
- Browser keyboard, mobile layout and screen-reader announcement checks remain required.


## Portfolio OS v3.0 — Milestone 5: Final Polish & Quality Assurance

### Goals
- Add a keyboard-accessible skip link to the main content.
- Establish a repeatable static integrity check for local navigation, assets and module wiring.
- Run the same check in GitHub Actions for redesign pushes and pull requests targeting main.
- Correct repository documentation and file-tree accuracy.

### Changes
- Added a visible-on-focus skip link targeting the main landmark.
- Added `scripts/validate-site.mjs`, a dependency-free Node.js validator for duplicate IDs, local fragment links, local assets, CSS imports, JavaScript relative imports and safe external links.
- Added `.github/workflows/quality.yml` to run the validator on pushes to `redesign/3d-portfolio` and pull requests targeting `main`.
- Corrected README file-tree formatting and documented current modules and local quality-check command.
- Updated architecture and code guide documentation.

### Verification boundaries
- Automated static checks do not replace desktop/mobile browser testing, keyboard and screen-reader testing, contrast measurement, performance profiling or WebGL fallback testing.
- Preview deployment must be confirmed from the exact latest commit's GitHub Actions run and the deployed URL must be checked before merge.
- Production `main` remains untouched until explicit approval.


## Portfolio OS v3.0 — Cinematic Desktop Home

### Goals
- Rework the desktop home section around the supplied cinematic workstation reference.
- Build a procedural, interactive 3D centerpiece rather than using a flat screenshot as the background.
- Keep project and professional claims accurate, with a responsive composition for smaller screens.

### Changes
- Rebuilt the home hero with a glass navigation rail, availability/social controls, introduction, workflow markers, current-build panel, portfolio metrics and featured-project strip.
- Added a dedicated cinematic-hero.css layer while keeping existing section styles and static fallbacks.
- Replaced the abstract wireframe-only Three.js scene with a procedural floating island, glass dome, waterfall, small architecture, vegetation, orbital paths and ambient particles.
- Added accessible previous/next controls for the featured-project strip; it does not autoplay.
- Updated hero project labels and metrics to reflect current LISA and TraceNest work and the portfolio itself.
- Added responsive tablet/mobile layout rules and reduced-motion behavior.

### Verification boundaries
- GitHub source readback confirms the new files and imports are present on redesign/3d-portfolio.
- Visual browser testing, touch/keyboard interaction checks, WebGL fallback testing, mobile viewport checks and performance profiling are still required.
- No production merge or deployment is claimed; main remains untouched.
