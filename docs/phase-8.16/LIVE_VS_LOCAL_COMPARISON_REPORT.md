# Phase 8.16 — Live vs Local Comparison Report

All 4 Spread photo frames matched directly against genuine headed System Chrome 159.0.8154.113 decoded Live captures (`docs/phase-8.16/comparisons/`):

| Frame | Before MAE | After MAE | Δ MAE | Before SSIM | After SSIM | Δ SSIM |
|---|---:|---:|---:|---:|---:|---:|
| **`sp-wall`** | `18.98` | **`17.88`** | **`-1.10`** | `63.14%` | **`66.96%`** | **`+3.82 pp`** |
| **`sp-booth`** | `33.34` | **`31.48`** | **`-1.86`** | `44.55%` | **`47.97%`** | **`+3.42 pp`** |
| **`sp-floor`** | `23.35` | **`21.93`** | **`-1.42`** | `66.20%` | **`69.71%`** | **`+3.51 pp`** |
| **`sp-hands`** | `50.70` | **`29.96`** | **`-20.74`** | `35.25%` | **`64.86%`** | **`+29.61 pp`** |

- **Mean Spread Photo Crop Improvement:** **`MAE -6.28`**, **`SSIM +10.09 pp`** across all 4 frames!
- **Row-by-row `.spread-grid` height vs Live headed:** Row 1 **`+0.85 px`**, Row 2 **`+3.62 px`**, Row 3 **`+2.22 px`**, total **`2,423.77 px`** vs `2,417.08 px` headed / `2,434.73 px` headless.
- **Footer & `THE MARK` preserved:** Verified visually in `after_local_desk_footer.png` (`ftopTopVP = 118.53 px`, unclipped `"WHERE"`) and `after_local_desk_mark_card.png`.
