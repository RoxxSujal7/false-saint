# Phase 8.15 — Timetable Geometry Report

## Preserved Phase 8.14 Corrections
- `.tt-grid { gap: 4px; }` — exact match to Live (`gap: 4px`).
- `.room-card { min-height: 635px; }` (mobile `min-height: 0` intact).
- Measured `#ttPanel` height: **Live `634.78 × 1,864 px` vs Local `635 × 1,864 px`** (**`0.22 px` difference — exact!**).
- Featured artist oval and `.slot-spray` width preserved intact (verified in [after_local_timetable.png](file:///c:/Users/sujal/OneDrive/Documents/Craft%20Anything/falsesaint-space-3/app/docs/phase-8.15/comparisons/after_local_timetable.png)).

## Remaining `+8.69 px` Outer Section Diff (`1,101.00 px` vs Live `1,092.31 px`)
- Comes entirely from sub-pixel rounded vertical padding (`21px 0 105px` vs Live `20.92px 0 104.6px`) and header/tab rhythm (`.sec-hd-wide` `236.50px` + `31.68px` margin + `.day-tabs` `47.83px` + `24px` margin + `#ttPanel` `635px` = `975.01px` inner wrapper + `126px` padding = `1,101.00px`).
- **Decision:** **No edit.** Changing outer padding to chase `8.69 px` (`0.8%` of section height) provides zero visible fidelity benefit and risks disturbing the Phase 8.14 exact `635 px` grid alignment (`96.70%` score retained).
