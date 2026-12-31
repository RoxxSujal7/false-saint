# Phase 8.11 — Responsive Regression Report

Verified against `http://127.0.0.1:4175/` (`dist/assets/index-U554Rbtx.js`, `p811_regression.json`).

## 9-Viewport Horizontal Overflow Matrix
All **9 / 9** viewports passed with `overflowX = false`:
- `1920 × 1080` — PASS (`0 px` overflow)
- `1916 × 1046` — PASS (`0 px` overflow)
- `1440 × 900` — PASS (`0 px` overflow)
- `1280 × 720` — PASS (`0 px` overflow)
- `1024 × 768` — PASS (`0 px` overflow)
- `768 × 1024` — PASS (`0 px` overflow)
- `430 × 932` — PASS (`0 px` overflow)
- `390 × 844` — PASS (`0 px` overflow; footer screenshot `p811_after_footer_390x844.png` visually inspected — zero Cross / `GO TO` / caption overlap!)
- `360 × 800` — PASS (`0 px` overflow)

## Verified Desktop Section Heights (`1916 × 1046`)
- `hero`: `1046 px`
- `creed`: `2510 px`
- `lineup`: `1614 px`
- `nights2`: `1086 px`
- `turn`: `3347 px` (`320vh` exact!)
- `spread`: `2910 px`
- `stage`: `3661 px` (`stageDwell = 2,615 px` exact!)
- `hall`: `3389 px`
- `tickets`: `1211 px`
- `faq`: `310 px`
- `foot`: `1046 px`
- **Total `scrollHeight`:** **`21,161 px`** (unchanged from Phase 8.7–8.10!)

## Visual Spot-Checks Inspected
- `docs/phase-8.11/comparisons/p811_after_hero.png`: Winged Saint, halo, `pray louder` reveal, wordmark, header & bottom metadata crisp and aligned.
- `docs/phase-8.11/comparisons/p811_after_footer_390x844.png`: Footer Cross & orbital `FALSE SAINT` ring centered cleanly between links and `FALSE SAINT` wordmark with zero overlap.
