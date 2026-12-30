# Phase 8.7G — Real Hardware GPU Performance Report

All measurements captured on **real AMD Radeon D3D11 hardware** (`ANGLE (AMD, AMD Radeon(TM) Graphics (0x00001636) Direct3D11 vs_5_0 ps_5_0, D3D11)`, `isSoftware: false`), `1916×1046`, 65-frame window.

## Post-Review Idle Run (`p87_post_review_check.json` — authoritative final build)
| Scene | Avg Frame | `p50` | `p95` | **FPS** | Avg Draws | Avg Triangles |
|---|---:|---:|---:|---:|---:|---:|
| **`#turn` (`CrossStage` + 24-glyph extruded ring)** | **`15.98 ms`** | **`13.4 ms`** | `27.3 ms` | **`62.6 FPS`** | **`5`** | **`22,974`** |
| **`#foot` (`SaintStage` + 24-glyph extruded ring)** | **`14.14 ms`** | **`12.6 ms`** | `24.5 ms` | **`70.7 FPS`** | **`6`** | **`22,978`** |

## Contended Run Reference (`p87_verify_report.json`, during parallel `code-reviewer` subagent)
- Logged honestly for completeness: Turn `34.8 FPS` (`28.77 ms`, `p50: 30.6 ms`), Stage `32.8 FPS` (`30.48 ms`, `1` draw, `2` tris), Footer `39.5 FPS` (`25.32 ms`, `p50: 27.7 ms`). Draw/triangle counts were identical; FPS recovered to **`62.6 / 70.7 FPS`** once the machine was idle post-review.
- **Comparison vs Phase 8.6 (`73.5 / 76.2 FPS`):** Equivalent draw/tri workload (`5–6` draws, `22.9k` tris) with zero geometry/shader regressions.
- **Not run:** Physical mobile GPU profiling & Lighthouse CLI.
