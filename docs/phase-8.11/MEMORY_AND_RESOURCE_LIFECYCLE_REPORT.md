# Phase 8.11 — Memory & Resource Lifecycle Report

## Five-Cycle Full-Page Scroll Heap Check (`p811_regression.json`, `index-U554Rbtx.js`)

| Cycle | `usedJSHeapSize` (MB) |
|---:|---:|
| 1 | `15.34` |
| 2 | `17.94` |
| 3 | `14.88` |
| 4 | `17.38` |
| 5 | `20.12` |

- **Pattern:** Bounded sawtooth GC cycle (`14.88–20.12 MB`), comparable to Phase 8.10 (`20.13 → 14.95 MB`) and substantially below Phase 8.9 (`26.38 → 27.61 MB`).
- **Context / Canvas Count:** Starts at `6` (`initialCanvasCount`), stabilizes at **`8`** (`afterCanvasCount = 8`: `5` WebGL2 + `3` 2D) across all cycles and across all `12/12` paired benchmark runs.

## `onVisibilityChange` & Teardown Lifecycle Safety
- `markHallRailDirty()` (`src/main.ts:411-413`) is a pure boolean write (`hallRailNeedsSync = true;`) — zero DOM reads, zero allocations, zero timers, zero extra listeners, zero duplicate `requestAnimationFrame` scheduling.
- `onVisibilityChange` is attached once (`src/main.ts:1352`) and removed with the exact same reference on non-persisted `pagehide` (`src/main.ts:1427`).
- `startLoop()` guards on `if (tornDown || pageHidden || rafId !== null) return;`, preventing duplicate loops under all lifecycle transitions.
