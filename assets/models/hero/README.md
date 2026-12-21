# Hero island asset

The Home hero island is authored as a standalone GLB model and loaded by the Three.js hero scene.

## Generate the model

From the repository root:

```bash
python -m pip install trimesh numpy
python tools/3d/build_hero_island.py
```

The builder writes:

`assets/models/hero/floating-island.glb`

## Scene contents

- Faceted floating island with earth and grass layers
- Cabin with roof, deck, door and emissive-style window material
- Three stylized trees and small shrubs
- Segmented waterfall and lower rock
- Small explorer and cat
- Translucent upper glass hemisphere

## Integration contract

- Keep the model centred around the origin.
- The ground plane is approximately y = 0.
- The model is designed to be placed inside the existing `world` Three.js group.
- Keep the current procedural scene as a fallback until the GLB is verified in desktop, tablet and mobile browsers.
- Respect `prefers-reduced-motion`; do not require WebGL for the rest of the page.

## Optimization

The builder merges meshes by material to reduce draw calls. Before production deployment, inspect the GLB in Blender and verify transparent dome sorting, normals, scale and material appearance in the target browser.


## Deployment

The Pages workflow builds this GLB during deployment and places it in the preview site's `assets/models/hero/` directory. The binary is generated in CI rather than committed to Git, keeping the source repository lightweight. The browser loader resolves the model relative to the JavaScript module URL, so the same code works under the GitHub Pages `/personal_portfolio/preview/` path. If the model request fails, the existing procedural Three.js island remains visible.
