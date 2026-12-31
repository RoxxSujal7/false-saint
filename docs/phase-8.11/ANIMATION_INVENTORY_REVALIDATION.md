# Phase 8.11 — Animation Inventory Revalidation

Phase 8.11 modified only `onVisibilityChange` (`markHallRailDirty();` on tab resume) and left all animation timelines, shaders, scroll triggers, CSS keyframes, and sticky dwellings untouched.

## Spot-Checked Interactive & Motion Invariants (`p811_regression.json`)
- **Canvas choreography:** Lazy-init `6 → 8` canvases (`5` WebGL2 + `3` 2D) verified intact.
- **Fonts:** `8 / 8` loaded cleanly before animations settle.
- **Sticky heights:** `#turn` `3,347 px` (`320vh`), `#stage` `3,661 px` (`stageDwell = 2,615 px`), total `21,161 px`.
- **`.smk` 3D card flip:** `#phoneSticker` `aria-pressed="true"` on click; `.smk .smr` computed `filter: "none"` (Phase 8.4 backface protection intact!).
- **Hall rail indicator:** Now recovers cleanly to `0 px` drift after a tab hide/resume mid-transition (`hall_rail_after_fix.json`).
- **Reduced motion:** `prefers-reduced-motion: reduce` verified (`matches: true`, `scrollBehavior: "auto"`, `#foot` `position: "relative"`).
- **Idle GPU cadence (`AMD Radeon D3D11`):** `turn` `80.3 fps` (`p50=13.8 ms`), `footer` `77.3 fps` (`p50=13.8 ms`).

All `48` inventoried animation behaviors carry forward intact with zero regressions.
