# Phase 8.13 — Animation Inventory Revalidation

Phase 8.13 modified **only static CSS typography/width rules** in `src/styles/main.css` (zero JS, zero keyframes, zero WebGL shaders, zero scroll triggers modified).

All **`48` inventoried animation behaviors (`SC-01..SC-48`)** carry forward intact:
- `#creed = 240vh`, `#turn = 320vh`, `#stage = 350vh` (`stageDwell = 2,615 px`), `#foot = 100svh`.
- Canonical Hero `pray louder` reveal `0.55–4.55s` preserved.
- Phase 8.11 Hall rail `visibilitychange` recovery untouched (`src/main.ts` unchanged).
- Phase 8.12 Creed rim & Hero halftone untouched (`src/visuals/saintStage.ts` unchanged).
- `menuEscapeFocus: "mnb"` (PASS).
- `#phoneSticker` `aria-pressed="true"`, `.smk .smr` computed `filter: "none"` (PASS).
- `prefers-reduced-motion: reduce`: `matches: true`, `scrollBehavior: "auto"`, `#foot` `position: "relative"` (PASS).
