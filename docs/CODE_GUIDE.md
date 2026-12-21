# Code Guide

This guide explains what each source file and its major code sections do. Keep it synchronized with code changes.

## HTML

### `index.html`
- **Document metadata:** character encoding, viewport, theme color, SEO description and social sharing metadata.
- **Font and asset loading:** loads Manrope, DM Mono, the CSS entry point and JavaScript module entry point.
- **Ambient background:** decorative background glows that do not participate in interaction.
- **Site header:** brand, accessible mobile-menu button and primary navigation.
- **Hero section:** introductory copy, Three.js canvas, primary calls to action and scroll cue.
- **About section:** short professional introduction and learning direction.
- **Technical expertise section:** filterable skill-area cards with explicit evidence-context labels.
- **Selected projects section:** LISA and TraceNest project summaries, technologies, honest status labels and native expandable project-environment details.
- **Experience section:** current IT infrastructure support experience.
- **Contact section:** inquiry form for name, email, topic and message, with a honeypot field and accessible submission status.
- **Footer:** brand, copyright year placeholder and back-to-top link.

## JavaScript

### `assets/js/command-deck.js`
- **Capability checks:** skips pointer depth for reduced-motion and coarse-pointer visitors.
- **Deck discovery:** attaches to the decorative command island only when present.
- **Pointer response:** maps local pointer position to small CSS custom-property offsets on the island layer.
- **Frame scheduling:** coalesces pointer movement with requestAnimationFrame and resets on pointer exit.

### `assets/js/main.js`
- **Imports:** brings in each independent feature initializer.
- **Footer year:** writes the current year into the footer.
- **Application initialization:** starts navigation, card interactions, scroll effects and the hero scene.

### `assets/js/navigation.js`
- **Section registry:** lists the page sections that can activate a navigation link.
- **Element lookup and guard:** finds the menu button and navigation container.
- **Menu state:** synchronizes the mobile menu class and accessible ARIA attributes.
- **Menu events:** toggles the menu, closes it after link selection and supports Escape.
- **Active-section observer:** watches page sections and marks the corresponding navigation link with `aria-current="location"`.

### `assets/js/card-interactions.js`
- **Capability checks:** respects reduced-motion and fine-pointer preferences.
- **Card selection:** finds elements marked with `data-tilt`.
- **Pointer painting:** converts pointer position into normalized coordinates and perspective rotation.
- **Compositor hint:** enables `will-change` only during active tilt and clears it on reset to avoid promoting every card permanently.
- **Frame scheduling:** uses requestAnimationFrame to coalesce pointer updates.
- **Reset behavior:** removes transforms and lighting state when the pointer leaves or is cancelled.

### `assets/js/scroll-effects.js`
- **Motion preference:** checks whether the visitor requests reduced motion.
- **Reveal target selection:** identifies labels, section content, cards and contact content.
- **Intersection observer:** adds the visible state once each target enters the viewport.
- **Stagger timing:** adds a small delay to skill and project cards.
- **Reading progress:** calculates page scroll progress and writes it to the header custom property.
- **Scroll scheduling:** uses requestAnimationFrame and passive listeners to limit work during scrolling.

### `assets/js/contact-form.js`
- **Endpoint configuration:** holds the public Formspree form endpoint placeholder; replace it with the form ID from the owner's Formspree dashboard.
- **Form lookup:** finds the contact form and its accessible status message.
- **Validation:** relies on native required, email, and length constraints before submission.
- **Submission:** sends `FormData` to Formspree using fetch and requests a JSON response.
- **Feedback:** announces success or failure through the live status region and resets the form only after a successful response.
- **Spam mitigation:** pairs with the visually hidden honeypot field in the HTML.

### `assets/js/project-scenes.js`
- **Motion preference:** skips scene interaction when reduced motion is requested.
- **Scene discovery:** selects only project visuals explicitly marked with `data-project-scene`.
- **Layer lookup:** finds the inner visual layer so pointer transforms do not affect the card's content layout.
- **Pointer mapping:** converts the pointer position within the visual into small X/Y rotation angles.
- **Frame scheduling:** uses requestAnimationFrame to coalesce rapid pointer events.
- **Reset behavior:** returns the scene to its neutral orientation on pointer leave/cancel.

### `assets/js/hero-scene.js`
- **Dependency and preference setup:** identifies the Three.js module URL and reduced-motion preference.
- **Canvas and renderer setup:** checks the hero canvas and configures a low-power transparent WebGL renderer.
- **Core geometry:** creates outer and inner wireframe icosahedra.
- **Orbital system:** creates two torus rings around the central geometry.
- **Particle field:** creates a lightweight point cloud for depth.
- **Lighting:** adds ambient, warm and cool point lights.
- **Responsive resize:** uses ResizeObserver on the canvas container to adjust renderer size, camera aspect and object scale.
- **Pointer/touch input:** maps input coordinates to target parallax values.
- **Visibility observer:** pauses rendering while the canvas is outside the viewport.
- **Animation loop:** eases pointer movement and rotates scene objects before rendering.
- **Lifecycle cleanup:** stops animation, disconnects observers, removes input/visibility listeners and disposes scene geometries/materials and renderer on page hide.
- **Reduced-motion fallback:** leaves the CSS hero treatment active when animation is disabled by preference.
- **Fallback handling:** logs a warning and retains CSS decoration if Three.js cannot load.

