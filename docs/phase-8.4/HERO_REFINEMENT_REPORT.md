# Phase 8.4 — Hero Refinement Report

Targeted edits applied in `src/visuals/saintStage.ts` and `src/styles/main.css` (`0` new dependencies, `0` new WebGL contexts).

## 1. Changes Implemented
- **H1 (Lighting & Ambient):**
  - Added tight short-range `PointLight(0xff7ca8, 9.5, 3.8, 2.0)` at `(-1.55, -1.25, 1.15)` to illuminate the viewer-left collarbone/deltoid without washing out the velvety dark left cheek shadow.
  - Lowered Hero `keyLight` intensity (`1.55 → 1.08`, color `0xf01850`, position `(6.0, 2.4, 0.9)`) and `rimLight` (`16 → 13.5`).
  - Boosted cool crown/wing specular `wingWhiteLight` (`0xff7aa8`, `0.85`, `(3.2, 4.6, 1.2)`).
  - Layered diagonal rose-magenta ambient radial glows into `.hero-wordmark-layer` CSS background (zero WebGL cost).
- **H2 (Hero-Only Framing Lift):**
  - Applied `(1 - easedShift)` Hero-only lift (`+0.24` desktop, `+0.22` mobile, `+0.62` tablet portrait) and scale (`+0.07` desktop, `-0.10` tablet portrait) so Creed and Lineup stay continuous.
- **H3 (Wordmark Alignment + Responsive):**
  - Desktop `.hero-wordmark`: `left/right: 2.2vw → 2.8vw`, `translateY(-58%) → translateY(-51%)` (moved `False` to `x=54, y=375`, `Saint` to `x=1284, y=375`, center gap `614px`).
  - Tablet (`≤820px`): `font-size: clamp(112px, 24vw, 196px)`, `bottom: 9%` — unclipped `Saint` completely below chest.
  - Mobile (`≤760px`): `font-size: clamp(106px, 31vw, 162px)`, `top: 6.5%; bottom: 12.5%`.
- **H4 (Halftone Tightening):** Tightened `streakMat` dot grid (`vec2(74.0, 56.0)`) behind `S`/`a` of `Saint`.
- **H5 (`pray louder`):** Lifted `glowMesh` (`-1.28 → -1.16`), nudged `grafMat` white core (`0.90 → 0.96`), preserved canonical `0.55–4.55s` reveal.

## 2. Measured Before vs After (`1916×1046`, 4.8s Post-Gate vs Live `p84-live-hero-settled.png`)
| Metric | P8.3 Before | **P8.4 After** | Improvement |
|---|---:|---:|---:|
| **`MAE`** | `29.88` | **`22.36`** | **`-7.52` (`-25.2%`)** |
| **`PixSim`** | `88.28%` | **`91.23%`** | **`+2.95 pp`** |
| **`SSIM`** | `49.64%` | **`59.91%`** | **`+10.27 pp`** |
| **`ColorHist`** | `86.72%` | **`91.47%`** | **`+4.75 pp`** |
| **`Mean Luma`** *(Live `33.80`)* | `31.51` | **`35.75`** | `+1.95` vs `-2.29` |

### Responsive Hero Gains vs Fresh Live Reference
- **`768×1024` Tablet:** `SSIM 42.47% → 49.19% (+6.72 pp)`, `ColorHist 69.43% → 83.50% (+14.07 pp)`, `Luma 19.84 → 29.22` *(Live `41.31`)*.
- **`390×844` Mobile:** `SSIM 31.36% → 38.00% (+6.64 pp)`, `ColorHist 66.36% → 78.47% (+12.11 pp)`, `MAE 54.88 → 52.22`, `Luma 24.24 → 30.77` *(Live `56.76`)*.

### Regional Luma Verification (`p84_verify_report.json`)
| Region | Live | Before | **After** |
|---|---:|---:|---:|
| `lower_right_bg` | `14.71` | `6.08` | **`14.59`** *(`-0.12`!)* |
| `top_right_bg` | `27.48` | `16.10` | **`23.47`** *(`-4.01` vs `-11.38`)* |
| `face_lit_right` | `25.35` | `45.58` | **`33.75`** *(`-11.83` drop)* |
| `face_shadow_left` | `5.80` | `11.62` | **`9.81`** |
| `left_shoulder` | `29.99` | `7.06` | **`36.56`** *(rose-white rim restored)* |
| `crown_forehead` | `57.50` | `39.19` | `37.16` *(residual G/B specular)* |
| `right_shoulder` | `50.29` | `58.77` | `66.59` *(slightly warm)* |
| `pray_louder_box` | `32.15` | `24.94` | `51.61` *(brighter pink-white core; residual vs Live)* |

Comparison strip: `docs/phase-8.4/comparisons/p84_hero_3way_strip.jpg`.
**Honest note:** Procedural 2.5D relief remains visually distinct from the proprietary live 3D winged bust mesh (`H2`).
