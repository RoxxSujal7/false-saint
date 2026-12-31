# Phase 8.13 — Responsive Regression Report

Verified against `http://localhost:4173/` (`p813_after_verification.json`).

## 9-Viewport Horizontal Overflow Matrix
All **9 / 9** viewports passed with `overflowX = false`:
- `1920×1080`, `1916×1046`, `1440×900`, `1280×720`, `1024×768`, `768×1024`, `430×932`, `390×844`, `360×800`.

## Breakpoint & Mobile Checks
- **`360×800` `.day-tabs`:** `containerW = 270px` (`fits: true` inside `360px` viewport; `Friday 20 Aug` `127px`, `Saturday 21 Aug` `143px`; `min-height: 44px` applied!).
- **`#lineup .sec-title` specificity fixed:** `54px` desktop (`1916px`), `45.056px` (`1024px`), `39px` (`<=1023px`), **`33px` (`360px`)**.
- **`1280×720` `.turn-head`:** `464 × 165 px` (clean 3-line balance, zero clipping).
- **Tablet `.turn-head` (`<=1023px`):** `32px`, `letter-spacing: -0.035em` (per `@code-reviewer` LOW polish).

## Section Heights (`1916×1046`)
- `hero`: `1046 px` | `creed`: `2510 px` (`240vh`) | `lineup`: `1608 px` (Live `1615`, `-7px`) | `nights2`: `1046 px` (Live `1092`, `-46px`) | `turn`: `3347 px` (`320vh`, Live `3347`, **`0 px`**) | `spread`: `2923 px` (Live `2893`, `+30px`) | `stage`: `3661 px` (Live `.stw` `3661`, **`0 px`**; `stageDwell = 2615 px`) | `hall`: `3397 px` (Live `3401`, **`-4px`**!) | `tickets`: `1224 px` (Live `1221`, **`+3px`**!) | `faq`: `290 px` (Live `298`, **`-8px`**!) | `foot`: `1046 px` (Live `1046`, **`0 px`**!).
- **Total `scrollHeight`:** **`21,129 px`** (down `-32 px` from `21,161 px`, within **`+44 px`** of Live `21,085 px`!).
