# Phase 2 — WebGL Lifecycle, Resource Disposal & Off-Screen Culling

## 1. Resource Disposal Corrections (`FS-012`)

| Module | Previously Leaked Resources | Phase 2 Fix |
|---|---|---|
| `src/visuals/saintStage.ts` | `tex`, `bumpTex`, old renderer on context loss, no `webglcontextrestored` | Added `ownedTextures` disposal, clean disposal on `webglcontextlost` before fallback init, added `webglcontextrestored` recovery, cleared refs in `dispose()`, dynamic `prefers-reduced-motion` listener cleanup. |
| `src/visuals/crossStage.ts` | `envScene` geometries/materials, `metalTex`, `roughTex`, `ringTex`, anonymous `webglcontextlost`, duplicate `window.resize` | Disposed `envScene` immediately after `pmrem.fromScene()`, tracked/disposed all 3 textures, bound removable `webglcontextlost` & `reducedMotion` listeners, removed duplicate `window.resize`. |
| `src/visuals/stageFilm.ts` | `wallTex`, `saintTex`, anonymous `webglcontextlost`, duplicate `window.resize` | Tracked/disposed both textures, bound removable `webglcontextlost` & `reducedMotion` listeners, removed duplicate `window.resize`. |
| `src/visuals/hallWireframe.ts` | Anonymous `window.pointermove`, `window.pointerup`, missing `pointercancel`, anonymous `webglcontextlost`, duplicate `window.resize` | Bound removable `pointerdown`/`pointermove`/`pointerup`/`pointercancel`/`webglcontextlost`/`reducedMotion` listeners, cleared `areaMeshes`, removed duplicate `window.resize`. |

## 2. Timer, Listener & Resize Lifecycle (`FS-013`)
- `mountCyclingBadge()` (×2) and `startCountdown()` (×1) now return timer IDs stored in `intervalIds` and cleared via `clearInterval()` on `pagehide`.
- Main `requestAnimationFrame` handle stored in `rafId` and cancelled on `pagehide`.
- `ResizeObserver` now resizes **only** the container it observes (`turn-bg → crossStage`, `stage-stick → stageFilm`, `hall-visual → hallWireframe`), eliminating redundant `saintStage.resize()` calls (Saint owns its own `window.resize`).
- Cursor `pointermove`, `mouseleave`, `blur`, `visibilitychange`, `window.resize` (`paintSprays`), `ResizeObserver`, and `IntersectionObserver` are all cleaned up on `pagehide`.

## 3. Off-Screen Rendering & Tab Visibility Control (`FS-013`)
- Added `IntersectionObserver` (`rootMargin: '200px 0px'`) tracking `#hero`/`#creed`/`#lineup`/`#nights2` (Saint), `#turn` (Cross), `#stage` (StageFilm), and `#hallScroll` (HallWireframe).
- Added `document.visibilitychange` handler halting the main `rAF` loop while the browser tab is hidden and resuming cleanly on return.
- When `#gl` alpha drops to `<= 0.01`, `saintStage.render()` skips drawing meshes and clears cleanly.

## Honesty Note on Memory Leak Verification
- Disposal and listener detachment paths were verified by source inspection, strict TypeScript check, and clean production build. Long-duration heap snapshot delta profiling (repeated mount/unmount cycles across SPA navigation) was **not** executed because this app is a single-page static document without client-side route teardowns.
