# UI / UX Guide — Portfolio OS v3.0

## Visual identity

Portfolio OS uses a cinematic, dark Liquid Glass visual language:
- **Base:** obsidian / near-black.
- **Primary accent:** electric turquoise.
- **Secondary accent:** muted champagne.
- **Typography:** Manrope for interface text and DM Mono for technical labels.
- **Surfaces:** translucent dark glass, fine edge highlights, restrained blur and layered depth.

The visual system should feel premium and distinctive without reducing readability. The central 3D environment is the visual anchor; the interface around it should remain calm and legible.

## Liquid Glass principles

- Apply glass treatment to purposeful controls and panels, not every surface.
- Use enough surface tint and border contrast to keep text readable over moving backgrounds.
- Use blur, saturation, inner highlights and shadow as progressive enhancement.
- Provide a readable fallback when backdrop-filter is unavailable.
- Keep the strongest glow for the active object or selected control.
- Avoid large translucent text areas over high-detail scenes.

Reusable visual primitives:
- `.glass-panel`
- `.glass-dock`
- `.glass-button`
- `.glass-chip`
- `.glass-card`
- `.focus-ring`

Native links, buttons and form controls own interaction semantics; visual classes do not replace semantic elements.

## Homepage layout

The first viewport is the Command Deck:
1. Brand and compact section navigation.
2. Hero introduction with accurate professional descriptor and clear actions.
3. Central floating glass habitat / orbital island 3D scene.
4. Small context panels for current projects or focus, populated only with verified information.
5. Project launcher for selected work.
6. Scroll cue to the rest of the portfolio.

Below the fold, preserve the About, Expertise, Projects, Experience and Contact sections as semantic, deep-linkable page sections.

## Layout rules

- Give the hero scene space without allowing it to obscure the introduction or actions.
- Keep text line lengths readable and section widths consistent.
- Use a desktop dock/rail only when there is sufficient width.
- Reflow navigation and panels on tablet; use a compact menu and single-column layout on mobile.
- Reserve dimensions for canvas and media to prevent layout shifts.
- Ensure project information remains visible even when decorative scenes fail.

## Motion rules

- Use ambient motion to establish atmosphere, not to compete with content.
- Keep parallax low-amplitude and pointer-driven only on capable devices.
- Use transitions to communicate active, selected, opened and closed states.
- Stop rendering when scenes are off-screen or the document is hidden.
- Respect `prefers-reduced-motion`; provide static scene compositions and disable continuous animation.
- Never make information or actions available only on hover.

## Accessibility

- Use semantic landmarks and ordered heading levels.
- Provide visible keyboard focus and sufficient contrast on actual glass backgrounds.
- Keep navigation, project details and dialogs keyboard-operable.
- Restore focus when an overlay closes; support Escape.
- Ensure touch users can access all content without hover.
- Mark decorative canvases and graphics as hidden from assistive technology.
- Provide text equivalents for informative visual content.
- Maintain readable fallback content if WebGL or external assets fail.

## Performance and graceful degradation

- Load Three.js dynamically and keep it isolated to the hero scene.
- Avoid separate WebGL renderers for project cards; use CSS 3D or a shared scene.
- Cap pixel ratio, pause off-screen rendering and dispose resources/listeners.
- Lazy-load non-critical models and media.
- Provide static CSS/image fallbacks for all decorative scenes.
- Test slow network, WebGL failure, reduced motion, touch and narrow viewports.
