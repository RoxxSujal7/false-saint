# Phase 3 — Performance & WebGL Resource Lifecycle Report

## 1. Resource Ownership & Disposal Verification

| Scene | Owned Resources | Disposal Path | Context Loss / Restore |
|---|---|---|---|
| `src/visuals/stageFilm.ts` | 6 `THREE.Texture`s (`wallTex`, `saintTex`, `m6Tex`, `fr6Tex`, `bm6Tex`, `maskTex`), 1 `PlaneGeometry`, 1 `ShaderMaterial`, 1 `WebGLRenderer` | `ownedTextures.forEach(t => t.dispose())`, scene traverse geometry & material disposal, `renderer.dispose()` | Both `webglcontextlost` and `webglcontextrestored` handled cleanly |
| `src/visuals/hallWireframe.ts` | 4 `CanvasTexture` label maps (`512×128`), `LineSegments`/`Mesh`/`Sprite` geometries and materials, 1 `WebGLRenderer` | `ownedTextures.forEach(t => t.dispose())`, scene traverse includes `THREE.Sprite`, `renderer.dispose()`, `this.disposed = true` guards async `document.fonts.ready` callback | `webglcontextlost` disposes owned scene resources & renderer; drag/resize/reduced-motion listeners removed in `dispose()` |

## 2. Production Build Output (`vite build`)
- `tsc --noEmit`: **PASS** (0 errors)
- `dist/index.html`: `20.46 kB` (gzip `5.23 kB`)
- `dist/assets/index-z46YqZPj.css`: `31.99 kB` (gzip `7.40 kB`)
- `dist/assets/index-Bv9Tl6Es.js`: `592.69 kB` (gzip `153.89 kB`)
- Build time: `2.21s`
- Pre-existing advisory: Vite chunk size > 500 kB warning due to Three.js bundle (out of scope for Phase 3).

## 3. Offscreen Rendering, Reduced Motion & Runtime Safety
- Phase 2 `IntersectionObserver` gating (`rootMargin: '200px 0px'`) and `document.visibilityState` pause/resume remain intact in `src/main.ts`.
- Both `stageFilm.ts` and `hallWireframe.ts` listen dynamically to `(prefers-reduced-motion: reduce)` via `MediaQueryList.addEventListener('change', ...)`:
  - `stageFilm.ts` freezes `uTime = 0` when reduced motion is active.
  - `hallWireframe.ts` snaps `ease = 1` for instant camera orientation when reduced motion is active.
- `touch-action: pan-y` remains set on `#hdc` so vertical page scrolling is never hijacked on touch devices.

## 4. Observed Minor Runtime Nuance
- Under rapid programmatic viewport resize (`setViewportSize`) while `#stage` was scrolled offscreen, `renderer.setSize(w, h, false)` clears the WebGL drawing buffer until the next `render()` tick triggered by `IntersectionObserver` activating `stageActive` (verified settled cleanly within `800ms`, `hasGl: true`, `lost: false`).
- Under headless Chromium SwiftShader software WebGL, CSS color transitions on `.htag` / `.hm-year` can lag by ~1–2 animation frames immediately after a click while Three.js software rendering runs; flushing Web Animations confirmed instant state synchronization in DOM and 3D.

## 5. Limitations Honestly Noted
- Long-duration GPU heap soak testing / Chrome DevTools memory snapshot profiling was not run; resource safety is verified via code ownership review, explicit disposal paths, `hasGl: true, lost: false`, and zero runtime console errors/warnings.
