# Phase 2 — Motion, Cursor & Gate Fixes

## 1. Sticky Word-Reveal Engine (`FS-003`) — FIXED
- **Root Cause:** `updateRevealWords()` measured `el.getBoundingClientRect().top`, which remains pinned inside `position: sticky` parents (`#turnCrossText` froze at `12/22` words across 0%–100% of `#turn`).
- **Fix:** Added `STICKY_REVEAL_RANGES` mapping `#creedh` (`creed`, `0.0→0.78`), `#turnCrossText` (`turn`, `0.12→0.88`), and `#stageTitle` (`stage`, `0.0→0.62`) to parent `getSectionProgress()`. Non-sticky reveals retain viewport-relative logic.
- **Playwright Verified Evidence (Forward & Reverse):**
  - `#turnCrossText`: `f=0.25 → 4/22`, `f=0.50 → 11/22`, `f=0.75 → 18/22`, `f=1.00 → 22/22`, reverse `f=0.50 → 11/22`, reverse `f=0.00 → 0/22` (screenshot: `screenshots/p2-06-turn-mid.png`).
  - `#creedh`: `f=0.40 → 18/25`, `f=0.85 → 25/25`, reverse `f=0.00 → 0/25`.
  - `#stageTitle`: `f=0.00 → 0/18`, `f=0.35 → 10/18`, `f=0.75 → 18/18`, reverse `f=0.00 → 0/18`.

## 2. Stuck `"ENTER"` Cursor & GPU Transform Motion (`FS-005`, `FS-014`) — FIXED
- Added `clearCursorState()` invoked on `enterSite()`, `setMenuOpen()`, `mouseleave`, and `window.blur`.
- Migrated `#cur` positioning to `transform: translate3d(...)`, removing `left`/`top`/`width`/`padding` transitions and replacing idle `scale()` keyframes with compositor-only `opacity` pulse.
- Migrated `.mnb-icon b` from `top` to `transform: translateY(±3.5px) rotate(±45deg)`.
- Migrated `.hm-detail` from `max-height` to `display: grid; grid-template-rows: 0fr → 1fr` with inner wrapper div.
- **Verified:** After clicking `#gq` without moving mouse, `curBig === false` and `curText === ""` (`screenshots/p2-02-hero.png`).

## 3. Gate Transition Completion (`FS-018`) — FIXED
- Replaced hardcoded `setTimeout(680)` (which cut the `720ms` door slide `40ms` early) with a filtered `transitionend` listener checking `e.target === gateSound && e.propertyName === 'transform'`, an `820ms` safety fallback, instant close under `prefers-reduced-motion: reduce`, and a `gateFinalized` guard against duplicate calls.
- **Verified:** Gate dismisses cleanly (`gateHidden: true`, `gateDisp: "none"`, `htmlGateLock: false`, `bodyGateLock: false`).
