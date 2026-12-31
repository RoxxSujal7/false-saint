# Phase 8.15 — Scorecard Reconciliation

## Seven-Dimension Exact Formula
`Score = 0.20 × Layout + 0.20 × Geometry + 0.15 × Lighting + 0.15 × Assets + 0.10 × Typography + 0.10 × Decoration + 0.10 × UI`

## Historical Rounding Reconciliation (Preserved from Phase 8.14)
Phase 8.14 discovered two inherited rounding discrepancies carried since Phase 8.7:
- **Spread / `THE MARK`:** P8.13 historical row reported `95.30%`, whereas exact formula sum of integer cells was `95.45%` (`-0.15` carry-over).
- **Main Stage (`350vh`):** P8.13 historical row reported `96.60%`, whereas exact formula sum of integer cells was `96.80%` (`-0.20` carry-over).
- **Exact Reconciled P8.13 Mean:** `1048.85 / 11 = 95.35%` (vs historically printed `95.32%`).
- **True Phase 8.14 Gain:** Timetable `+0.30` + Turn `+0.15` + Spread `+0.20` = `+0.65 / 11 = +0.06 pp`.
- **Phase 8.14 Exact Formula Baseline:** **`1049.50 / 11 = 95.409091% → 95.41%`** (`0.00` mismatch across all 11 rows).

## Phase 8.15 Comparison Anchor
All Phase 8.15 scoring deltas are measured strictly against the exact **`95.41%`** Phase 8.14 formula baseline and verified programmatically via Python (`0.00` rounding error per row):
- **Phase 8.14 Sum:** `1049.50` → **`95.409091%` (`95.41%`)**
- **Phase 8.15 Adjustment:** `#11 FAQ & Footer` `Layout: 96 → 97` (`+0.20` row delta from fixing `#foot { overflow: hidden; }`, removing `76.38 px` dead overscroll, and restoring `"WHERE"` unclipped at `118.63 px == Live 118 px` with top-band `SSIM 5.83% → 33.64%`).
- **Phase 8.15 Sum:** `1049.70` → **`95.427273%` (`95.43%`)**
- **True Phase 8.15 Gain:** **`+0.018182 pp` (`+0.02 pp`)**.
