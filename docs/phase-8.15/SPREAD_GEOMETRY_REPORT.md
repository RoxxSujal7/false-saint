# Phase 8.15 — Spread Geometry Report

## Preserved Phase 8.14 Corrections
- `#spread { padding: 105px 26px 96px; }` — exact match to Live horizontal padding (`26px`).
- Measured `.spread-grid` width: **Live `1,864 px` vs Local `1,864 px`** (**`0 px` difference — exact!**).
- Measured `.spread-grid` gap: **Live `96px 22px` vs Local `96px 22px`** (**exact!**).
- `THE MARK` 3D card verified 100% untouched ([after_local_mark_card.png](file:///c:/Users/sujal/OneDrive/Documents/Craft%20Anything/falsesaint-space-3/app/docs/phase-8.15/comparisons/after_local_mark_card.png)).

## Remaining `+25.16 px` Outer Section Diff (`2,918.52 px` vs Live `2,893.36 px`)
- `spread-grid` height: Live **`2,434.73 px`** vs Local **`2,457.86 px`** (**`+23.13 px`**, `0.95%`).
- Root breakdown from [p815_spread_faq_foot.json](file:///c:/Users/sujal/OneDrive/Documents/Craft%20Anything/falsesaint-space-3/app/docs/phase-8.15/comparisons/p815_spread_faq_foot.json):
  - Row 1 (`sp-wall`): Local `frameAR: 1.44 / 1` → `640 px` (`fig offsetH: 669 px`) vs Live `f1` `frameOH: 607 px` (`fig offsetH: 639 px`).
  - Row 2 (`sp-booth`, `sp-floor`): Local `frameAR: 0.76 / 1` → `591 px` (`fig offsetH: 621 px`) vs Live `f2/f3` `frameAR: 4 / 5` → `562 px` (`fig offsetH: 595 px`).
  - Row 3 (`sp-hands`): Local `frameAR: 1.7 / 1` → `727 px` (`fig offsetH: 756 px`) vs Live `f4` `frameAR: 16 / 9` → `695 px` (`fig offsetH: 728 px`).
  - Local row sum: `669 + 96 + (621 + 220) + 96 + 756 = 2,458 px` exact!
  - Note: In this headless Live capture, Live's lazy `f1..f4` images reported `imgNat: [0,0]` (not decoded), preventing image-crop verification of altering aspect ratios.
- **Decision:** **No edit.** Do not alter 3 photo frame aspect ratios blindly without decoded Live image evidence; keep `#spread` at **`95.65%`**.
