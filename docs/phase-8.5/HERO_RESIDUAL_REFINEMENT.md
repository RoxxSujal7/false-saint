# Phase 8.5 — Hero Residual Refinement

Targeted micro-tuning in `src/visuals/saintStage.ts` (`0` global brightness hacks, `0` new lights/canvases):
- Calmed Hero `keyLight` (`1.08 → 0.90`) to reduce `right_shoulder` warmth.
- Boosted crown `wingWhiteLight` (`0.85 → 1.25`, `position: (1.5, 5.2, 1.8)`) to catch top forehead/crown hair part.
- Dialed `graffitiGlowMesh` `uOpacity` back slightly (`0.62 → 0.36`, `grafMat` alpha `0.96 → 0.90`) to prevent over-bright pink wash over `pray louder`.
- Preserved `leftShoulderRim` short-range rose-white collarbone light (`9.5`, `3.8`, `(-1.55, -1.25, 1.15)`).

## Measured Result (`1916×1046`, 4.8s Post-Gate vs Live `p84-live-hero-settled.png`)
| Metric | P8.4 | **P8.5** | Δ |
|---|---:|---:|---:|
| **`MAE`** | `22.36` | **`22.10`** | **`-0.26`** |
| **`PixSim`** | `91.23%` | **`91.33%`** | **`+0.10 pp`** |
| **`SSIM`** | `59.91%` | **`60.37%`** | **`+0.46 pp`** *(crossed `60%`!)* |
| **`ColorHist`** | `91.47%` | **`91.59%`** | **`+0.12 pp`** |
| **`Mean Luma`** *(Live `33.80`)* | `35.75` | `35.81` | `+0.06` |

**Reverse-return check (`p85-local-hero-after-reverse.png`):** Scrolling `0% → 100% (Footer Cross) → 0% (Hero)` cleanly restored Hero lighting (`MAE 22.36`, `SSIM 59.74%`, `ColorHist 91.62%`).
**Honest limit:** The proprietary live 3D winged bust mesh remains unavailable outside the live site; local procedural 2.5D relief remains an honest approximation.
Comparison strip: `docs/phase-8.5/comparisons/p85_hero_3way_strip.jpg`.
