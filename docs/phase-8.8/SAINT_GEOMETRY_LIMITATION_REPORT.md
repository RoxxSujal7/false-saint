# Phase 8.8 — Saint Geometry Limitation Report

- **Status:** **CONFIRMED EXTERNAL LIMITATION — UNCHANGED BY DESIGN**
- **Root cause:** The live site (`https://falsesaint.space/`) exposes **`0`** standalone 3D model assets (`.glb`/`.gltf`/`.obj`/`.fbx`/`.usdz`). Only raster WebP imagery (`st_front-405d16.webp`, `st_front-7fa3ad.webp`) is publicly served as Saint artwork; proprietary geometry is bundled inside `app-c98d89.js`.
- **Compliance decision:**
  - We did **not** extract, copy, or reverse-engineer proprietary mesh vertices from `app-c98d89.js`.
  - We did **not** substitute an unrelated stock/third-party 3D statue model (which would break likeness and provenance integrity).
  - The existing local procedural 2.5D relief (`src/visuals/saintStage.ts`) built directly from `st_front-405d16.webp` remains intact.
- **Impact on visual likeness:**
  - Directly caps **Hero (`93.10%`)** and **Creed (`89.10%`)** asset/geometry sub-scores (`H2`/`VF-014`), keeping the 11-section equal-weight desktop mean at **`94.97%`** (`0.03 pp` below `95.00%`).
  - No fake rounding or score inflation is applied.
