# Phase 4 — Animation & Motion Report

*No GSAP installed in `package.json`; conditional `/gsap-*` skills were correctly skipped and zero animation libraries were added.*

| Element | Trigger | Start → End | Timing / Easing | Reduced Motion | Cleanup |
|---|---|---|---|---|---|
| `#turn` horizontal curtain (`--turn-seam`) | Scroll (`sectionProgress(turnSec)`) | `100%` (black) → `14%` (open) → `68%` (closing) | Cubic ease-out open, quadratic ease-in close | Reversible scroll position preserved | Driven inside main `rAF` loop |
| `#turn` cross yaw & specular sweep | Scroll + idle sway + drag | Yaw `±0.57 rad` + drag `[-1.6, 1.6]`, spotlight `x: -3.8 → +3.8` | Smooth lerp `0.1` on drag, idle `sin(t * 0.48) * 0.08` | `sway = 0`, drag ease `1.0` | Listeners removed in `CrossStage.dispose()` |
| `#turnCrossText` word reveal | Scroll (`sectionProgress(turnSec)`) | `0/22` (`#4a2a2e`) → `22/22` (`#fff`) | Progressive `.on` class toggle (verified visually across `p4-v2-turn-early/mid/late.png`) | Instant color state on scroll | Preserved from Phase 2 |
| `THE MARK` cross + ring + smoke | Time (`rAF`) + bass pulse | Gentle yaw sway `±0.28 rad`, ring orbit `-t * 0.32`, smoke warp `t * 0.14` | Continuous calm motion (no strobes) | Frozen at `t = 0`, static yaw `-0.32`, ring `0.25` | `IntersectionObserver` + `visibilitychange` + `MarkStage.dispose()` |

## Observed Nuance
- Under headless Chromium SwiftShader software WebGL, `#turnCrossText` class/color reads immediately after instantaneous `window.scrollTo` can lag by ~1 animation frame; visually settled screenshots (`p4-v2-turn-early.png`, `p4-v2-turn-mid.png`, `p4-v2-turn-late.png`, `p4-resp-768-turn-settled.png`) confirm crisp monotonic progression from `0 → ~11 → 22/22` lit white words.
- Menu overlay note: clicking `Menu` toggles the header label to `Close`, though the overlay did not paint visibly within `500ms` in `p4-menu-overlay.png` — flagged honestly for Phase 6 investigation.
