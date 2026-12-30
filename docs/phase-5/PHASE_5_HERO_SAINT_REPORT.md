# Phase 5A — Hero & Saint Reconstruction Report

- **Files Modified:** `src/visuals/saintStage.ts`, `src/styles/main.css`
- **Commit:** `3c0700a8f09989103e68394509a10e8006c004ae`
- **Measured Desktop Improvement:** `71% → 88%` (`+17 pp`; **`SSIM` more than doubled `23.3% → 50.4%`, `ColorHist 44.6% → 71.8%`**)

## Changes Implemented
1. **Radial crimson/burgundy Hero halo behind wordmark:** Placed `radial-gradient(ellipse 68% 62% at 52% 48%, #420816 0%, #190208 56%, #000 100%)` on `.hero-wordmark-layer` (`z-index: 0`), restoring blazing `#f4f4f4` `"False Saint"` contrast behind the Saint wings.
2. **Removed dark vignette veil on `grainPlane`:** Converted `grainMat` to pure subtle film grain (`alpha <= 0.06`) so `#gl` never grays out `.hero-wordmark`.
3. **White-hot `"pray louder"` emission mask:** Extracted a dedicated `512 × 620` `emissiveMap` straight from `st_front-405d16.webp` isolating chest graffiti (`y > 0.68`, `min(g, b) > 118`) and bright upper-wing highlights (`y < 0.42`), paired with `emissive: 0xffffff`, `emissiveIntensity: 1.55`, plus a soft additive chest bloom plane (`graffitiGlowMesh`).
4. **Right-wing pinkish-white bloom:** Added `wingWhiteLight` (`0xffe6ec`, `intensity: 2.35`) and shifted `streakMesh` right (`x = 2.45, y = 0.88`) with pink-white wing flare.
5. **Unclipped framing:** Pulled desktop camera back to `z = 8.1` (`scale = 0.89`) so both wing tips breathe cleanly at `1440 × 900`.

## Visual Evidence & Minor Remaining Note
- Desktop: [p5-final-hero.png](screenshots/p5-final-hero.png)
- Tablet (`768×1024`): [p5-resp-768-hero.png](screenshots/p5-resp-768-hero.png)
- Mobile (`390×844`): [p5-final-390-hero.png](screenshots/p5-final-390-hero.png)
- Minor Phase 6 polish note: faint soft vertical streak edge still grazes the center forehead in `p5-final-hero.png` where `streakMesh` begins.
