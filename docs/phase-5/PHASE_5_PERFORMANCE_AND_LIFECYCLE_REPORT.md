# Phase 5 — Performance & WebGL Resource Lifecycle Report

## 1. Resource Safety (`SaintStage` & `StageFilm`)
- **Textures owned & disposed:**
  - `SaintStage`: `bumpTex`, `emTex` (`512×620`), `dissolveTex` (`1×256`), `tex` (`st_front-405d16.webp`) — all pushed to `ownedTextures` and disposed in `disposeSceneResources()`.
  - `StageFilm`: 5 textures (`faceTex`, `m6Tex`, `fr6Tex`, `bm6Tex`, `maskTex`, **1 fewer** than Phase 3's 6!).
- **Quantized dissolve updates:** `updateDissolveMask()` rounds `dissolve` to `0.01` increments and skips redraw/upload when unchanged (`q === this.lastDissolve`).
- **Context loss & partial-init safety:** `SaintStage` now logs `console.warn` on `webglcontextlost` and `initWebGL()` `catch (err)`, clears all light/material/mesh/canvas refs via `clearSceneRefs()`, guards `img.onload` with `this.disposed || this.renderer !== renderer`, and adds `img.onerror` logging.
- **Bundle size:** `dist/assets/index-BgqBvg4z.js` **`585.91 kB`** (gzip `149.99 kB`), CSS `32.99 kB` (gzip `7.67 kB`), build time `2.72s`.
- **5 concurrent WebGL contexts:** Documented from Phase 4; no context failures observed in Chromium across all 8 viewports (`hasGl`, `hasTurnGl`, `hasMarkGl`, `hasStageCanvas`, `hasHallCanvas` all `true`). Deferred lazy-init profiling to Phase 6/7 if mobile GPU testing shows pressure.
