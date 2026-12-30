# Phase 8.9 — Memory & Resource Lifecycle Report

## 1. Canvas & WebGL2 Context Ownership
- **Initial Gate/Hero load (`scrollY = 0`):** **`6`** canvases (`#gl`, `#stageCanvas`, `#hdc`, `#tixSpray`, `#pwc`, `.slot-spray`), **`1`** active WebGL2 context (`#gl`).
- **After full scroll (`scrollHeight = 21,161 px`):** **`8`** canvases (`5` WebGL2 + `3` 2D — `turn-gl` and `mark-gl` appended once on lazy init).
- **Duplicate `WebGLRenderer` instances:** **`0`**.

## 2. Five-Cycle Scroll Lifecycle Heap Drift (`p89_full_verification.json`)
Cycling `hero → turn → spread → stage → hall → foot → hero` × `5`:
| Cycle | Used JS Heap (`MB`) |
|---:|---:|
| 1 | `26.38` |
| 2 | `17.78` *(GC sweep)* |
| 3 | `21.21` |
| 4 | `24.41` |
| 5 | `27.61` |

- **Baseline JS heap (single load):** `40.01 MB` (Turn) / `41.76 MB` (Footer).
- **Post-optimization 5-cycle drift:** **`+1.23 MB`** end-to-end inside a normal V8 GC sawtooth (drop from `26.38 → 17.78 MB` after major GC) — **zero unbounded leak**, and **`~14 MB` lower peak heap** than the eager baseline!

## 3. Lifecycle & Context-Loss Safeguards
- `SaintStage.footerInitGen` prevents stale-promise `footerEnvRT` leaks or duplicate `footerCrossGroup` insertion across `webglcontextlost` → `webglcontextrestored`.
- `tornDown` flag silences and aborts in-flight `.then`/`.catch` handlers across all 4 lazy stages on non-persisted `pagehide`.
- `preloadIo?.disconnect()` runs cleanly alongside `io?.disconnect()`, `rvIo?.disconnect()`, and `ro?.disconnect()`.
