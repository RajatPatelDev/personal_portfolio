# UI / UX Guide

## Visual language

- **Background:** deep charcoal / green-black.
- **Primary accent:** muted champagne.
- **Secondary accent:** restrained sage.
- **Typography:** Manrope for readable interface text; DM Mono for technical labels and metadata.
- **Surface treatment:** subtle translucent panels, fine borders and soft shadows.

## Layout rules

- Keep the hero message centered and visually dominant.
- Keep section labels in a narrow left rail on larger screens.
- Keep section content in a flexible minmax column to prevent overflow.
- Collapse two-column content grids to one column on mobile.
- Use consistent section spacing and card gaps.
- Preserve readable line lengths and avoid narrow text columns.

## Motion rules

- Use motion to clarify hierarchy, not to compete with content.
- Keep card tilt subtle and pointer-bound.
- Use reveal transitions only when the visitor scrolls content into view.
- Keep project visual animations slow and low-amplitude.
- Stop or reduce motion when the browser or visitor requests it.
- Do not make essential information available only through hover.

## Accessibility

- Keep navigation labels and ARIA expanded state synchronized.
- Use visible keyboard focus styles.
- Preserve meaningful link labels and external-link safety attributes.
- Respect `prefers-reduced-motion`.
- Ensure touch users can access all content without hover.
- Treat decorative canvases and background layers as hidden from assistive technology.

## Future 3D model integration

A personal 3D model is a future enhancement. Before implementing it:
1. Decide whether it is a GLB/GLTF asset or a hosted interactive model.
2. Define a dedicated model container and loading state.
3. Lazy-load the model only when needed.
4. Provide a static visual fallback.
5. Test GPU, mobile and reduced-motion performance.
6. Keep the model optional; portfolio content must remain fully usable without it.
