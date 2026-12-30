# Phase 8.9 — Scene Lazy Initialization Design

## Strategy by Stage
| Scene | Target Section | Strategy | Trigger |
|---|---|---|---|
| `SaintStage` (bust, halo, embers, grain) | Gate / Hero / Creed | **EAGER** | Immediate inside `boot()` |
| `SaintStage.ensureFooterCross()` | Footer (`#foot`) | **LAZY** (`import('./crossGeometry')`) | `#faq` `preloadIo` (`1200px`), `[data-go]` (`tickets`/`faq`/`foot`), or `renderFooterCross(..., true)` |
| `CrossStage` | Turn (`#turn`) | **LAZY** (`import('./visuals/crossStage')`) | `#turn` `preloadIo` (`1200px`), `io`, or `[data-go="turn"]` |
| `MarkStage` | Spread (`#spread`) | **LAZY** (`import('./visuals/markStage')`) | `#spread` `preloadIo` (`1200px`), `io`, or `[data-go="spread"]` |
| `StageFilm` | Main Stage (`#stage`) | **LAZY** (`import('./visuals/stageFilm')`) | `#stage` `preloadIo` (`1200px`), `io`, or `[data-go="stage"]` |
| `HallWireframe` | Cinder Hall (`#hallScroll`) | **LAZY** (`import('./visuals/hallWireframe')`) | `#hallScroll` `preloadIo` (`1200px`), `io`, or `[data-go="hall"]` |

## Safety & Correctness Guarantees
1. **Single-flight state machine:** `'idle' | 'loading' | 'ready' | 'failed'` per scene; never double-constructs a `WebGLRenderer`.
2. **Sticky `#foot` trap avoided (caught by `code-reviewer`):** `#foot` uses `position: sticky; bottom: 0` (so at `scrollY = 0` it reports `{ top: 0, bottom: vh }`). Footer cross preloading explicitly observes `#faq` (NOT `#foot`).
3. **Context-loss generation guard (`footerInitGen`):** Incremented in `clearSceneRefs()` and `dispose()`, checked in both `.then` and `.catch` alongside `this.disposed`, `this.renderer === renderer`, `this.scene === scene`, and `!this.footerCrossGroup`.
4. **Instant-jump `#gl` clear:** If `renderFooterCross(..., true)` runs while `footerCrossGroup` is still loading/failed, hides `saintGroup`/`embers`, resets `scene.environment = null`, `footerMode = false`, and clears `#gl` once so no frozen Hero Saint shows behind transparent `#foot`.
5. **Decoupled pure DOM choreography:** `--turn-seam*`, `--stage-dk`/`--stage-py`, and `#hallScroll` `setMilestone`/`syncHallRail` always run even before the lazy WebGL module resolves. On `CrossStage` import failure, appends a deduplicated decorative `.turn-fallback` (`mc-e5e40a.webp`).
6. **Deterministic fallbacks:** `checkPreloadProximity()` on `boot()` handles mid-page reloads/deep links; missing `IntersectionObserver` falls back to eager init.
7. **Clean teardown:** `pagehide` (`persisted === false`) sets `tornDown = true` and disconnects `preloadIo`; in-flight `.then`/`.catch` bail silently when `tornDown` is true.
