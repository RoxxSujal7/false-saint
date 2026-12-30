# Phase 8.6 — Footer `SC-45` Convergence Report

Three verified root-cause refinements closed the remaining Footer Cross and `FALSE SAINT` wordmark differences vs Live (`live_footer_settled.png`):
1. **Layering Fix (`#foot { z-index: 1; }` in `src/styles/main.css`):** Previously `#foot` sat at `z-index: 0` behind `#gl` (`z-index: 1`), causing `footerGlowPlane`'s additive red light to wash `#foot .fm` white letters pink and letting the Cross overlap `GO TO` text on mobile. Moving `#foot` to `z-index: 1` (still behind `#tickets` / `#faq` at `z-index: 2`, preserving curtain reveal) renders pure `#FFFFFF` `FALSE SAINT` crisply in front of the glow while the crimson-rimmed dagger tip gleams between `FALSE` and `SAINT` — matching Live.
2. **Orbital Ring Tilt Correction (`src/visuals/saintStage.ts`):** Corrected `footerRingGroup.rotation` from `(0.16, 0, +0.24)` to **`(0.20, 0, -0.26)`** (left side UP, right side DOWN, matching `live_footer_settled.png`) and aligned vertically to **`y = 0.72, scale = 0.98`**.
3. **Vertical Cross Framing & Glow:** Lifted desktop `footerCrossGroup.position.y` from `-0.32 → -0.04` (stops dagger tip cleanly in mid-lower gap between `FALSE` and `SAINT`, clears `HOUSE RULES`), mobile `scale: 0.56, y: -0.08`, and softened `footerGlowPlane` intensity (`0.92 → 0.78`).

## Objective Comparison (`1916×1046`, `y_crop = 48` vs Live `live_footer_settled.png`)
| Metric | P8.5 Footer | **P8.6 Footer** | **Δ** |
|---|---:|---:|---:|
| **`MAE`** | `29.02` | **`26.89`** | **`-2.13`** |
| **`PixSim`** | `88.62%` | **`89.45%`** | **`+0.83 pp`** |
| **`SSIM`** | `53.01%` | **`53.68%`** | **`+0.67 pp`** |
| **`ColorHist`** | `73.60%` | **`86.46%`** | **`+12.86 pp`** |

Evidence: `docs/phase-8.6/comparisons/p86_footer_compare.jpg`, `p86-local-footer-settled.png`, `p86-local-768x1024-footer.png`, `p86-local-390x844-footer.png`.
