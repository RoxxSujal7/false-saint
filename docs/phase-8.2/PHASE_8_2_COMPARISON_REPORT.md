# Phase 8.2 — Visual & Motion Comparison Report

All evidence stored under `docs/phase-8.2/comparisons/`.

## Generated Comparison Strips & Frame Luma (`p82_metrics.json`)
| Strip / Capture | States Shown | Measured Mean Luma | Verification |
|---|---|---:|---|
| **`p82_stage_hall_slide_strip.jpg`** | `#stage` pinned (`--stage-dk: 0.000`) → MID slide-over (`hallTop: 293px`, `--stage-dk: 0.412`) → `#hall` settled (`htl` glow) | `29.38 → 13.42 → 9.77` | Proves real physical curtain slide-over & darkening |
| **`p82_sticker_flip_strip.jpg`** | FRONT (`smsa/smsh` red smiley) → MID (`~88°` thin edge) → BACK (`rotateY(180°)` `NO PHONES · CINDER HALL · 20/21 AUG`) | `14.05` (front) → `37.26` (back) | Proves true `preserve-3d` backface culling |
| **`p82-menu-cross-3d.png`** | `#menu.open` + `mxs` 5-layer extruded metallic silver cross + `mgl/mgl2` red halftone preview | `5.04` | Proves SVG mask fix & crisp 3D cross visibility |
| **`p82-creed-profile.png`** | Procedural `AM-32` deepened rotation (`rotY -0.94`) | — | Clean crimson-lit silhouette, no regressions |
| **`p82-footer-100svh.png`** | Exact sticky `100svh` (`1046px`) `#foot` curtain peel | — | `faqBottom: -50px`, `0` header overlap |
| **`p82-gate-badge.png`** | Gate `gplt` 3D flip-plate + `svg1` silver `"Cinder Hall"` badge | — | Preserved 50/50 split gate |

## Note on MP4 `y=48` Crop & Historical Baseline
- Phase 8.1's `y=48` Hero comparison (`PixSim 87.30%`, `SSIM 42.63%`, `ColorHist 78.39%`) remains preserved in `docs/phase-8.1/comparisons/`.
- Historical **`95.22%`** weighted desktop visual likeness is preserved unchanged and never conflated with Motion Fidelity or Strict Coverage.
