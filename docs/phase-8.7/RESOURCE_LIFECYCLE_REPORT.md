# Phase 8.7 — Resource Lifecycle Report

- **Protected Canvas Budget:** `5` WebGL2 contexts + `3` 2D canvases = **`8` total canvases** (`0` added).
- **Zero New GPU Allocations:** Phase 8.7 added `0` geometries, `0` materials, `0` textures, `0` render targets, `0` event listeners, and `0` `rAF` loops.
- **Cached Resize Read Fix:** `CrossStage` now caches `isMobTurn` inside `resize()` instead of reading `clientWidth` inside `render()`, removing the forced synchronous layout read inside the `rAF` loop flagged by `code-reviewer`.
- **5-Cycle Heap Leak Check (`Hero → Turn → Stage → Footer` × 5):**
  - Samples (MB): **`[17.22, 16.77, 16.95, 17.11, 17.28]`** (`+0.06 MB` net drift across 20 scene transitions — flat GC sawtooth, zero leak!).
- **Disposal:** Existing `disposeSceneResources()`, `teardownRenderer()`, and `footerEnvRT?.dispose()` paths untouched and intact.