## CSS

### `assets/css/contact-form.css`
- Responsive two-column contact layout that stacks on tablets and phones.
- Styled labels, inputs, select, textarea, focus states and submission feedback.
- Hidden honeypot field and disabled/loading submit-button state.

### `assets/css/command-deck.css`
- Builds the CSS-only floating glass island, orbital environment, layered platform and central identity core.
- Positions the current-focus panel and LISA/TraceNest project context tiles.
- Includes a semantic project-launcher link, mobile simplification and reduced-motion static composition.

### `assets/css/main.css`
Imports the CSS modules in cascade order. Add new CSS modules here rather than linking each one separately in HTML.

### `assets/css/tokens.css`
Defines semantic color roles, electric-turquoise and champagne accents, Liquid Glass surface/edge/highlight/blur/shadow/radius tokens, typography, layout, easing and focus-ring variables under `:root`.

### `assets/css/glass.css`
- Defines reusable `.glass-panel`, `.glass-card`, `.glass-dock`, `.glass-chip` and `.glass-button` visual primitives.
- Applies Liquid Glass styling to the existing site header, brand mark, navigation contact link, mobile menu and hero buttons.
- Provides a fallback when backdrop filtering is unavailable and a reduced-transparency mode.
- Keeps all interaction semantics on native HTML elements; it adds no JavaScript behavior.

### `assets/css/base.css`
- Reset and box sizing.
- Page defaults, smooth scrolling and selection color.
- Ambient background decorations and shared section container.
- Shared typography, buttons, tags, links and keyboard focus styling.

### `assets/css/header.css`
- Sticky blurred header and brand.
- Desktop navigation and mobile-menu button base styles.
- Active navigation link styling.
- Scroll-progress line and scrolled-header background.

### `assets/css/hero.css`
- Hero sizing and centered content layout.
- Three.js canvas and CSS background layers.
- Intro typography, actions, location note and scroll cue.

### `assets/css/sections.css`
- Shared section label/content grid.
- About and project heading/copy layout.
- Expertise and experience inner-shell grid correction.
- Scroll-reveal transition states.

### `assets/css/cards.css`
- Expertise, project and experience card foundations.
- Skill-card layout and technology tags.
- Project visual scenes for LISA and TraceNest.
- Experience card layout.
- Pointer-following light layer.
- Decorative orbital, breathing and floating keyframes.

### `assets/css/project-scenes.css`
- **Scene layer:** establishes the independent 3D transform layer inside each project visual.
- **LISA environment:** styles the AI core, orbital rings, system nodes and connecting paths.
- **TraceNest environment:** styles the asset-passport cube, data orbits, labels and data points.
- **Ambient motion:** animates orbital paths and gently floating cores.
- **Responsive sizing:** adjusts labels and orbit dimensions for narrow screens.
- **Reduced-motion fallback:** disables decorative scene animations and transitions when requested.

### `assets/css/responsive.css`
- Tablet spacing and grid changes.
- Mobile navigation, single-column cards and section layout.
- Reduced-motion overrides for transitions and decorative animations.

## Commenting convention

Use short comments to label logical blocks, not to repeat every CSS property or JavaScript statement. Explain *why* a non-obvious calculation or browser API is used. Update this guide when a module's responsibility changes.


### Project environment disclosures
- Each project card includes a native `details/summary` disclosure for deeper product context.
- LISA's panel outlines its modular assistant direction: conversation, memory, agent and storage layers.
- TraceNest's panel outlines the QR asset identity, profile, maintenance timeline and status concept.
- The content is explicitly labeled as direction/concept where features are not yet implemented or deployed.
- The disclosure remains keyboard accessible and works without JavaScript; CSS only enhances its presentation.


### `assets/js/skills-explorer.js`
- **Explorer lookup:** finds the filter controls, skill cards and live result region.
- **Category filtering:** toggles each card's native `hidden` property while preserving document order.
- **Accessible state:** synchronizes `aria-pressed` and the active visual class on each filter.
- **Live feedback:** announces the number and category of visible skill areas.
- **No proficiency claims:** the module filters evidence-context categories; it does not calculate or display skill ratings.

### Experience and Skills Intelligence styles
- `assets/css/cards.css` styles category filters, evidence-context labels, skill notes and the practical-work grid in the current-role card.
- `assets/css/responsive.css` stacks the filter and experience detail layout on narrow screens.


### `scripts/validate-site.mjs`
- Reads the static HTML entry point and checks duplicate IDs and missing local fragment targets.
- Verifies local asset references, CSS imports and relative JavaScript module imports.
- Checks that external links using `target="_blank"` also include `rel="noopener"`.
- Uses Node.js built-ins only; no runtime dependency is added to the deployed site.
