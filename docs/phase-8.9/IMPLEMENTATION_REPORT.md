# Phase 8.9 — Implementation Report

## Modified Production Files (Exactly `2` Files)
`git diff --stat`: **`src/main.ts` (`+182 / -23` net `205` lines changed)**, **`src/visuals/saintStage.ts` (`+149 / -107` net `256` lines changed)** — total **`2 files changed, 338 insertions(+), 123 deletions(-)`**.

### 1. `src/visuals/saintStage.ts`
- Removed top-level static `import { ... } from './crossGeometry'` so `crossGeometry.ts` + `orbitalGlyphData.ts` exit the initial entry chunk completely.
- Added `private footerInitState` (`'idle' | 'loading' | 'ready' | 'failed'`) and `private footerInitGen = 0` generation guard (incremented in `clearSceneRefs()` and `dispose()`).
- Added `public ensureFooterCross(): void` using dynamic `import('./crossGeometry')` with full stale-promise & duplicate-group guards on both `.then` and `.catch`.
- Updated `renderFooterCross(timeSec, bass, active)` to trigger `ensureFooterCross()` if idle and clear stale Hero Saint from `#gl` once if jumping to `#foot` before `footerCrossGroup` resolves.
- Scoped `buildSculptedSaint()` graffiti separation/inpainting to the measured bounding-box ROI (`~64k px` vs `979k px`) and `emCanvas` pixel loop to the upper `42%` (`clearRect` before `drawImage`, lower `58%` filled `#000000` after).

### 2. `src/main.ts`
- Converted `CrossStage`, `MarkStage`, `StageFilm`, and `HallWireframe` imports to `import type`.
- Implemented single-flight lazy loaders (`ensureCrossStage`, `ensureMarkStage`, `ensureStageFilm`, `ensureHallWireframe`) with `tornDown` silent-return guards and `.turn-fallback` image mount on `CrossStage` import failure.
- Added `preloadIo` (`IntersectionObserver`, `rootMargin: '1200px 0px'`) + initial `checkPreloadProximity()` observing `turn`, `spread`, `stage`, `hallScroll`, and `faq` (explicitly excluding sticky `#foot`).
- Wired `onNavigate` callback into `bindSmoothLinks` so `[data-go]` anchor clicks preload target scenes (and footer cross for `tickets`/`faq`/`foot`).
- Decoupled pure DOM choreography (`--turn-seam*`, `--stage-dk`/`--stage-py`, `#hallScroll` `setMilestone`/`syncHallRail`) from lazy WebGL instance readiness.
- Disconnected `preloadIo` on non-persisted `pagehide`.
