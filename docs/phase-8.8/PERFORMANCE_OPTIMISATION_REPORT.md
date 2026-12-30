# Phase 8.8 — Performance Optimisation Report (Root Cause & Non-Destructive Recommendations)

Phase 8.8 deliberately made **zero destructive refactors** to the protected 3D/shader architecture. This report documents the exact Lighthouse TBT root cause measured against `http://localhost:4173/`.

## 1. Main-Thread & Long-Task Attribution (from raw Lighthouse JSONs)
| Run | Script Eval | Style & Layout | Rendering | Other | Top Bootup Script | Long Tasks (`ms`) |
|---|---:|---:|---:|---:|---|---|
| **Local Desktop (pre-fix)** | `5,369 ms` | `1,099 ms` | `745 ms` | `1,853 ms` | `index-sEEtHYMK.js` (`8,235 ms` total / `5,358 ms` script) | `5` (`3246, 676, 324, 194, 84`) |
| **Local Mobile (pre-fix)** | `9,363 ms` | `1,612 ms` | `870 ms` | `2,494 ms` | `index-sEEtHYMK.js` (`13,312 ms` total / `9,338 ms` script) | `6` (`5874, 1177, 455, 244, 115, 77`) |
| **Live Desktop** | `1,228 ms` | `746 ms` | `255 ms` | `2,342 ms` | `app-c98d89.js` (`3,605 ms` total / `1,194 ms` script) | `6` (`470, 417, 348, 178, 64, 50`) |
| **Live Mobile** | `1,267 ms` | `1,015 ms` | `442 ms` | `3,203 ms` | `app-c98d89.js` (`4,558 ms` total / `1,233 ms` script) | `6` (`567, 440, 331, 132, 54, 51`) |

## 2. Exact Root Cause
- On Local, a **single synchronous startup task** consumes `3,246 ms` (desktop pre-fix; `6,560 ms` TBT variance on post-fix run) and `5,874 ms` (mobile).
- Driven by eager upfront initialization of all 5 WebGL2 contexts plus synchronous CPU work inside:
  1. `SaintStage` procedural heightfield displacement + CPU pixel-loop inpainting on `img.onload` (`baseCanvas` / `grafCanvas`).
  2. Eager build of `CrossStage` + Footer Cross + `24` extruded beveled 3D orbital glyphs (`crossGeometry.ts`, `orbitalGlyphData.ts`).
  3. Eager init of `MarkStage`, `StageFilm`, and `HallWireframe` before those sections approach the viewport.
- Build bundle note: Vite warns that the single `dist/assets/index-DIA5Z9Pj.js` chunk is `650.29 kB` (`169.27 kB` gzip).

## 3. Recommended Safe Future Optimisations (Not Executed in Phase 8.8)
1. **Staged / idle initialization:** Initialize `StageFilm`, `HallWireframe`, `MarkStage`, and Footer Cross on `requestIdleCallback` or `IntersectionObserver` (`rootMargin: '800px'`) after the Gate/Hero renders.
2. **Pre-bake / cache procedural canvases:** Move `SaintStage` pixel-loop heightfield/inpainting to an offscreen Web Worker or pre-computed static WebP texture so main-thread bootup drops closer to Live's `1.2 s` Script Evaluation.
3. **Code-splitting:** Split Three.js into a dedicated `manualChunks` vendor chunk (keeping `three` `0.172.0`) and add `public/robots.txt` for production SEO `100`.
4. **Preserve steady-state GPU numbers:** Phase 8.7 AMD Radeon D3D11 steady-state idle benchmarks remain protected (`Turn 62.6 FPS / 5 draws`, `Footer 70.7 FPS / 6 draws`, 5-cycle heap `+0.06 MB`).
