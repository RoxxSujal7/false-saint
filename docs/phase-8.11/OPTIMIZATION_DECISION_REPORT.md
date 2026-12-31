# Phase 8.11 — Optimization Decision Report

| Candidate | Decision | Evidence-Based Rationale |
|---|---|---|
| Keep Phase 8.10 3-phase Read→Write→Render `loop()` | **KEEP** | Proven **`-15.14%` to `-18.83%`** reduction in `stylesPerFrame` (`6/6`, exact Wilcoxon `p = 0.03125`) and complete elimination of `Rg` (`updateRevealWords`, `69×`) + `On` (`48×`) mid-frame style flushes. Zero regressions in `p50` / `p95` / visuals. |
| Fix `hallRailNeedsSync` on `visibilitychange` resume | **FIX (Applied)** | Reproduced real `97–118 px` frozen rail drift; 1-line `markHallRailDirty()` fix verified `0 px` drift across all 3 cases and approved by independent `code-reviewer`. |
| Remove remaining `1.02` native `Layout`/frame | **DO NOT TOUCH** | `mainStyleLayoutPerFrameMs` is already only `1.32–1.47 ms/frame` (`~20%` of `6.9444 ms`); aggressive DOM restructuring risks layout/scroll regressions for zero `144 Hz` median gain. |
| Rewrite WebGL2 shaders / reduce `5` contexts | **DO NOT TOUCH** | Violates non-negotiable architectural invariants (`5` WebGL2 + `3` 2D = `8`) and visual likeness (`94.97%`). |
| Start Phase 9 | **OUT OF SCOPE** | Explicitly prohibited for Phase 8.11. |
