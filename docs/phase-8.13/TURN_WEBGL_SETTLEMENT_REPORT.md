# Phase 8.13 — Turn WebGL Settlement Report

## Mystery Resolved: Live Turn IS Rendered (Not Broken!)
In Phase 8.12, `live_desktop_turn_open_tp56.png` appeared pure black (`roiLum = 5.07`). Progressive polling in Phase 8.13 exposed the exact timeline:
- `t = 1251 ms`: `roiLum = 41.87`, `roiRed = 68.56` (**rendered!**)
- `t = 2819 ms`: `roiLum = 42.91`, `roiRed = 71.08` (**peak bright 3D Cross!**)
- `t = 4493 → 8229 ms`: `div.curt` swept across the viewport, dropping `roiLum` down to `0.58`.

## Clean Un-Curtained Capture Achieved
- Saved: `docs/phase-8.13/comparisons/live_desktop_turn_open_tp56_clean.png` (`roiLum = 26.35`, `roiRed = 44.03`).
- Verified visually side-by-side against `after_desktop_turn_open_tp56.png`:
  - Both show centered 3D Cross + curved `FALSE ✦ SAINT` orbital lettering + left/right typography.
  - **Typography fix verified:** `.turn-left` `464×165` (`54px/700/55.08px/-2.43px`) matches Live's 3-line block cleanly.
  - **Material observation (documented, no speculative rewrite):** Live Cross reads as a slightly thicker obsidian-black glossy cross with silver specular rim and translucent red glass lettering; Local uses faceted brushed gunmetal with solid extruded crimson beveled glyphs (already approved in Phase 8.6–8.12).
- **Protected invariant:** `#turn` remains `3,347 px` (`320vh`).
