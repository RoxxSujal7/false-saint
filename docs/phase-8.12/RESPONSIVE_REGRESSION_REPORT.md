# Phase 8.12 — Responsive Regression Report

Verified against `http://localhost:4173/` (`dist/assets/index-CPvdx65g.js`, `p812_after_verification.json`).

## 9-Viewport Overflow & `.creed-stick` Fit Matrix

| Viewport | `scrollWidth / innerWidth` | `overflowX` | `.creed-stick` Height / `vh` | Status |
|---|---:|---|---:|---|
| `1920 × 1080` | `1920 / 1920` | `false` | `1080 / 1080` | PASS |
| `1916 × 1046` | `1916 / 1916` | `false` | `1046 / 1046` | PASS |
| `1440 × 900` | `1440 / 1440` | `false` | `900 / 900` | PASS |
| `1280 × 720` | `1280 / 1280` | `false` | `720 / 720` (`fits: true`) | PASS |
| `1024 × 768` | `1024 / 1024` | `false` | `768 / 768` (`fits: true`) | PASS |
| `768 × 1024` | `768 / 768` | `false` | `1024 / 1024` | PASS |
| `430 × 932` | `430 / 430` | `false` | `932 / 932` | PASS |
| `390 × 844` | `390 / 390` | `false` | `844 / 844` | PASS |
| `360 × 800` | `360 / 360` | `false` | `800 / 800` | PASS |

## Preserved Section Heights (`1916 × 1046`)
- `hero`: `1046 px` | `creed`: `2510 px` (`240vh`) | `lineup`: `1614 px` | `nights2`: `1086 px` | `turn`: `3347 px` (`320vh`) | `spread`: `2910 px` | `stage`: `3661 px` (`stageDwell = 2615 px`) | `hall`: `3389 px` | `tickets`: `1211 px` | `faq`: `310 px` | `foot`: `1046 px`.
- **Total `scrollHeight`:** **`21,161 px`** (exact unchanged invariant!).

## Mobile Header Accessibility (`390 × 844`)
- `#snd`: **`44 × 44 px`**, accessible name `"Sound off"`, `aria-label: null` (SR-only `#sndLabel`, WCAG 4.1.2 / 2.5.3 / 2.5.8 PASS).
- `#mnb`: **`44 × 44 px`**, accessible name `"Menu"` (SR-only `#mnbLabel`, WCAG 4.1.2 / 2.5.3 / 2.5.8 PASS).
