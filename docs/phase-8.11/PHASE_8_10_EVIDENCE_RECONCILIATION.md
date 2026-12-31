# Phase 8.11 — Phase 8.10 Evidence Reconciliation

All raw medians in `docs/phase-8.10/comparisons/scroll_profile_baseline.json` and `scroll_profile_after_final.json` were independently re-computed and matched the published Phase 8.10 summary percentages **exactly**.

## Recomputed 8-Scenario Table (`local_desktop` & `local_mobile`, unpaired `3×` medians)

| Config | Scenario | `effFps` B→A | `Layout` B→A (Δ%) | `UpdateLayoutTree` B→A (Δ%) | `StyleMs` B→A (Δ%) | `gpuTaskMs` B→A | `p50Ms` B→A | `p95Ms` B→A | `longTasks` B→A |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Desktop | `A_downward` | 14.9→11.8 | 120→91 (-24.2%) | 176→117 (-33.5%) | 211.59→176.79 (-16.4%) | 4002.83→4953.20 | 13.9→20.7 | 373.16→192.55 | 22→17 |
| Desktop | `B_slow_deliberate` | 81.2→41.6 | 358→200 (-44.1%) | 649→326 (-49.8%) | 484.03→386.68 (-20.1%) | 1055.07→1100.35 | 7.1→14.1 | 21.00→42.51 | 4→8 |
| Desktop | `C_rapid` | 60.2→51.3 | 104→86 (-17.3%) | 171→108 (-36.8%) | 190.36→186.91 (-1.8%) | 239.83→282.06 | 13.9→20.45 | 34.59→40.63 | 1→1 |
| Desktop | `D_reverse` | 54.2→44.1 | 296→245 (-17.2%) | 533→397 (-25.5%) | 744.07→692.88 (-6.9%) | 991.20→875.10 | 14.0→20.8 | 34.70→41.70 | 2→3 |
| Mobile | `A_downward` | 13.3→11.3 | 110→75 (-31.8%) | 161→94 (-41.6%) | 185.41→148.98 (-19.6%) | 3367.77→5014.58 | 13.9→21.0 | 527.80→387.42 | 28→19 |
| Mobile | `B_slow_deliberate` | 110.6→50.1 | 480→250 (-47.9%) | 920→418 (-54.6%) | 526.23→546.09 (+3.8%) | 827.86→1143.16 | 7.0→13.7 | 13.95→27.70 | 6→5 |
| Mobile | `C_rapid` | 111.9→90.2 | 186→142 (-23.7%) | 230→163 (-29.1%) | 196.77→212.41 (+7.9%) | 255.44→308.63 | 7.0→7.0 | 14.00→27.80 | 1→0 |
| Mobile | `D_reverse` | 121.7→60.3 | 625→328 (-47.5%) | 1184→547 (-53.8%) | 684.60→643.36 (-6.0%) | 733.83→768.86 | 7.0→14.0 | 14.00→27.80 | 1→2 |

*(Note: `live_desktop` was present in `scroll_profile_baseline.json` only and absent in `scroll_profile_after_final.json`.)*

## Critical Reinterpretation — Frame-Count Confound Uncovered

The arithmetic in Phase 8.10 was **100% accurate**, but the **causal interpretation** of raw `Layout` counts was confounded:
1. In every scenario where raw `Layout` fell by `-44%` to `-48%`, **`effFps` also dropped nearly in half** (e.g., Desktop `B_slow_deliberate`: `81.2 → 41.6 fps`, `-48.8%`; Mobile `B_slow_deliberate`: `110.6 → 50.1 fps`, `-54.7%`; Mobile `D_reverse`: `121.7 → 60.3 fps`, `-50.4%`).
2. Because Blink runs roughly **1 native `Layout` per rendered animation frame** during continuous scrolling, fewer rendered frames produced proportionally fewer `Layout` events regardless of the code change.
3. Normalizing by frames (`layoutsPerFrame` and `stylesPerFrame`) under Phase 8.11's paired counterbalanced `ABBA / BAAB / ABBA` design (`n=6`) resolves the ambiguity definitively:
   - **`layoutsPerFrame` is FLAT** (`1.025 → 1.024` on `B_slow_deliberate`, `p=0.40625`; `1.035 → 1.035` on `D_reverse`, `p=1.0`).
   - **`stylesPerFrame` (`UpdateLayoutTree`) IS genuinely reduced** by **`-18.83%`** on `B_slow_deliberate` and **`-15.14%`** on `D_reverse` (**`6/6` pairs, exact two-sided Wilcoxon `p = 0.03125`**).
