# Phase 8.14 — Live vs Local Comparison Report (`p814_after_verification.json`)

| State | P8.13 (MAE / SSIM / Hist) | **P8.14 (MAE / SSIM / Hist)** | Δ |
|---|---:|---:|---|
| **`desktop_timetable_init`** | `18.99 / 70.51% / 83.10%` | **`15.70 / 77.17% / 84.66%`** | **`MAE -3.29`, `SSIM +6.66 pp`, `Hist +1.56 pp`** |
| **`desktop_spread_mid`** | `17.87 / 62.62% / 83.28%` | **`17.25 / 63.32% / 83.12%`** | **`MAE -0.62`, `SSIM +0.70 pp`** |
| **`crop_turn_open_tp56`** `(660,120→1260,760)` | `30.96 / 46.26% / 51.46%` | **`30.56 / 46.81% / 49.19%`** | **`MAE -0.40`, `SSIM +0.55 pp`** |
| `desktop_turn_open_tp56_clean` (full frame) | `20.31 / 43.11% / 63.01%` | `20.33 / 43.11% / 63.25%` | `Hist +0.24 pp` |

- `THE MARK` (`after_desktop_mark_card.png`) & Footer Cross (`after_desktop_footer_settled.png`) visually verified untouched.
