# Phase 8.11 — Motion Fidelity Scorecard

- **Carried-Forward Motion Fidelity Score:** **`97.85%`** *(no animation curves, durations, or scroll triggers modified in Phase 8.11)*
- **Improvement Closed:** Hall rail active indicator (`--ry` / `--rh`) now recovers accurately to **`0 px` drift** after a tab hide/resume mid-transition (previously `97–118 px` frozen drift in `2/3` tested cases).
- **Protected Controls:** `#turn` `320vh`, `#stage` `stageDwell = 2,615 px`, `.smk .smr` `filter: "none"`, `prefers-reduced-motion: reduce` PASS (`scrollBehavior: "auto"`, `#foot` `position: "relative"`).
- **Note:** Motion fidelity score is carried forward unchanged pending no new live video capture.
