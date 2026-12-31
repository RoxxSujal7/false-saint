# Phase 8.11 — Hall Rail Visibility Recovery Report

## Root Cause (Residual LOW Note from Phase 8.10)
In `src/main.ts`, `hallRailNeedsSync` is cleared on frame 1 of a Hall milestone transition and keeps reading `.hm-item.active` layout geometry for `450 ms` (`hallRailSyncUntil = Math.max(hallRailSyncUntil, now + 450)`). If the browser tab became hidden mid-350ms `.hm-detail` CSS transition, `onVisibilityChange` stopped the `rAF` loop (`stopLoop()`). When the tab returned after `>450 ms`, `startLoop()` resumed with `hallRailNeedsSync === false` and `now > hallRailSyncUntil`, leaving `--ry` and `--rh` **frozen at mid-transition pixel values**.

## Reproduction Attempt 1 — Headless `bring_to_front()` (`hall_rail_repro_p811.json`)
- Playwright headless `other.bring_to_front()` + `Page.setWebLifecycleState` left `document.hidden === false`, so `onVisibilityChange` did not fire and drift was `0 px`.

## Reproduction Attempt 2 — Explicit `visibilitychange` Dispatch (`hall_rail_repro_visibility_event.json`)
*Caveat:* Headless Chrome required `Object.defineProperty(document, 'hidden', ...)` + `new Event('visibilitychange')` to invoke the exact `onVisibilityChange` listener with an `850 ms` (> `450 ms`) hide duration.

| Case | Mid-Transition `--ry / --rh` | Pre-Fix Returned `--ry / --rh` | Real Active `offsetTop / offsetHeight` | Pre-Fix Drift | Post-Fix Returned `--ry / --rh` | Post-Fix Drift | Status |
|---|---|---|---|---:|---|---:|---|
| `0->2_forward` | `301px / 111px` | `301px / 111px` | `184px / 229px` | **`117 px / 118 px`** | `184px / 229px` | **`0 px / 0 px`** | **FIXED** |
| `2->0_reverse` | `0px / 229px` | `0px / 229px` | `0px / 229px` | `0 px / 0 px` | `0px / 229px` | **`0 px / 0 px`** | **PASS** |
| `0->3_jump` | `383px / 121px` | `373px / 131px` | `276px / 229px` | **`97 px / 98 px`** | `276px / 229px` | **`0 px / 0 px`** | **FIXED** |

- **Post-fix artifact:** `docs/phase-8.11/comparisons/hall_rail_after_fix.json` verified against `dist/assets/index-U554Rbtx.js`.
- **Reproduced on pre-fix:** `2 / 3` cases drifted `97–118 px`.
- **After 1-line fix:** `0 / 3` cases drifted (**`0 px` drift across all 3 cases**).
