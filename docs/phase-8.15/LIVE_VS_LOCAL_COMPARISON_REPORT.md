# Phase 8.15 — Live vs Local Comparison Report

## Footer Top-Band Recovery (`y = 72..260`, `1916 × 1046`, DPR `1`)
Visual evidence: [strip_footer_top_live_before_after.png](file:///c:/Users/sujal/OneDrive/Documents/Craft%20Anything/falsesaint-space-3/app/docs/phase-8.15/comparisons/strip_footer_top_live_before_after.png), [before_live_footer.png](file:///c:/Users/sujal/OneDrive/Documents/Craft%20Anything/falsesaint-space-3/app/docs/phase-8.15/comparisons/before_live_footer.png), [before_local_footer.png](file:///c:/Users/sujal/OneDrive/Documents/Craft%20Anything/falsesaint-space-3/app/docs/phase-8.15/comparisons/before_local_footer.png), [after_local_footer.png](file:///c:/Users/sujal/OneDrive/Documents/Craft%20Anything/falsesaint-space-3/app/docs/phase-8.15/comparisons/after_local_footer.png), [diff_live_vs_after_local_footer.png](file:///c:/Users/sujal/OneDrive/Documents/Craft%20Anything/falsesaint-space-3/app/docs/phase-8.15/comparisons/diff_live_vs_after_local_footer.png).

| Region | Metric | Live vs Before (P8.14) | Live vs After (P8.15) | Change | Interpretation |
|---|---|---:|---:|---:|---|
| **Footer top band (`y=72..260`)** | MAE | `9.90` | **`7.51`** | **`-2.39`** | `"WHERE"` unburied; `ftopTop` `42 px → 118.63 px == Live 118 px`! |
| **Footer top band (`y=72..260`)** | SSIM | `5.83%` | **`33.64%`** | **`+27.81 pp`** | Exact vertical alignment restored across all 4 Footer columns! |
| **Footer full (`y=48..1046`)** | MAE | `21.97` | `36.60` | `+14.63` | Expected artifact: healthy Local 3D Cross + crimson glow aligned against **quarantined blank-black Live `#gl`**, plus `76 px` baseline lift of `FALSE SAINT`! |
| **Footer full (`y=48..1046`)** | SSIM | `78.95%` | `60.74%` | `-18.21 pp` | Same quarantined Cross-absent confound on Live; top band is the clean un-confounded comparison! |

## Protected Phase 8.14 Control Checks
- **Timetable (`#nights2`):** [after_local_timetable.png](file:///c:/Users/sujal/OneDrive/Documents/Craft%20Anything/falsesaint-space-3/app/docs/phase-8.15/comparisons/after_local_timetable.png) — `ttGridH = 635 == Live 634.78`, `gap: 4px`, `.slot-spray` crisp.
- **Spread / `THE MARK`:** [after_local_spread_top.png](file:///c:/Users/sujal/OneDrive/Documents/Craft%20Anything/falsesaint-space-3/app/docs/phase-8.15/comparisons/after_local_spread_top.png), [after_local_mark_card.png](file:///c:/Users/sujal/OneDrive/Documents/Craft%20Anything/falsesaint-space-3/app/docs/phase-8.15/comparisons/after_local_mark_card.png) — `spreadGridW = 1,864 == Live 1,864`, 3D card untouched.
- **Turn (`tp = 0.56`):** [after_local_turn_tp56.png](file:///c:/Users/sujal/OneDrive/Documents/Craft%20Anything/falsesaint-space-3/app/docs/phase-8.15/comparisons/after_local_turn_tp56.png) — obsidian-gloss Cross + crimson glyphs intact.
