# Phase 8.10 — Memory & Resource Lifecycle Report

Five-cycle scroll test (`hero → turn → spread → stage → hall → foot → hero` × `5`, `p810_regression.json`):

| Cycle | Used JS Heap (`MB`) | Phase 8.9 Baseline (`MB`) |
|---:|---:|---:|
| 1 | **`20.13`** | `26.38` |
| 2 | **`14.99`** | `17.78` |
| 3 | **`15.44`** | `21.21` |
| 4 | **`15.29`** | `24.41` |
| 5 | **`14.95`** | `27.61` |

- **Net drift (Cycle 1 → 5):** **`-5.18 MB`** (completely flat steady-state `14.95–15.44 MB` after Cycle 1 GC!).
- **Eliminated per-frame allocations & DOM lookups** substantially lowered peak/steady-state JS heap (`~12.6 MB` lower at Cycle 5 vs Phase 8.9).
- **Canvas / WebGL lifecycle:** `6` on boot → **`8`** after full scroll (`5` WebGL2 + `3` 2D); zero duplicate renderers; Phase 8.9 `footerInitGen` and `tornDown` guards untouched.
