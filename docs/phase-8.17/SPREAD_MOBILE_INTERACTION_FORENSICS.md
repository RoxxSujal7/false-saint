# Phase 8.17 — Spread Mobile Interaction Forensics

## Live Reference (`DIV.cols`, `390 × 844`, DPR `2`, Headed Chrome `159`)
Source: `docs/phase-8.17/comparisons/p817_mobile_baseline_audit.json`.
- `display: flex; flex-direction: row; gap: 12px; margin: 0 -16px; padding: 0 16px;`
- `overflow-x: auto; overflow-y: hidden; scroll-snap-type: x; overscroll-behavior-x: contain; scrollbar-width: none; touch-action: pan-x pan-y;`
- `width: 390 px`, `scrollWidth: 1,523 px`, `height: 408.45 px`.
- **5 cards in exact order:**
  1. `THE WALL` (`f1`, `288.59 × 375.17`, `1 / 1.3`, `50% 50%`, `x = 16.0`)
  2. `THE BOOTH` (`f2`, `288.59 × 375.17`, `1 / 1.3`, `50% 50%`, `x = 316.6`)
  3. `THE FLOOR` (`f3`, `288.59 × 375.17`, `1 / 1.3`, `50% 30%`, `x = 617.2`)
  4. `THE FRONT ROWS` (`f4`, `288.59 × 375.17`, `1 / 1.3`, `50% 42%`, `x = 917.8`)
  5. `THE RULE` (`f5`, `288.59` wide, `221 × 221` phone frame, `50% 50%`, `x = 1,218.4`)
- **`THE MARK`** sits full-width separate **above** the horizontal strip.
- Zero artificial arrows, dots, or pagination controls on Live.

## Verified Local Swipe & Gesture Tests (`p817_after_verification.json`)
- `mobile_430`: `scrollLeft` `0 → 330 → 1,241 / 1,241`
- `mobile_390`: `scrollLeft` `0 → 301 → 1,133 / 1,133` (**exact match to Live `scrollW = 1,523 px`!**)
- `mobile_360`: `scrollLeft` `0 → 278 → 1,052 / 1,052`
- **Vertical page scroll starting over strip:** `scrollY 8,411 → 8,711` (`True` — zero gesture trap!).
- **`.smk` 3D sticker flip inside strip:** `aria-pressed` `false → true → false` (`after_local_390_07_rule_flipped.png` — completely unclipped!).
