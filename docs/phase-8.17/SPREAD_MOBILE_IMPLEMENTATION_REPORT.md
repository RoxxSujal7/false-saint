# Phase 8.17 — Spread Mobile Implementation Report

- **`index.html` (`#spread`):** Moved `.sp-mark` first inside `.spread-grid`, wrapped the 5 photo figures inside `<div class="spread-strip">`, and ordered `.sp-rule` after `.sp-hands` so DOM, visual, and screen-reader reading order match (`WALL → BOOTH → FLOOR → FRONT ROWS → RULE`).
- **`src/styles/main.css`:**
  - Base/desktop: `.spread-strip { display: contents; }` (0.00 px desktop delta!).
  - Updated `ndg` and `prefers-reduced-motion` selectors from `>.sp-wall, >.sp-mark` to descendant `.sp-wall, .sp-mark`.
  - Inside `@media (max-width: 760px)`:
    - `.spread-grid`: `display: flex; flex-direction: column; align-items: stretch; gap: 36px; min-width: 0;`
    - `.spread-strip`: exact Live horizontal swipe strip (`74vw` cards, `1 / 1.3`, `gap: 12px`, `width: calc(100% + 32px); min-width: 0; margin: 0 -16px; padding: 0 16px; scroll-snap-type: x proximity; scroll-padding-left: 16px; overscroll-behavior-x: contain; scrollbar-width: none; touch-action: pan-x pan-y;`).
    - `.spread-strip .sp-rule .sp-frame-phone`: `max-width: min(76%, 444px);` (scales `203 px` at `360` → `219 px` at `390` → `427 px` at `760`!).
    - Zero-`!important` mobile `html.rv` reveal rules keeping offscreen cards immediately visible on swipe, matching `scale(1.16)` for photo frames and `transform: none` for `.sp-frame-phone img`.
- Zero JS edits, zero new assets, zero new dependencies.
