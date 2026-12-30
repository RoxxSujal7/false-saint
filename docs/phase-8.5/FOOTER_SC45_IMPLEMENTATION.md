# Phase 8.5 — Footer SC-45 Cross Implementation

Files modified: `src/visuals/saintStage.ts`, `src/main.ts`, `src/styles/main.css`. **Zero new WebGL contexts, zero new canvases, zero new dependencies.**

## 1. Architecture
- Reused `buildFacetedCrossGeometry()`, `createGunmetalCrossMaterial()`, `createCrossEnvironment()`, and the upgraded 10-layer extruded `createOrbitalRing()` directly inside `SaintStage`'s existing `#gl` WebGL context.
- Added `footerCrossGroup` + `footerGlowMat` (smoky ruby-magenta `ShaderMaterial` glow plane).
- Added `SaintStage.renderFooterCross(timeSec, bass, active)` invoked inside `src/main.ts` when `#foot.vis` is active and `!saintActive`.
- Reset `keyLight` (`0xf01850`) and `wingWhiteLight` (`0xff84b0`) colors cleanly when exiting `footerMode` back to Hero.
- Disposed `footerEnvRT` cleanly inside `disposeSceneResources()`.
- Set `#foot { background: transparent; padding: 118px var(--pad) 26px; }` and enlarged `.fm` to `clamp(78px, 20.5vw, 391px)` so the dagger tip pierces right between `FALSE` and `SAINT`.
- Tuned final Footer Cross framing to `scale: 0.80` (`0.68` mobile), `position.y: -0.42` (`0.18` mobile), and smoky glow `0.92` so the top tip clears `HOUSE RULES` completely on desktop.

## 2. Measured Before vs After (`1916×1046` vs Live `p85-live-footer-settled.png`)
| Metric | P8.4 Blank | **P8.5 `SC-45` Cross (Polished)** | Improvement |
|---|---:|---:|---:|
| **`MAE`** | `52.16` | **`28.23`** | **`-23.93` (`-45.9%`!)** |
| **`PixSim`** | `79.54%` | **`88.93%`** | **`+9.39 pp`** |
| **`SSIM`** | `26.91%` | **`54.08%`** | **`+27.17 pp`** |
| **`ColorHist`** | `75.62%` | **`78.79%`** | **`+3.17 pp`** |
| **`Mean Luma`** *(Live `60.57`)* | `30.56` | **`47.87`** | **`+17.31` closer** |

Visual comparison: `docs/phase-8.5/comparisons/p85_footer_compare.jpg`.
